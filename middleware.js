// Password gate for the whole site (Vercel Routing Middleware).
//
// Every request runs through here before Vercel serves a file. Without a valid
// login cookie you only get the login page: no HTML, scripts, thumbnails or videos.
// The password lives in the Vercel env var SITE_PASSWORD (never in this repo).
// After one correct login the browser keeps an HttpOnly cookie for 400 days
// (the longest browsers allow), and every visit starts those 400 days again. Changing SITE_PASSWORD logs every browser out.

import { next } from "@vercel/functions";

const COOKIE = "nlreels_auth";
const MAX_AGE = 400 * 24 * 60 * 60;
const LOGIN_PATH = "/__login";
const enc = new TextEncoder();

async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
const cookieFor = (token) => `${COOKIE}=${token}; Max-Age=${MAX_AGE}; Path=/; HttpOnly; Secure; SameSite=Lax`;
// The cookie value is derived from the password, so it can't be forged without it.
const tokenFor = async (pw) => hex(await hmac(pw, "nlreels-auth-v1"));

function readCookie(req, name) {
  for (const part of (req.headers.get("cookie") || "").split(";")) {
    const i = part.indexOf("=");
    if (i > -1 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return "";
}
// Only allow redirects back into this site.
const safeNext = (n) => (typeof n === "string" && n.startsWith("/") && !n.startsWith("//") && !n.startsWith("/\\") ? n : "/");

const NOCACHE = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };

function loginPage(status, error) {
  const html = `<!doctype html>
<html lang="nl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#eae1ca">
<title>Inloggen: Nederlands in reels</title>
<style>
*,::before{box-sizing:border-box}
body{margin:0;min-height:100dvh;padding:14dvh 24px 24px;background:#eae1ca;color:oklch(.25 .012 50);font:17px/1.45 system-ui,sans-serif}
main{position:relative;max-width:360px;margin:0 auto;padding-left:44px}
/* a line with three stops: the site, the password, the button */
main::before{content:"";position:absolute;left:11px;top:20px;bottom:26px;width:6px;background:oklch(.53 .17 34)}
h1,label,button{position:relative}
h1::before,label::before,button::before{content:"";position:absolute;left:-44px;top:50%;width:28px;height:28px;margin-top:-14px;border:5px solid oklch(.53 .17 34);border-radius:50%;background:#eae1ca}
h1::before{top:20px}
button::before{border-color:oklch(.25 .012 50);background:oklch(.25 .012 50);box-shadow:0 0 0 4px #eae1ca}
h1{margin:0 0 10px;font-size:34px;font-weight:700;line-height:1.15;letter-spacing:-.01em}
p{margin:0 0 30px}
label{display:block;font-weight:700;margin-bottom:8px}
input{width:100%;height:52px;font:inherit;padding:0 14px;border:2px solid oklch(.25 .012 50);border-radius:6px;background:oklch(.985 .008 88);color:inherit}
.user{position:absolute;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none}
button{margin-top:16px;width:100%;height:52px;font:inherit;font-weight:700;border:0;border-radius:6px;background:oklch(.25 .012 50);color:oklch(.985 .008 88);touch-action:manipulation}
button:active{opacity:.85}
:focus-visible{outline:3px solid oklch(.53 .17 34);outline-offset:2px}
.err{margin:10px 0 0;font-weight:650;color:oklch(.45 .16 32)}
</style></head><body>
<main>
<h1>Nederlands in reels</h1>
<p>Vul het wachtwoord in. Dat hoeft op deze telefoon maar één keer.</p>
<form method="post" action="${LOGIN_PATH}">
<!-- A fixed name, so the browser offers to save the password. The server ignores it. -->
<input class="user" name="username" type="text" value="reels" autocomplete="username" readonly tabindex="-1" aria-hidden="true">
<label for="pw">Wachtwoord</label>
<input id="pw" name="password" type="password" autocomplete="current-password" required${error ? ` aria-invalid="true" aria-describedby="err"` : ""}>
${error ? `<p class="err" id="err" role="alert">${error}</p>` : ""}
<input type="hidden" name="next" id="next" value="/">
<button type="submit">Inloggen</button>
</form>
</main>
<script>var n=document.getElementById("next");if(location.pathname!=="${LOGIN_PATH}")n.value=location.pathname+location.search+location.hash;</script>
</body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", ...NOCACHE } });
}

export default async function middleware(request) {
  const password = process.env.SITE_PASSWORD;
  if (!password) {
    // Fail closed: if the env var is missing, nobody gets in.
    return new Response("Site is locked: SITE_PASSWORD is not set.", { status: 503, headers: NOCACHE });
  }
  const url = new URL(request.url);
  const token = await tokenFor(password);

  if (url.pathname === LOGIN_PATH) {
    if (request.method !== "POST") return loginPage(200);
    let form;
    try { form = await request.formData(); } catch { return loginPage(400, "Er ging iets mis. Probeer het opnieuw."); }
    const given = String(form.get("password") || "");
    // Compare HMACs so the check takes the same time whatever was typed.
    if (!same(await hmac(token, given), await hmac(token, password))) {
      await new Promise((r) => setTimeout(r, 800)); // slow down guessing
      return loginPage(401, "Dit wachtwoord klopt niet. Probeer het opnieuw.");
    }
    return new Response(null, {
      status: 303,
      headers: {
        Location: safeNext(form.get("next")),
        "Set-Cookie": cookieFor(token),
        ...NOCACHE,
      },
    });
  }

  if (same(enc.encode(readCookie(request, COOKIE)), enc.encode(token))) {
    return next(url.pathname === "/" ? { headers: { "Set-Cookie": cookieFor(token) } } : undefined);
  }
  return loginPage(401);
}
