// The words of six situations from the Woordenkaart app: one deck, one video and one set of reels per situation.
// A line is:  word | sentence (a second sentence after //) | extra line, with its own label before a colon if needed
// *word* gets a yellow line, {part} an orange box (separable verbs), [word] a green box.
const D = {
  restaurant: {
    title: 'In het restaurant en café', head: ['In het restaurant', 'en café'], cover: 'eet smakelijk',
    parts: {
      'Het restaurant': `
het restaurant | Wij eten vanavond in een *restaurant*. | Eén restaurant, twee [restaurants].
het café | In het *café* drink ik koffie met een vriend. | Eén café, twee [cafés].
het terras | Als de zon schijnt, zit ik graag op het *terras*. | Eén terras, twee [terrassen].
reserveren | Ik wil graag een tafel *reserveren*. | Ik [heb] een tafel [gereserveerd].
de tafel | Wij willen graag een *tafel* bij het raam. | Eén tafel, twee [tafels].
de stoel | Is deze *stoel* vrij? | Eén stoel, twee [stoelen].`,
      Bestellen: `
de gast | De *gast* heeft honger. | Eén gast, twee [gasten].
de ober | De *ober* brengt de drankjes. | Eén ober, twee [obers].
het menu | Mag ik het *menu*, alstublieft? | Eén menu, twee [menu's].
bestellen | Ik *bestel* vlees en een glas wijn. | Ik [heb] vlees [besteld].
het dienblad | De drankjes staan op het *dienblad*. | Eén dienblad, twee [dienbladen].`,
      'Het eten': `
het gerecht | In dit *gerecht* zit vlees. | Eén gerecht, twee [gerechten].
het voorgerecht | Als *voorgerecht* neem ik een salade. | Eén voorgerecht, twee [voorgerechten].
het hoofdgerecht | Als *hoofdgerecht* neem ik vlees. | Eén hoofdgerecht, twee [hoofdgerechten].
het toetje | Als *toetje* neem ik taart. | Eén toetje, twee [toetjes].
eet smakelijk | De ober zegt: ‘*Eet smakelijk!*’ | Antwoord: [Dank u wel!]`,
      'De drankjes': `
het water | Mag ik een glas *water*? | Handig: een fles [water], een glas [water]
de koffie | 's Ochtends drink ik *koffie*. | Handig: een kopje [koffie]
de thee | Ik drink graag *thee*. | Handig: een kopje [thee]
het bier | Een *bier*, alstublieft. | Handig: een glas [bier]
de wijn | Ik neem een glas rode *wijn*. | Handig: een fles [wijn], een glas [wijn]
proost | Wij drinken samen en zeggen: ‘*Proost!*’ | Antwoord: [Proost!]`,
      Betalen: `
de rekening | Mag ik de *rekening*, alstublieft? | Eén rekening, twee [rekeningen].
de fooi | De ober was aardig. // Ik geef een *fooi*. | Eén fooi, twee [fooien].
gezellig | Het was een *gezellige* avond. | Tegendeel: gezellig, [ongezellig]`,
    },
    story: [['reserveren', 'Eerst reserveer ik een tafel.'], ['bestellen', 'Daarna bestel ik eten en wijn.'], ['de rekening', 'Tot slot betaal ik de rekening.']],
    end: 'Eet u liever thuis of in een restaurant? Vertel ook waarom.',
  },
  kledingwinkel: {
    title: 'In de kledingwinkel', head: ['In de', 'kledingwinkel'], cover: 'de kleding',
    parts: {
      Kleren: `
de kleding | In deze winkel koop ik *kleding*. | Handig: Kleding is hetzelfde als [kleren].
de broek | Ik koop een blauwe *broek*. | Eén broek, twee [broeken].
de trui | Deze *trui* is lekker warm. | Eén trui, twee [truien].
het overhemd | Op mijn werk draag ik een wit *overhemd*. | Eén overhemd, twee [overhemden].
het T-shirt | In de zomer draag ik een *T-shirt*. | Eén T-shirt, twee [T-shirts].
de rok | De paarse *rok* is mooi. | Eén rok, twee [rokken].
de jurk | Zij koopt een rode *jurk* voor het feest. | Eén jurk, twee [jurken].
dragen | Ik *draag* vandaag een rode jurk. | Ik [heb] een rode jurk [gedragen].`,
      'Voor buiten': `
de jas | Mijn *jas* is blauw. | Eén jas, twee [jassen].
de winterjas | Het is koud. // Ik zoek een *winterjas*. | Eén winterjas, twee [winterjassen].
de sjaal | Ik doe een *sjaal* om, want het is koud. | Eén sjaal, twee [sjaals].
de muts | Mijn kind zet een *muts* op. | Eén muts, twee [mutsen].
de handschoen | Ik ben één *handschoen* kwijt. | Eén handschoen, twee [handschoenen].`,
      'Aan en uit': `
de sok | Ik zoek mijn andere *sok*. | Eén sok, twee [sokken].
de schoen | Deze *schoen* zit goed. | Eén schoen, twee [schoenen].
de laars | Als het regent, draag ik *laarzen*. | Eén laars, twee [laarzen].
aantrekken | Ik *trek* mijn jas {aan}. | Ik [heb] mijn jas [aangetrokken].
uittrekken | Ik *trek* mijn laarzen {uit}. | Ik [heb] mijn laarzen [uitgetrokken].`,
      'In de paskamer': `
de paskamer | Waar is de *paskamer*? | Eén paskamer, twee [paskamers].
passen | Mag ik deze jas *passen*? | Ik [heb] de jas [gepast].
de maat | Welke *maat* hebt u? | Eén maat, twee [maten].
te groot | Het T-shirt is *te groot*. | Tegendeel: te groot, [te klein]
te klein | Het T-shirt is *te klein*. | Tegendeel: te klein, [te groot]
staat je goed | Die jurk *staat je goed*! | Antwoord: [Dank je wel!]`,
      'Kopen en ruilen': `
de kleur | Hebt u dit T-shirt in een andere *kleur*? | Eén kleur, twee [kleuren].
het prijskaartje | De prijs staat op het *prijskaartje*. | Eén prijskaartje, twee [prijskaartjes].
ruilen | Kan ik dit T-shirt *ruilen*? | Ik [heb] het T-shirt [geruild].`,
    },
    story: [['de kleding', 'Eerst kies ik een jas.'], ['passen', 'Daarna pas ik de jas.'], ['+betalen', 'Tot slot betaal ik de jas.']],
    end: 'Wat voor kleren draagt u graag? Vertel ook waarom.',
  },
  taalles: {
    title: 'Op school en in de taalles', head: ['Op school', 'en in de taalles'], cover: 'de les',
    parts: {
      'In de klas': `
de school | De kinderen gaan naar *school*. | Eén school, twee [scholen].
de klas | Er zitten vier mensen in de *klas*. | Eén klas, twee [klassen].
de leraar | De *leraar* staat voor de klas. | Eén leraar, twee [leraren].
de leerling | De *leerling* heeft een groen schrift. | Eén leerling, twee [leerlingen].
de klasgenoot | Ik oefen samen met mijn *klasgenoot*. | Eén klasgenoot, twee [klasgenoten].`,
      'Je spullen': `
het bord | De leraar schrijft op het *bord*. | Eén bord, twee [borden].
het boek | Wij lezen in het *boek*. | Eén boek, twee [boeken].
het schrift | Ik schrijf de woorden in mijn *schrift*. | Eén schrift, twee [schriften].
de pen | Mag ik jouw *pen* lenen? | Eén pen, twee [pennen].`,
      'De les': `
de les | De *les* begint om negen uur. | Eén les, twee [lessen].
de cursus | Ik volg een *cursus* Nederlands. | Eén cursus, twee [cursussen].
de taal | Welke *taal* spreekt u? | Eén taal, twee [talen].
het woord | Wat betekent dit *woord*? | Eén woord, twee [woorden].
uitleggen | De leraar *legt* het {uit}. | De leraar [heeft] het [uitgelegd].
begrijpen | Nu *begrijp* ik het! | Ik [heb] het [begrepen].
moeilijk | Deze oefening is *moeilijk*. | Tegendeel: moeilijk, [makkelijk]
makkelijk | Deze oefening is *makkelijk*. | Tegendeel: makkelijk, [moeilijk]`,
      Oefenen: `
de oefening | Ik maak de *oefening* met een pen. | Eén oefening, twee [oefeningen].
oefenen | Ik *oefen* elke dag Nederlands. | Ik [heb] Nederlands [geoefend].
herhalen | Ik *herhaal* de zin. | Ik [heb] de zin [herhaald].
nog een keer | Kunt u dat *nog een keer* zeggen? | Handig: Nog een keer, [alstublieft].
de fout | Er staat een *fout* in de som. | Eén fout, twee [fouten].`,
      'Naar het examen': `
het huiswerk | 's Avonds maak ik mijn *huiswerk*. | Handig: Mijn huiswerk [is af].
leren | Ik *leer* nieuwe woorden uit mijn boek. | Ik [heb] nieuwe woorden [geleerd].
het examen | Op het *examen* mag je niet praten. | Eén examen, twee [examens].
de inburgering | Voor de *inburgering* leer ik Nederlands. | Handig: Ik doe het [inburgeringsexamen].`,
    },
    story: [['uitleggen', 'Eerst legt de leraar het uit.'], ['begrijpen', 'Daarna begrijp ik het.'], ['het huiswerk', 'Tot slot maak ik mijn huiswerk.']],
    end: 'Hoe leert u Nederlands? Geef twee voorbeelden.',
  },
  weer: {
    title: 'Het weer en de seizoenen', head: ['Het weer', 'en de seizoenen'], cover: 'de herfst',
    parts: {
      'Mooi weer': `
het weer | Wat voor *weer* wordt het morgen? | Handig: [mooi] weer, [slecht] weer
de zon | De *zon* schijnt. | Handig: Ik zit [in de zon].
zonnig | Het is een *zonnige* dag. | Tegendeel: zonnig, [bewolkt]
warm | Ik heb het *warm*. | Tegendeel: warm, [koud]
droog | Het is *droog*. // Het regent niet. | Tegendeel: droog, [nat]
de temperatuur | De *temperatuur* is vandaag hoog. | Handig: Hoeveel [graden] is het?
lekker weer | *Lekker weer*, hè? | Antwoord: [Ja, heerlijk!]`,
      'Regen en wind': `
de wolk | Er is één *wolk* in de lucht. | Eén wolk, twee [wolken].
bewolkt | Vandaag is het *bewolkt*. | Tegendeel: bewolkt, [zonnig]
de regen | Ik houd niet van *regen*. | Handig: Ik loop [in de regen].
regenen | Het *regent* de hele dag. | Het [heeft] de hele dag [geregend].
nat | Mijn kleren zijn *nat*. | Tegendeel: nat, [droog]
de paraplu | Neem je *paraplu* mee! | Eén paraplu, twee [paraplu's].
de wind | Er is vandaag veel *wind*. | Handig: Ik fiets [tegen de wind in].
waaien | Het *waait* hard. | Het [heeft] hard [gewaaid].`,
      'Sneeuw en kou': `
de sneeuw | Er ligt veel *sneeuw*. | Handig: Wij spelen [in de sneeuw].
sneeuwen | Kijk, het *sneeuwt*! | Het [heeft] vannacht [gesneeuwd].
koud | Ik heb het *koud*. | Tegendeel: koud, [warm]`,
      'De seizoenen': `
de lente | In de *lente* zie je veel bloemen. | Maanden: [maart], [april], [mei]
de zomer | In de *zomer* eet ik graag een ijsje. | Maanden: [juni], [juli], [augustus]
de herfst | In de *herfst* vallen de bladeren. | Maanden: [september], [oktober], [november]
de winter | In de *winter* maken wij een sneeuwpop. | Maanden: [december], [januari], [februari]
de bloem | Deze *bloem* is rood. | Eén bloem, twee [bloemen].
de boom | De *boom* is groen. | Eén boom, twee [bomen].
het blad | Er valt een *blad* van de boom. | Eén blad, twee [bladeren].`,
    },
    story: [['zonnig', 'Eerst schijnt de zon.'], ['bewolkt', 'Daarna komen er wolken.'], ['regenen', 'Tot slot gaat het regenen.']],
    end: 'Welk seizoen vindt u het mooist? Vertel ook waarom.',
  },
  verhuizen: {
    title: 'Verhuizen', head: ['', 'Verhuizen'], cover: 'helpen',
    parts: {
      Inpakken: `
verhuizen | Wij *verhuizen* volgende week. | Wij [zijn] vorige week [verhuisd].
de verhuisdoos | De glazen zitten in de *verhuisdoos*. | Eén verhuisdoos, twee [verhuisdozen].
inpakken | Ik *pak* mijn boeken {in}. | Ik [heb] mijn boeken [ingepakt].
het plakband | Ik maak de doos dicht met *plakband*. | Handig: een rol [plakband]`,
      'De meubels': `
de bank | De *bank* staat in de woonkamer. | Eén bank, twee [banken].
de kast | De borden staan in de *kast*. | Eén kast, twee [kasten].
het bed | Het *bed* staat in de slaapkamer. | Eén bed, twee [bedden].`,
      'Tillen en dragen': `
de vriend | Mijn *vriend* helpt met verhuizen. | Eén vriend, twee [vrienden].
helpen | Mijn vrienden *helpen* mij. | Mijn vrienden [hebben] mij [geholpen].
tillen | Ik *til* de doos van de grond. | Ik [heb] de doos [getild].
dragen | Ik *draag* de doos naar buiten. | Ik [heb] de doos [gedragen].
zwaar | De doos is heel *zwaar*. | Tegendeel: zwaar, [licht]
de trap | Ik loop met een doos de *trap* op. | Eén trap, twee [trappen].
de steekwagen | Met een *steekwagen* gaat het makkelijk. | Eén steekwagen, twee [steekwagens].
de verhuiswagen | De dozen staan in de *verhuiswagen*. | Eén verhuiswagen, twee [verhuiswagens].`,
      'Het nieuwe huis': `
de nieuwe woning | Dit is onze *nieuwe woning*. | Eén woning, twee [woningen].
het adres | Wat is uw nieuwe *adres*? | Eén adres, twee [adressen].
de sleutel | Ik krijg de *sleutel* van het huis. | Eén sleutel, twee [sleutels].
de huur | De *huur* is zevenhonderd euro per maand. | Handig: de huur [betalen]
uitpakken | Ik *pak* de dozen {uit}. | Ik [heb] de dozen [uitgepakt].
de buurt | Wij wonen in een rustige *buurt*. | Eén buurt, twee [buurten].
de buren | De *buren* zijn aardig. | Handig: de [buurman] en de [buurvrouw]`,
    },
    story: [['inpakken', 'Eerst pak ik de dozen in.'], ['de verhuiswagen', 'Daarna gaan de dozen in de verhuiswagen.'], ['uitpakken', 'Tot slot pak ik de dozen uit.']],
    end: 'Wilt u graag verhuizen? Vertel ook waarom.',
  },
  feest: {
    title: 'Verjaardag, feest en op visite', head: ['Verjaardag, feest', 'en op visite'], cover: 'het feest',
    parts: {
      'De uitnodiging': `
de verjaardag | Morgen is mijn *verjaardag*. | Eén verjaardag, twee [verjaardagen].
jarig zijn | Ik *ben* vandaag *jarig*. | Ik [ben] gisteren jarig [geweest].
de uitnodiging | Ik krijg een *uitnodiging* voor het feest. | Eén uitnodiging, twee [uitnodigingen].
uitnodigen | Ik *nodig* mijn vriend {uit}. | Ik [heb] mijn vriend [uitgenodigd].`,
      'Op visite': `
langskomen | *Kom* je vanavond {langs}? | Hij [is] gisteren [langsgekomen].
de gast | De eerste *gast* is er al. | Eén gast, twee [gasten].
de hand geven | Wij *geven* elkaar *de hand*. | Wij [hebben] elkaar de hand [gegeven].
feliciteren | Ik *feliciteer* mijn vriendin. | Ik [heb] mijn vriendin [gefeliciteerd].
gefeliciteerd | *Gefeliciteerd* met je verjaardag! | Antwoord: [Dank je wel!]
de buurman | Mijn *buurman* komt ook. | Eén buurman, twee [buurmannen].
de buurvrouw | De *buurvrouw* woont naast ons. | Eén buurvrouw, twee [buurvrouwen].`,
      Cadeaus: `
het cadeau | Wat een mooi *cadeau*! | Eén cadeau, twee [cadeaus].
de kaart | Ik schrijf een *kaart* voor mijn moeder. | Eén kaart, twee [kaarten].
de bloemen | Ik neem *bloemen* mee. | Eén bloem, twee [bloemen].
bedanken | Ik *bedank* mijn vriend voor het cadeau. | Ik [heb] mijn vriend [bedankt].`,
      'Het feest': `
het feest | Zaterdag geef ik een *feest*. | Eén feest, twee [feesten].
de ballon | Het kind wil een *ballon*. | Eén ballon, twee [ballonnen].
de taart | Wil je een stuk *taart*? | Eén taart, twee [taarten].
de kaars | De *kaars* brandt. | Eén kaars, twee [kaarsen].
uitblazen | Zij *blaast* de kaarsen {uit}. | Zij [heeft] de kaarsen [uitgeblazen].
zingen | Wij *zingen* een liedje. | Wij [hebben] een liedje [gezongen].
dansen | Wij *dansen* de hele avond. | Wij [hebben] de hele avond [gedanst].`,
      'Gezellig samen': `
de koffie | Wilt u *koffie* of thee? | Handig: Met [melk en suiker]?
de thee | Ik wil graag *thee*. | Handig: twee kopjes [thee]
het drankje | Wil je een *drankje*? | Eén drankje, twee [drankjes].
gezellig | Wat *gezellig* dat je er bent! | Handig: Het was heel [gezellig].
afscheid nemen | Het is laat. // Wij *nemen afscheid*. | Wij [hebben] afscheid [genomen].`,
    },
    story: [['langskomen', 'Eerst komt mijn vriend langs.'], ['feliciteren', 'Daarna feliciteert hij mij.'], ['uitblazen', 'Tot slot blaas ik de kaarsen uit.']],
    end: 'Hoe viert u uw verjaardag? Vertel wat u doet.',
  },
};

const NUM = { 22: 'tweeëntwintig', 25: 'vijfentwintig', 26: 'zesentwintig', 27: 'zevenentwintig' };
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const plain = (s) => s.replace(/[*[\]{}‘’]/g, '');

/* Build the list of reels for one deck, with the spoken lines and the pauses after them. */
export default function script(id) {
  const d = D[id], beats = [], all = [];
  for (const [section, text] of Object.entries(d.parts)) {
    const rows = text.trim().split('\n').map((l) => l.split(' | '));
    const words = rows.map(([w, s, x]) => {
      const [, art, noun] = w.match(/^(de|het) (.+)$/) || [], isNoun = art && w !== 'de hand geven', m = x.match(/^(Handig|Antwoord|Tegendeel|Maanden): (.+)$/);
      const ss = s.split(' // '), extra = m ? m[2] : x;
      return { type: 'woord', title: cap(w), section, nr: 0, card: w, small: isNoun ? art : { 'de hand geven': 'de hand', 'afscheid nemen': 'afscheid', 'jarig zijn': 'jarig', 'lekker weer': 'lekker', 'nog een keer': 'nog een', 'staat je goed': 'staat je', 'eet smakelijk': 'eet', 'te groot': 'te', 'te klein': 'te' }[w] || '',
        big: isNoun ? noun : w.replace(/^(de hand|afscheid|jarig|lekker|nog een|staat je|eet|te) /, ''), s: ss, x: extra, label: m ? m[1] : isNoun ? 'Meervoud' : 'Perfectum',
        lead: 0.7, gaps: [1.65, ...ss.map((_, i) => (i < ss.length - 1 ? 0.5 : 1.95)), 1.2], say: [w, ...ss.map(plain), plain(extra)] };
    });
    const pick = (n) => Array.from({ length: Math.min(n, words.length) }, (_, i, a = Math.min(n, words.length)) => words[Math.round((i * (words.length - 1)) / (a - 1))].card);
    beats.push({ type: 'kaart', title: section, section, cards: pick(4), lead: 0.5, gaps: [1.9], say: [`${section}.`] }, ...words);
    const test = pick(4);
    beats.push({ type: 'oefenen', title: 'Weet u het nog?', section, cards: test, lead: 0.5, gaps: [2 + test.length * 1.75, ...test.map((_, i) => (i < test.length - 1 ? 0.75 : 1.8))], say: ['Weet u het nog? Zeg de woorden.', ...test] });
    all.push(...words);
  }
  all.forEach((w, i) => { w.nr = i + 1; });
  beats.unshift({ type: 'intro', title: d.title, section: '', head: d.head, card: d.cover, count: all.length, lead: 0.5, gaps: [0.5, 0.45, 1.2], say: [`${d.title}.`, `U leert ${NUM[all.length]} woorden.`, 'Zeg de woorden en de zinnen hardop mee.'] });
  beats.push({ type: 'verhaal', title: 'Vertel het verhaal', section: 'Verhaal', cards: d.story.map((x) => x[0]), lines: d.story.map((x) => x[1]), lead: 0.5, gaps: [11, 1.2, 1.2, 2], say: ['Vertel het verhaal bij de drie plaatjes. Gebruik: eerst, daarna, tot slot.', ...d.story.map((x) => x[1])] });
  beats.push({ type: 'einde', title: 'Veel succes!', section: '', cards: all.map((w) => w.card), ask: d.end, lead: 0.5, gaps: [0.5, 8, 1.3], say: ['Goed gedaan!', d.end, 'Veel succes!'] });
  return { title: d.title, deck: id, film: 'situaties', voice: 'Xander', rate: 150, beats };
}
export const DECK_IDS = Object.keys(D);
