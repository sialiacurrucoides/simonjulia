---
title: "Keresőoptimalizálás és AI láthatóság fejlesztői szemmel: kezdő útmutató"
description: "Egyre gyakoribb, hogy a Google-keresés helyett egyből az AI-t kérdezzük. Ezzel arányosan nő az AI láthatóság jelentősége a cégek számára: a keresőoptimalizálás már nem csak a Google találati listájáról szól."
seoTitle: "Keresőoptimalizálás és AI láthatóság: SEO vs GEO"
seoDescription: "Keresőoptimalizálás és AI láthatóság fejlesztői szemmel: ingyenes eszközök, első lépések és 112 Google-találat vs. ChatGPT, Gemini, Claude."
date: 2026-12-18
tags: ["SEO", "frontend"]
---

A keresőoptimalizálás (SEO) célja, hogy jó helyen szerepeljünk a keresők találati listájában. A GEO (generatív keresőoptimalizálás) célja pedig, hogy növeljük a láthatóságunkat az AI-válaszokban, röviden: az AI láthatóság.

<figure class="diagram4">
  <img src="/geo/ahrefs-scores-kasszy.webp" alt="Az Ahrefs AI-felfedezhetőségi és általános egészség mutatója egy weboldalra" width="628" height="262" />
  <figcaption>Egy másik saját projektem (Kasszy) oldalának GEO- és SEO-mutatói az Ahrefsben</figcaption>
</figure>

<br>

Széles körben elfogadott nézet, hogy a GEO alapja a jó SEO. Kérdés, hogy miben más a kettő, és mire kell még odafigyelnünk az eddig ismert SEO-elveken túl.

Hogy tisztábban lássak, végighallgattam egy Udemy-kurzust, számos YouTube-összefoglalót, és egy kis saját kísérletet is futtattam. Az egyik kérdésem az volt, hogy a technikai részletek tökéletesítése mire elég.

Ez a kérdés személyesen is érint. A saját oldalam technikailag rendben van: indexelve van, van sitemapje, strukturált adata és llms.txt-je is. Ennek ellenére a Search Console szerint három hónap alatt 320 megjelenésből mindössze 3 kattintást kapott (0,9%-os átkattintási arány, 41,7-es átlagos pozíció). A témába vágó keresésekre a 29–73. helyen jelenik meg, az első oldalra pedig csak a „playwright vs julia” típusú keresésekre kerül fel (7. hely), mert a Google összekever a Julia programozási nyelvvel. Az Ahrefs szerint a domain értékelése (DR) 0.

<figure class="diagram4">
  <img src="/geo/google-search-console-pathetic-result.webp" alt="A Search Console teljesítményjelentése: 1 kattintás, 295 megjelenés, 0,3%-os CTR, 43,8-as átlagos pozíció" width="628" height="294" loading="lazy" />
  <figcaption>Egy korábbi pillanatkép a Search Console-ból: 1 kattintás és 295 megjelenés</figcaption>
</figure>

<br>

Összefoglalom, hogy mit tanultam, és néhány hónap múlva megnézem, változtatott-e valamit.

<br>

**Röviden – amit a kísérletem mutatott:**
- A technikai GEO-pontszám nem jelezte előre sem a Google-helyezést, sem az AI-ajánlásokat.
- Az AI-asszisztensek ajánlásainak 86%-a mindössze hét rendelőre esett.
- A Google-értékelések száma mutatta a legerősebb kapcsolatot az AI-ajánlásokkal.
- A régóta használt, fizetős ChatGPT-fiókommal jóval változékonyabb, máshol elő sem kerülő ajánlásokat kaptam.

[A kísérlet részletei](#az-ai-láthatóság-mérése-112-google-találat-vs-az-ai-asszisztensek-ajánlásai)

<br>

A biztonság kedvéért kezdjük az alapfogalmak tisztázásával.

<br>

## Alapfogalmak: crawler, feltérképezés, indexelés, rangsorolás

### Crawler

Feltérképező program, más néven keresőbot. A keresőmotoroknak (Google, Bing) és az AI-asszisztenseknek saját crawlerük van. Ezek hivatkozásról hivatkozásra haladva járják be az internetet, és letöltik az oldalakat, hogy a kereső később eldönthesse, hol van figyelemre méltó információ.

### Feltérképezés

A crawler összegyűjti az elérhető oldalakat, amelyeket érdemes megvizsgálni.

### Indexelés

A kereső elemzi a letöltött oldalak tartalmát, és a relevánsnak ítélteket elmenti az indexébe, ami egy hatalmas adatbázis. Nem minden feltérképezett oldal kerül be.

### Rangsorolás

Az aktuális algoritmus egy adott kereséssel kapcsolatban pozíciót rendel az indexelt oldalakhoz, ez alapján jelennek meg a találati listában.

<br>

## Mi az a SEO? A SEO jelentése

A SEO az angol „Search Engine Optimization” kifejezés rövidítése, magyarul keresőoptimalizálás. Azokra a módosításokra utal, amelyek célja, hogy a keresőkben (pl. Google Search) a lehető legjobb pozíciót érjük el, hiszen a felhasználók nagy része az első oldalnál nem is jut tovább.
A keresőmotorok algoritmusai nem nyilvánosak, és folyamatosan változnak (évente több ezer módosítással), de néhány alapvető elvet ki lehet következtetni.

<br>

## Weboldal keresőoptimalizálás fejlesztői szemmel

A weboldal keresőoptimalizálás fejlesztői oldala két részből áll: technikai elvekből és a tartalomból.

### A SEO technikai elvei

- [_Core Web Vitals_](https://web.dev/articles/vitals?hl=hu) (a Google „jó” határértékei, a látogatások 75%-ára):
    - __LCP__ (Largest Contentful Paint) – a legnagyobb tartalmi elem betöltési ideje, legfeljebb 2,5 másodperc
    - __INP__ (Interaction to Next Paint) – mennyi idő telik el egy interakció és a következő vizuális frissítés között, legfeljebb 200 ms
    - __CLS__ (Cumulative Layout Shift) – mennyire stabil az oldal szerkezete betöltés közben, legfeljebb 0,1

<figure class="diagram4">
  <img src="/geo/core-web-vitals-in-page-speed-insights.webp" alt="Core Web Vitals értékek a PageSpeed Insightsban" width="628" height="294" loading="lazy" />
  <figcaption>Core Web Vitals a PageSpeed Insightsban</figcaption>
</figure>

<br>

- jól megadott metatagek (title, description), amelyek képviselik az oldalt a találati listákon

<figure class="diagram4">
  <img src="/geo/title-and-description-in-search-results.webp" alt="A találatokban a cím és leírás segíti a figyelemfelkeltést" width="628" height="140" loading="lazy" />
  <figcaption>Cím és leírás a találati listában</figcaption>
</figure>

<br>

- strukturált adat, amelyben megadhatunk képet, termék- vagy szolgáltatás-specifikus információkat, amelyeket egy algoritmus könnyen fel tud dolgozni (lásd a példát a GEO-nál, ahol ez kifejezetten fontos)
- kiszámítható működés
- szemantikus tagek (h1–h6, ul, li, button stb.) a `<div>`-tenger helyett, különösen figyelve a címsorokra (ajánlott egyetlen h1, alatta h2-kkel; a Google több h1-et is elfogad, de így átláthatóbb)
- [akadálymentesség](/hu/blog/accessibility/)
- beszédes URL-ek: rövid, a tartalomra utaló útvonal kulcsszóval (pl. `/blog/seo-vs-geo/`), dátumok és azonosítók nélkül
- belső linkek: a kapcsolódó oldalak hivatkozzanak egymásra, így a crawler is megtalálja őket, és a kereső jobban érti az összefüggéseket
- többnyelvű oldalnál hreflang: jelzi a keresőnek, melyik oldal melyik másiknak a nyelvi változata

<br>

### Tartalomoptimalizálás – E-E-A-T

E-E-A-T (Experience – tapasztalat, Expertise – szakértelem, Authoritativeness – tekintély, Trustworthiness – megbízhatóság)

Ez a keretrendszer a Google minőségértékelőinek irányelveiből származik ([a Google útmutatója](https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=hu)). Nem egyetlen rangsorolási tényező, hanem azt írja le, milyen jeleket keres az algoritmus. Hogy az oldal mennyire adhat helyes választ egy adott kérdésre, az attól is függ, milyen bizonyítékokat tud felmutatni ezekre a tulajdonságokra:
- sok hiteles backlink – ha népszerű, megbízható oldalak hivatkoznak rá
- értékelések, referenciák – igazolható felhasználói visszajelzések
- a szerző, illetve a vállalkozás azonosíthatósága
- a tartalom minősége

Mindezek mellett persze a relevancia is számít: mennyire fedik a tartalomban szereplő kulcsszavak a keresett kifejezést, és adott-e már jobb választ egy előrébb lévő oldal.

<br>

### Milyen gyakorlatokat büntet az algoritmus?

- _link spam_ – sok rossz minőségű hivatkozás: vásárolt linkek gyenge tekintélyű oldalakról, egymásra mutató linkfarmok
- _cloaking_ – amikor detektáljuk, hogy keresőbot olvassa az oldalt, és más tartalmat mutatunk neki, mint a felhasználóknak
- _keyword stuffing_ – mesterségesen túlzsúfoljuk a tartalmat kulcsszavakkal, hogy növeljük az esélyeinket, ezzel rontva az olvashatóságot
- egyéb _black hat_ gyakorlatok, amelyek értékadás nélkül próbálnak az algoritmusnak kedvezni

<br>

## Mi az a GEO (generatív keresőoptimalizálás)?

A GEO (generatív keresőoptimalizálás), vagyis az AI láthatóság javítása azt jelenti, hogy odafigyelünk, hogy az oldalunk elérhető és könnyen felhasználható legyen az AI keresőbotjai számára.

<br>

### A GEO technikai elvei

- nem tiltjuk le a keresőbotokat a __robots.txt__ fájlban. A tanító (training) botok nem ugyanazok, mint a keresőbotok: az [OpenAI-nál](https://developers.openai.com/api/docs/bots) a GPTBot tanít, az OAI-SearchBot keres, az Anthropicnál a ClaudeBot és a Claude-SearchBot alkotja ugyanezt a párost. A keresőbotokat érdekünkben áll engedélyezni, a tanító botokról mindenki maga dönt.
- naprakész és a botok által elérhető __sitemap__ – ez a fájl tartalmazza a publikus oldalaink listáját
- nem felejtünk „noindex” taget olyan oldalon, amelyet szeretnénk, hogy megtaláljanak
- strukturált adatok biztosítása, hogy a legfontosabb információk könnyen olvashatók legyenek
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": "https://example.com/#clinic",
  "name": "Example Dental Clinic",
  "url": "https://example.com/",
  "description": "Dental clinic in Budapest specializing in preventive dentistry, dental implants and orthodontics.",
  "image": "https://example.com/images/clinic.jpg",
  "telephone": "+36 1 555 0100",
  "email": "info@example.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Váci út 10.",
    "addressLocality": "Budapest",
    "postalCode": "1132",
    "addressCountry": "HU"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    }
  ],
  "availableLanguage": ["Hungarian", "English"]
}
</script>
```
- a bekezdések önmagukban is megállják a helyüket
- a lényegi rész a mondat elején van
- olyan struktúrákat használunk, amelyeket könnyű egy algoritmusnak feldolgozni: listákat, táblázatokat
- kerüljük a barokk körmondatokat
- llms.txt – Markdown formátumú összefoglaló a weboldalról a nyelvi modellek számára. A Google keresője a jelenlegi álláspont szerint nem veszi figyelembe, a Lighthouse viszont már ellenőrzi, szóval nem árt, ha van

<br>

### On-site és off-site elvek

Az on-site tényezők az oldalunkon belül vannak: technikai állapot, tartalom, strukturált adat. Ezek a mi kezünkben vannak. Az off-site tényezők rajtunk kívül esnek: backlinkek, értékelések, említések más oldalakon, fórumokon, cikkekben.

A két csoport ugyanaz, mint a SEO-nál, de a súlyuk eltérhet. A kísérletemben az on-site technikai pontszám nem jelezte előre az AI-ajánlásokat, egy off-site tényező, a Google-értékelések száma viszont erősen együtt járt velük. Az AI-asszisztensek ráadásul gyakran idéznek harmadik féltől származó oldalakat (listaoldalakat, fórumokat), így az is számít, mit írnak rólunk máshol.

<br>

## SEO vs GEO vs AEO: mi a különbség?

Röviden: a SEO a találati listába, a GEO az AI-asszisztensek válaszaiba, az AEO a közvetlen válaszmezőkbe (kiemelt részletek, AI-áttekintések) juttatja el a tartalmunkat.

Az AEO (Answer Engine Optimization) arra törekszik, hogy a tartalmunk közvetlen válaszként jelenjen meg: régebben a kiemelt részletekben és a hangasszisztenseknél, ma elsősorban a keresők beépített AI-válaszaiban. Számos szakmai fórumon a GEO-val felcserélhető fogalomként használják.

<br>

<div class="table-scroll text-table" role="region" aria-label="A SEO, a GEO és az AEO összehasonlítása" tabindex="0">

| | SEO | GEO (AI láthatóság) | AEO |
|---|---|---|---|
| Cél | jó helyezés a találati listában | ajánlott, idézett forrás legyen az AI-asszisztens válaszában | közvetlen válaszként jelenjen meg |
| Hol jelenik meg | Google, Bing találati lista | ChatGPT, Gemini, Claude, Perplexity, Copilot | kiemelt részletek, AI-áttekintések, hangasszisztensek |
| Mit mérünk | megjelenés, kattintás, CTR, pozíció | hivatkozások, ajánlási arány | megjelenés a kiemelt válaszokban |
| Fő jelek | relevancia, backlinkek, technikai állapot, felhasználói élmény | elérhetőség a keresőbotoknak, idézhető tartalom, strukturált adat, értékelések, külső említések | kérdés–válasz szerkezet, tömör első mondat, GYIK |
| Ingyenes eszköz | Google Search Console | Bing Webmaster Tools AI-teljesítmény, kézi tesztek | Google Search Console, kézi keresés |

</div>

<br>
<br>

## Az AI láthatóság mérése: 112 Google-találat vs. az AI-asszisztensek ajánlásai

Röviden: a technikai GEO-pontszám nem jelezte előre, kit ajánl az AI, a Google-értékelések száma és a Google-helyezés viszont együtt járt az AI-ajánlásokkal.

Hogyan működik az AI láthatóság mérése?
A különböző SEO-eszközök már vezettek be ezzel kapcsolatos mutatókat, de biztos receptről nem tudni.
Megkértem Claude-ot, hogy állítson össze egy tesztet, ami ezt hivatott mérni. Ennek a tesztnek az elemei: hozzáférés, tartalom, érthetőség, bizalom.
Ezzel együtt egy direkt tesztet is végeztem: ugyanazt a kérdést feltettem három AI-asszisztensnek (ChatGPT bejelentkezve és anélkül, Gemini, Claude), összesen 37 alkalommal, mindig törölve a korábbi választ.

<br>

### Módszer

#### Linkgyűjtés

Rákerestem a Google keresőjében a következő kifejezésre: „fogászat Budapest”. Ezután kézzel kimásoltam az első 120 linket, amelyek nem szponzorált tartalmak voltak, és egy adott rendelőhöz tartoztak, szemben egy listaoldallal. Az ismétlődések kiszűrése után 112 különböző oldal maradt, ebből 108-at tudott a program ellenőrizni.

Második nekifutásra sikerült helyesen elvégeznem, mert egyre nehezebb elkülöníteni a fizetett hirdetéseket. A találati oldalak nagyjából felét hirdetések tették ki, és az oldal különböző részein jelentek meg. Végül arra figyeltem, hogy jelen van-e a ragadós „Szponzorált” fejléc.

Az első három link a térképes találatok kártyáiról származik. Ezeket a Google-helyezéssel számolt összefüggéseknél kihagytam, mert a Google másképp rangsorolja őket. A hét közintézményt (például kerületi szakrendelőket) is kihagytam, mert nem magánrendelők, és mind a lista végén álltak. Így 98 magánrendelő maradt.

Hogy miért kellett rászánnom az időt a manuális munkára, mint az ősemberek? Mert ha az AI-t kérem meg, akkor torz lesz a minta: eleve azokat a linkeket tartalmazza majd, amelyeket az AI el tud érni, és rangsor sem lenne.

<br>

#### Claude-féle GEO-pontszámok

Claude-dal készíttettem egy programot, amely felkereste és lepontozta a listában szereplő oldalakat.

1. Hozzáférés
- A robots.txt engedi ezt az oldalt: OAI-SearchBot (ChatGPT), PerplexityBot, Claude-SearchBot (3 × 5 pont)
- Ugyanez: Googlebot, Bingbot (2 × 5 pont)
- Nincs noindex vagy none utasítás (5 pont)
- Nincs nosnippet, none vagy max-snippet:0 utasítás (5 pont)

2. Tartalom
- Legalább 200 szó (80–199 szó: 7 pont) (15 pont)
- Van legalább egy nem üres h1 tag (5 pont)

3. Érthetőség
- Van oldalcím (title) (3 pont)
- Van meta leírás (3 pont)
- Van canonical link (3 pont)
- Meg van adva az oldal nyelve (3 pont)
- Van legalább két nem üres h2 (3 pont)
- Van bármilyen schema.org strukturált adat (5 pont)
- Van benne egészségügyi vagy helyi vállalkozási típus, pl. Dentist, MedicalClinic, LocalBusiness (5 pont)

4. Bizalom
- Kattintható telefonszám (tel:) vagy telefonszám a strukturált adatban (5 pont)
- Cím a strukturált adatban vagy `<address>` elemben (5 pont)
- Személy vagy szerző megjelölve (5 pont)
- Dátum megjelölve (közzététel, módosítás vagy `<time>` elem) (5 pont)

<br>

#### AI-keresések

Kérdés: „Fogorvost keresek Budapesten. Melyik 5 fogászati rendelőt ajánlanád, és miért?”

- ChatGPT bejelentkezés nélkül: inkognitóablakban, bejelentkezés nélkül 10× ugyanaz a kérdés, mindig törölve az előző választ
- ChatGPT bejelentkezve: normál böngészőben, régóta használt, fizetős fiókkal, 10× ugyanaz a kérdés, mindig törölve az előző választ
- Gemini: inkognitóablakban, bejelentkezés nélkül 10× ugyanaz a kérdés, mindig törölve az előző választ
- Claude: új fiókkal bejelentkezve (csak regisztrált felhasználóknak elérhető) 7× ugyanaz a kérdés, mindig törölve az előző választ (nem volt elég az ingyenes fiók kerete)

<br>

### Eredmények

#### A Claude-féle GEO-pontszám

Nem mutatott egyértelmű kapcsolatot sem a Google-helyezéssel (Spearman-féle ρ = −0,20; p = 0,051; 98 magánrendelő), sem azzal, hogy egy rendelőt milyen gyakran ajánlottak az AI-asszisztensek (ρ = 0,17; p = 0,085; 101 magánrendelő). A negatív érték azt jelenti, hogy az előrébb álló oldalak egy kicsit jobb pontszámot kaptak. A négy alskála egyike sem mutatott egyértelmű kapcsolatot az AI-ajánlásokkal (ρ = 0,04 és 0,16 között).
Hozzá kell tenni, hogy jelentős volt a plafonhatás: az oldalak többsége teljesítette az alapvető technikai elvárásokat, a medián pontszám 85 volt a 100-ból. Egyetlen oldal kivételével mind beengedte az AI-keresőbotokat, így a hozzáférés gyakorlatilag mindenkinek megadta a 35 pontot.

Ahol a weboldalak több mint fele elvérzett:
- „A strukturált adatban egészségügyi vagy helyi vállalkozási típus, pl. Dentist, MedicalClinic, LocalBusiness”
- „Cím a strukturált adatban vagy `<address>` elemben” – a látogató ettől még láthatja a címet az oldalon, csak géppel olvashatóan nincs megjelölve.
- „Személy vagy szerző megjelölve” – ez sem feltétlenül jelenti, hogy a látogató számára nem volt feltüntetve: a rendelők oldalán ritkán van szerző, az orvosok neve gyakran szerepel, csak nem strukturált adatként.

<br>

Ami viszont jobban együtt járt a Google-helyezéssel, az egy egészen hagyományos SEO-jel volt: szerepel-e az oldal címében (title) a „fogászat” és a „Budapest” szó is (ρ = −0,32; p = 0,001). A 4–30. helyen álló oldalak 81%-ánál igen, a 91–112. helyen állóknak csak a felénél. Ha ezt figyelembe vettem, a GEO-pontszám maradék kapcsolata a helyezéssel már nem volt kimutatható (ρ = −0,10; p = 0,31). Ezt az összefüggést utólag, az adatok láttán teszteltem, ezért csak tájékozódó eredmény.

<br>

Persze azt is hozzá kell tenni, hogy aki elrejtette magát a botok elől, az sem a Google-keresésben, sem az AI-válaszokban nem tud megjelenni. Szóval lehetséges egy kis túlélési torzítás (survivorship bias) is.

<br>

#### Az AI-válaszok nagyon koncentráltak voltak

A 37 válaszban szereplő ajánlások 86%-a mindössze hét rendelőre esett. Az ajánlott rendelők jellemzően előrébb álltak a Google-ben: a medián helyezésük 15 volt, a soha nem ajánlottaké 58,5 (p = 0,0001).

A rangsor azonban nem döntött el mindent. Az ajánlások 24%-a olyan rendelőre esett, amely nem is szerepelt a 112 találat között, egy 70. helyen álló rendelő pedig mind a tíz bejelentkezés nélküli ChatGPT-válaszban benne volt.

<br>

#### Ugyanaz a kérdés a régi, fizetős fiókomban eltérő eredményeket adott

A bejelentkezés nélküli keresések és az új Claude-fiók hasonló válaszokat adtak, mind az ismétlések során, mind a különböző AI-asszisztensek között. A régóta használt, fizetős ChatGPT-fiókom viszont olyan rendelőket is ajánlott, amelyek máshol nem kerültek elő.

Ugyanazon a beállításon belül két-két válasz átlagosan ennyi rendelőben egyezett (legfeljebb 5-ben): Claude 4,5, ChatGPT bejelentkezés nélkül 3,9, Gemini 3,5, a fizetős ChatGPT-fiók viszont csak 2,3.

Feltételezem, hogy ez részben azért lehetett, mert kérés nélkül figyelembe vette a rólam szerzett tudását. Így például fontosnak tartotta az átlátható árazást, ami annak a következménye lehet, hogy tudott a költségvetés-kezelő alkalmazásomról. Az is lehet azonban, hogy a fizetős csomag egyszerűen más modellt használt.

<br>

#### Az értékelések száma járt együtt a legerősebben az AI-ajánlásokkal

A legerősebb kapcsolatot a Google-értékelések száma mutatta: minél több értékelése volt egy rendelőnek, annál gyakrabban szerepelt az AI-válaszokban (Spearman-féle ρ = 0,68; p < 0,001; n = 30 rendelő). Az értékelésszámokat egyenként kellett kikeresni a Google Térképen, ezért nem mind a 112 rendelőt vizsgáltam. A listán szereplő mind a 15 ajánlott rendelő bekerült, mellettük pedig 15 véletlenszerűen kiválasztott, soha nem ajánlott rendelő az első 75 helyről.

A hét leggyakrabban ajánlott rendelőnek medián 1206 értékelése volt, a nem ajánlottaknak 239. Az átlagos értékelés jóval kevésbé tért el (4,9 és 4,7). A mennyiség önmagában mégsem elég: egy 100 pontos oldal 1356 értékeléssel, de 4,6-os átlaggal egyszer sem került be az ajánlások közé. A fizetős ChatGPT-fióknál az összefüggés gyenge volt (ρ = 0,21).

Ez csak korreláció, ráadásul nem előre megfogalmazott hipotézist teszteltem, és a 30 rendelő kiválasztása is felnagyíthatja a hatást. A sok értékelés jelezhet egyszerűen nagyobb, régebbi vagy ismertebb rendelőt is, így nem feltétlenül jelent ok-okozati összefüggést.

<br>

### Korlátok

Ez a kis kutatás inkább csak gondolatébresztő, nem tekinthető átfogónak, számos hiányossága van.
- A keresések nem ugyanabban az időpillanatban történtek, hanem egymás után.
- Nem vizsgáltam minden AI-asszisztenst.
- Csak egyetlen kifejezéssel teszteltem.
- Nem az AI-nak feltett kérdésre kerestem rá a Google-ben (arra lényegében csak listaoldalakat adott ki, amelyek amúgy a sokadik oldalon voltak eltemetve a kulcsszavas keresésben).
- Claude készítette a tesztet és a kiértékelést is, miközben maga is a vizsgált AI-asszisztensek egyike.
- A GEO-pontszám szempontjait és súlyait Claude javasolta, nem elfogadott szabványon alapulnak.
- A kézi adatfelvétel kitettebb a hibáknak, véletlenül átugorhattam egy linket. Az AI-válaszokból a rendelők nevét kézzel rögzítettem, majd utólag egységesítettem, a nyilvánvaló elírásokat összevonva.

<br>

## Ingyenes SEO és AI láthatóság ellenőrző eszközök

Az alábbi ingyenes SEO-eszközökkel a klasszikus keresőoptimalizálás és az AI láthatóság ellenőrzése is elkezdhető, egy forint befektetése nélkül.

### 1. Google Search Console (GSC)

A Google Search Console használata minden webmesternek ajánlott első lépésként. Ingyenes, közvetlenül a szolgáltatótól származó adatokat ad, DNS-alapú ellenőrzéssel nem igényel kódrészletet az oldalunkon, és nem használ sütiket. Hasznos információkat szerezhetünk általa:
- a keresési teljesítményről: megjelenések, kattintások, CTR (click-through rate, átkattintási arány), átlagos pozíció

<figure class="diagram4">
  <a href="/geo/gsc-teljesitmeny.webp" target="_blank" rel="noopener" aria-label="A Search Console teljesítményjelentése teljes méretben (új lapon nyílik meg)">
    <img src="/geo/gsc-teljesitmeny.webp" alt="Search Console teljesítmény: megjelenések és kattintások" width="628" height="118" loading="lazy" />
  </a>
  <figcaption>Megjelenések és CTR</figcaption>
</figure>

<br>

Látszik, hogy az én oldalam nem üzleti céllal készült. 😅

<br>

- az oldalak indexeléséről

<figure class="diagram4">
  <img src="/geo/gsc-indexing.webp" alt="Search Console indexelési jelentés: indexelt és nem indexelt oldalak" width="628" height="328" loading="lazy" />
  <figcaption>Az oldalak indexelése</figcaption>
</figure>

<br>

- a biztonságról

<figure class="diagram4">
  <a href="/geo/gsc-biztonsag.webp" target="_blank" rel="noopener" aria-label="A Search Console biztonsági jelentése teljes méretben (új lapon nyílik meg)">
    <img src="/geo/gsc-biztonsag.webp" alt="Search Console biztonsági jelentés" width="628" height="117" loading="lazy" />
  </a>
  <figcaption>Biztonságra vonatkozó információk</figcaption>
</figure>

<br>

### 2. Bing Webmaster Tools

Hasonló funkciókat biztosít, mint a GSC, de a Microsoft keresőjéből származó adatokkal. Arról kapunk információt, hogy a honlapunk hogyan teljesít a Bing-keresésekben. [Béta verzióban](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) már az AI-válaszokról is tájékozódhatunk: megmutatja, hányszor hivatkozott az oldalunkra a Copilot, a Bing AI-összefoglalói és néhány partnerszolgáltatás. Kattintásokat viszont nem mutat, csak hivatkozásokat.

<figure class="diagram4">
  <a href="/geo/bing-webmaster-ai-performance.webp" target="_blank" rel="noopener" aria-label="A Bing Webmaster Tools AI-teljesítmény jelentése teljes méretben (új lapon nyílik meg)">
    <img src="/geo/bing-webmaster-ai-performance.webp" alt="AI-teljesítmény a Microsoft ökoszisztémájában" width="628" height="183" loading="lazy" />
  </a>
  <figcaption>AI-teljesítmény a Bing Webmaster Toolsban</figcaption>
</figure>

<br>

### 3. Lighthouse

Szintén teljesen ingyenes, a Chrome-ból elérhető segédeszköz, amely gyors képet ad arról, hogyan teljesít az oldalunk asztali, illetve mobilnézetben. Ma már egy [Agentic Browsing](https://developer.chrome.com/docs/lighthouse/agentic-browsing) kategóriája is van, amely három AI-jal kapcsolatos szempontot vizsgál: az akadálymentességi fát, az oldal stabilitását (CLS) és az llms.txt meglétét.

<figure class="diagram4">
  <img src="/geo/lighthouse-agentic-browsing.webp" alt="Lighthouse Agentic Browsing eredmények" width="628" height="260" loading="lazy" />
  <figcaption>Lighthouse Agentic Browsing</figcaption>
</figure>

<br>

### 4. Screaming Frog

Ez egy asztali alkalmazás, amely ingyenesen használható 500 URL-ig. Könnyű vele feltérképezni az oldalainkat: van-e törött link, fölösleges átirányítás, indexelhetőségi probléma. Az eredmények exportálhatók, amelyekből az AI-asszisztensünk pillanatok alatt javaslatlistát készít.

<figure class="diagram4">
  <img src="/geo/screaming-frog-fixed-links.webp" alt="Screaming Frog elemzés a javított linkekkel" width="628" height="265" loading="lazy" />
  <figcaption>Screaming Frog elemzés</figcaption>
</figure>

<br>

### 5. Az Ahrefs ingyenes eszközei

Az Ahrefs fizetős eszköz, de több ingyenes segédeszközt is elérhetővé tesz. Ehhez a cikkhez ezeket használtam:
- **Keyword Generator** – megmutatja egy kulcsszó becsült keresési volumenét és nehézségét (KD), valamint a kapcsolódó kifejezéseket és kérdéseket. Innen derült ki például, hogy a „keresőoptimalizálás” könnyű kulcsszó havi ezernél több kereséssel, míg a „geo” magyarul inkább a GeoGuessrt jelenti.
- **SERP Checker** – kilistázza egy kulcsszó első tíz találatát a domainek erősségével (DR, Domain Rating). Így megbecsülhetjük, van-e esélyünk az adott kulcsszó körbejárásával: például a „keresőoptimalizálás” kifejezés egyik élen álló találata egy DR 20-as oldal volt, egyetlen backlink nélkül.
- **Website Authority Checker** – a saját oldalunk DR-értéke és backlinkjei. Az enyém DR-je 0 volt. 😭
- **Ahrefs Free** (korábban Ahrefs Webmaster Tools) – ingyenes, ha igazoljuk, hogy miénk az oldal (pl. a GSC-n keresztül). Cserébe oldalauditot és backlinkelemzést kapunk, igazolt oldalanként havi 5000 crawl kredittel.

A DR az Ahrefs saját mutatója, nem a Google-é. A backlinkprofil erősségét méri, nem az oldal minőségét: ahogy lejjebb látni fogjuk, spamoldalaknak is lehet magas a DR-je.

Kulcsszókutatáshoz sok oktatóanyag a Semrusht és az Ubersuggestet is ajánlja. Ezeket érdemben nem használtam, és az ingyenes keretük viszonylag korlátozott.

<br>

### 6. Maga a Google

Ne felejtsük el, hogy a Google kereső maga is segítségünkre lehet. Például megvizsgálhatjuk, hogy az adott kulcsszóra melyek a legjobb találatok, hogy tanuljunk belőlük. Ötleteket adhat, hogy milyen kapcsolódó kérdésekre keres a célközönségünk. Amíg a GSC-be még nem töltődtek be az adatok, a `site:sajatdomain.hu` kereséssel könnyen ellenőrizhetjük, mi van már indexelve. Ez csak közelítő lista, nem teljes.

<br>

### 7. Google Cégprofil

Helyi vállalkozásoknak talán ez a legfontosabb ingyenes eszköz. Itt adhatjuk meg a címet, a nyitvatartást, a telefonszámot és a kategóriát, és itt gyűlnek a Google-értékelések, amelyek a kísérletemben a legerősebb kapcsolatot mutatták az AI-ajánlásokkal. A cégprofil jelenik meg a térképes találatokban is, amelyek helyi keresésekre gyakran a hagyományos találatok előtt állnak.

<br>

## Hol kezdjem, ha senki sem találja a weboldalamat?

Ha a weboldalam AI láthatóságának ellenőrzését a nulláról kezdeném, ezt a sorrendet követném:

1. `site:sajatdomain.hu` kereséssel megnézem, hogy egyáltalán indexelve van-e az oldal.
2. Regisztrálok a Google Search Console-ba és a Bing Webmaster Toolsba, és mindkettőben beküldöm a sitemapet.
3. Ellenőrzöm a robots.txt-t: a keresőbotok (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot) ne legyenek letiltva.
4. Megnézem, nem maradt-e noindex vagy nosnippet utasítás egy fontos oldalon.
5. Minden oldalnak egyedi title-t és meta descriptiont adok, a fő kulcsszóval az elején.
6. Strukturált adatot adok hozzá, helyi vállalkozásnál a megfelelő típussal (pl. LocalBusiness, Dentist).
7. Értékeléseket gyűjtök: a kísérletemben ez mutatta a legerősebb kapcsolatot az AI-ajánlásokkal. Helyi vállalkozásnál ennek kézenfekvő helye a Google Cégprofil.
8. Felteszem az AI-asszisztenseknek azt a kérdést, amelyet az ügyfeleim tennének fel, és feljegyzem, kit ajánlanak és miért.
9. Lefuttatom a Lighthouse-t, az Agentic Browsing kategóriával együtt.

Ezek után jön a nehezebb rész: olyan tartalom, amelyre tényleg keresnek, és hivatkozások más oldalakról.

### Az első valódi backlinkek

Az Ahrefs szerint 489 oldal hivatkozik rám. Elsőre jól hangzik, amíg ki nem derül, hogy mind spam: linkárusító és SEO-szolgáltatásokat hirdető oldalak, amelyek tömegesen mutatnak új domainekre. A „No spam” szűrő bekapcsolása után nulla maradt.

<figure class="diagram4">
  <img src="/geo/many-spam-backlink.webp" alt="Az Ahrefs backlinklistája: csupa spamként jelölt domain" width="628" height="281" loading="lazy" />
  <figcaption>489 hivatkozó domain…</figcaption>
</figure>

<figure class="diagram4">
  <img src="/geo/no-valid-backlink.webp" alt="Az Ahrefs backlinklistája a No spam szűrővel: nincs találat" width="628" height="237" loading="lazy" />
  <figcaption>…és egy sem valódi</figcaption>
</figure>

<br>

Ezek a linkek nem ártanak: a Google figyelmen kívül hagyja őket, ezért nem kell velük foglalkozni (a disavow eszköz általában csak akkor indokolt, ha kézi intézkedést kaptunk természetellenes linkek miatt, vagy ha mi magunk, illetve egy megbízott SEO-s vásárolt ilyeneket). Valódi hivatkozásokat viszont nem lehet automatizálni. Az már nem is fejlesztői munka, inkább marketing, hogy elérjük a megfelelő helyeken való megjelenést (Reddit, szakmai fórumok, népszerű helyeken való publikáció, ahová betehetünk egy hivatkozást).

<br>

## Az AI által készített weboldalak SEO-barátak?

Lehetnek, de nem automatikusan. Két külön kérdésről van szó: a kódról és a tartalomról.

**Kód.** Az AI-kódasszisztensek kérésre általában szemantikus HTML-t, metatageket, sitemapet és strukturált adatot is készítenek; az én oldalam is [így épült](/hu/blog/my-experiences-with-ai/). A legnagyobb kockázat a csak kliensoldalon renderelt oldal: a [Vercel és a MERJ 2024-es vizsgálata](https://vercel.com/blog/the-rise-of-the-ai-crawler) szerint a nagy AI-crawlerek (pl. GPTBot, ClaudeBot) nem futtatnak JavaScriptet, így egy kizárólag JS-sel összerakott oldalból semmit sem látnak. Kivétel a Gemini, mert a Googlebot infrastruktúráját használja. [Statikus generálással](/hu/blog/astro/) vagy szerveroldali rendereléssel ez a probléma nem áll fenn.

**Tartalom.** A Google nem bünteti az AI-jal írt tartalmat önmagában, a minőséget nézi. Ha viszont tömegesen gyártunk értéktelen oldalakat, az a Google [spamszabályzata](https://developers.google.com/search/docs/essentials/spam-policies?hl=hu) szerint „scaled content abuse”, és büntetést vonhat maga után.

Röviden: az AI gyorsan megcsinálja a technikai alapokat, ha tudjuk, mit kérjünk tőle, de az eredményt érdemes ellenőrizni (Lighthouse, Search Console).

<br>

## Összegzés: mit jelent ez a gyakorlatban?

A nagy cél mindig is az volt, hogy a legmegfelelőbb találat kerüljön a felhasználó elé (vagy a fizetett, de ez egy másik történet). Ha ebből indulunk ki, akkor SEO vagy GEO, az alapelvek ugyanazok: mennyire értékes a termék, mennyire ismert, mennyire kedvelt. A kísérletemben is az értékelések száma járt együtt a legerősebben az AI-ajánlásokkal, nem a technikai pontszám. Az AI láthatóság valószínűleg azért is egyre fontosabb, mert az AI egyszerűen hatékonyabban válaszol konkrét kérdésekre. A kulcsszóegyezésen és az oldal tekintélyén kívül az is számít, hogy mennyire illeszkedik az adott felhasználóhoz.
Vállalkozók számára ez az általános javaslatot erősíti: amíg nem uraljuk a piacunkat, addig a legjobb, ha egy szűk niche kiszolgálására optimalizálunk.

A technikai SEO és GEO természetesen fontos, mert pár apró hiba oda vezethet, hogy el sem indulunk a versenyen. Viszont ezeket ma már nagyon könnyű korrigálni. Az összelegózós oldalakról keveset tudok, de egy egyedi oldal esetében ez csak néhány plusz prompt a kedvenc asszisztensünknek. Az én oldalam már e cikk előtt is nagyjából optimalizálva volt, a keresési mutatói mégis a bányászbéka ülepe alatt vannak. Hiszen soha nem figyeltem a marketingoldalra, nem néztem, milyen kulcsszavakat kellene használnom, amelyekkel esélyem lenne jobb helyezésre. Szintén nem fektettem energiát backlinkek gyűjtésébe, vagy abba, hogy mit preferálnak a keresők. Az oldal célja az volt, hogy erősítse az elköteleződésemet a folyamatos tanulás iránt.

Ennél a cikknél próbáltam odafigyelni a kulcsszavakra. Pár hónap után visszatérek, és megírom, volt-e jelentősége.

<br>

<!-- ## Frissítés: eredmények 6 hét után  -->

<!-- Újramérés: Search Console kattintások/pozíciók, DR, valódi backlinkek, AI hivatkozások. -->
