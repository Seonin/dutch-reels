reel({
  title: 'Een vieze schoen',
  q: 'Wat is er gebeurd? Wat moet hij nu doen?',
  a: 'De man *is* in hondenpoep getrapt.|Hij *moet* nu zijn schoen schoonmaken|met water en een borstel.',
  hint: ['De man is …', 'Hij moet nu …'],
  pics: 1,
  see: ['a man lifts his dirty shoe, he has stepped in dog dirt, a dog walks on'],
  scenes: [
    (t) => { const w = 2 * Math.sin(t * 2.6), P = '#6b4423';
      const been = limb([[8, -112], [64, -116], [66, -68]], '#57504a', 22) + g(70 + w * 0.4, -56 + w, 1.15, path('M-15 0h40v-9q-13-10-25-10h-15z', C.paper) + path('M-20 0h48q4 12-8 12q-8-2-12 6q-8 4-12-6q-14 4-16-12z', P), -12);
      return decor.straat(t)
        + zet(668, 512, 0.95, ding.hond(t))
        + zet(438, 562, 1.25, path('M-50 0q-12-20 12-24q-6-18 14-20q0-14 18-24q2 14 12 22q14 6 8 20q22 4 12 26z', P) + ln('M-30-12h36M-16-30h24', '#8f6238', 5))
        + [0, 1, 2].map((i) => ln(`M${392 + i * 46} ${462 - (i % 2) * 14 + 3 * Math.sin(t * 2 + i)}q-10-12 0-24t0-24`, '#7d8a3a', 7)).join('')
        + zet(240, 556, 1.34, limb([[-10, -112], [-12, -8]], '#57504a', 22) + g(-10, 0, 1, path('M-15 0h40v-9q-13-10-25-10h-15z', C.paper)) + been + g(0, -98, 1, wie('man', { style: 'curl', hair: HAAR.bruin, bril: 1, shirt: C.green, legs: 'none', mouth: 'sad', brow: 1, arm: [84, 26 + 2 * w], arm2: [-74, 44 - 2 * w] }))); },
  ],
});
