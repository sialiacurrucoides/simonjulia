---
title: "UX AI-jal"
description: "Lehet, hogy még nem találtam meg a megfelelő skillt, plugint vagy hookot, de még mindig nem tudom elengedni az AI kezét, ha a felhasználói élményről van szó."
date: 2026-12-03
tags: ["frontend", "UX", "accessibility"]
shareImage:
  src: "/share/ux-and-ai.jpg"
  alt: "AI jól teljesít széles képernyőn, mobil nézetben már megkérdőjelezhetően"
---
<figure class="diagram4">
  <img src="/ai-desktop-vs-mobile.webp" srcset="/ai-desktop-vs-mobile.webp 1x, /ai-desktop-vs-mobile-2x.webp 2x" alt="AI jól teljesít széles képernyőn, mobil nézetben már megkérdőjelezhetően" width="628" height="785" fetchpriority="high" />
  <figcaption>AI megoldások</figcaption>
</figure>

<br>

A termékfejlesztő kalapját felvéve, tényleg az volt a célom, hogy minél gyorsabban haladjak. Igyekeztem begyűjteni a legjobb skilleket, körbebástyázni a kódbázist magas tesztlefedettségi elvárással, szigorú lint- és TypeScript-szabályokkal, biztonságot ellenőrző hookokkal, naprakészen tartott CLAUDE.md és DESIGN.md fájlokkal. Mégis, ahányszor nagyobb feladatot adtam, mindig megbántam és visszatértem az apró lépések politikájához. Ez segített a minőségen és átláthatóságon, de nem tette elhagyhatóvá az ellenőrzést.

Néhány pontban összefoglalom az ezzel kapcsolatos tapasztalataimat.

<br>

## Új funkció hozzáadásánál néha figyelmen kívül hagyja a meglévő gyakorlatot

Lehet, hogy ez a kódbázis növekedésének a következménye. A modell nem tudja betölteni a teljes kódot a kontextusába, az általános design szabályok nem feltétlenül tudnak lefedni minden apró részletet, így előfordul, hogy újra létrehoz egy komponenst, amire már volt példa. Ráadásul előfordult, hogy az új komponens kicsit másképp néz ki, mint ahogy az applikáció egy másik részén megjelenik. Például nálam a státuszválasztó chipeknél az egyik helyen került egy pont a címke elé, a másikon nem.

<br>

Ideális esetben a teljes applikáció designja kész van, mire nekikezdünk a munkának és minden lehetséges komponenst létrehozunk az oldalak fejlesztése előtt. Azonban, ha időközben jönnek változtatási kérések, külön figyelnünk kell, hogy az új megoldás összhangban legyen a korábbi megoldásokkal.

<br>

## Nem rendelkezik emberi szemmel, ami a térközhasználatot illeti

Van külön skillem, ami a térbeli elrendezés kialakítását segíti, mégis többször belefutottam furcsa megoldásokba.
- túl vékony padding valamelyik oldalon
- horizontálisan a tartalomnak és a konténernek is van paddingje, így a horizontális és vertikális eltartás nem egyezik meg
- 200%-os nagyításnál nem növeli arányosan a térközt és zsúfolt hatás jön létre (Azt meg kell adnom neki, hogy az AI gyorsasága nélkül sokkal kevesebb kapacitás maradna a 200%-os nézet ellenőrzésére.)
- a listaelem egyik része sok elemet tartalmaz, a másik üres
- szekciók közötti megfelelő eltartás eltalálása, ami segítené a vizuális hierarchiát

<br>

## Nem mindig veszi figyelembe az emberi limitációkat

Ez valahol érthető. Természetesen, ha azt kérem, hogy nézzen utána a legfrissebb gyakorlatnak, ami a felhasználói élményt illeti, akkor sokszor nagyon jó megoldásokat javasol. Ennek ellenére a leggyakoribb kiigazítási kérésem a felhasználással kapcsolatos. Néhány példa:
- tűnjön el a jelszóhiba, ha már helyes az input
- legyen megfelelő a kontrasztja a határoló elemnek
- ne nézzen ki gombnak az, ami csak szűrőérték kijelölésére szolgál
- ne legyenek túl harsányak a színek, ahol több van egy helyen
- legyen elöl a fontosabb információ
- ne legyen útban a billentyűzet, amíg nincs rá szükség (mobilon)
- ne szólítsa fel egy akcióra a felhasználót, ami nem célunk, csak a lehetőséget kell biztosítanunk rá
- eltérő fontosságú elemek ne legyenek ugyanúgy kezelve
- a csoportosításnál vegye figyelembe, melyik információ fontos az embereknek

<br>

## Meg kell tanítani, hogy ellenőrizze a különböző nézeteket

Eleinte sokszor előfordult, hogy mobil nézetben egy szöveg el lett vágva, vagy túlcsúszott, vagy természetellenes volt egy elrendezés. Szerencsére ezek olyan hibák, amelyek valamelyest javulnak visszajelzés hatására. Nálam az ilyesmi miatt van a projektszintű memória bekapcsolva, de egyedi skilleket is készíthetünk.

<br>

A skill létrehozását is rábízhatjuk: mi csak leírjuk a célt, a szabályokat és a lépéseket. Ehhez érdemes telepíteni a hivatalos Skill Creator plugint.

```
/plugin install skill-creator@claude-plugins-official
```

<br>

## Akadálymentesítés ellenőrzése

Nem alapértelmezett, hogy mindig odafigyeljen az akadálymentességre, ezért legtöbbször külön kiemelem, és ehhez is van skill a frontend kódbázisban.

Ami sokszor nem sikerül elsőre: a TalkBack működése Androidon. Ha ez fontos, akkor nagyjából elkerülhetetlen, hogy manuálisan ellenőrizzük, és visszajelezzük, mi nem sikerült.

<br>

## Néha nagyon magabiztosan állít valamit, ami nem igaz

Talán a tokenhasználat optimalizálásának egyik mellékhatása, de volt, hogy olyasmit állított, ami tényszerűen nem volt igaz, mert nem ellenőrizte, hanem egy korábbi kontextusból olvasta vissza.

<br>

## Apróbb UI javításokat néha gyorsabb kézzel megcsinálni

Ahhoz, hogy egy CSS-osztályt megváltoztasson, azonosítania kell a releváns kódrészletet, ellenőriznie az eredményt böngésző segítségével és így tovább. Ilyenkor gyorsabb, ha mi csináljuk meg.

<br>

## Összegzés

Ez a cikk nem arról szól, hogy nem elég jó az AI. [Már korábban írtam](/hu/blog/my-experiences-with-ai/), hogy meglepett, hogy mennyit fejlődött az elmúlt évben. Pont a lenyűgöző teljesítménye miatt lankadt néha az éberségem, és kellett rájönnöm, hogy még sok mindenre oda kell figyelni. Talán eljön az a pont, amikor már nem kell. Jelenleg viszont szerintem még ne engedjük el a gyeplőt.