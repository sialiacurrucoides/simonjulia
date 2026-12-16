export default {
  metaTitle: "Simon Júlia - Webfejlesztő",
  tagMetaTitle: "Bejegyzések: {tag} | Simon Júlia",
  tagMetaDescription: "Simon Júlia webfejlesztő jegyzetei a(z) „{tag}” témában: {posts}",
  metaDescription: "Simon Júlia webfejlesztő személyes oldala: jegyzetek webfejlesztésről, adatbázisokról, biztonságról és AI-ról, valamint saját projektek.",
  shareImageAlt: "Simon Júlia webfejlesztő, mellette egy illusztrált kert, a virágok között technológiák logóival",
  nav: {
    blog: "Digitális kert",
    about: "Rólam",
    projects: "Projektek",
    sqlQuiz: "SQL-kvíz",
  },
  digitalGarden: {
    definition: "A digitális kert folyamatosan fejlődő jegyzetek, ötletek és források nemlineáris gyűjteménye. Abban különbözik a blogoktól, hogy kevésbé szervezett, és idővel változhat, akárcsak egy kert.",
    introduction: "Nagyon szeretek új dolgokat tanulni, és arra gondoltam, hogy készítek néhány jegyzetet a tanultakról a jövőbeli énemnek vagy más olyan fejlesztőknek, akik ezeket érdekesnek találhatják."
  },
  about: {
    degree: "Kognitív pszichológiából szereztem PhD-fokozatot, és nagyon szerettem az alapkutatást. Idővel azonban egyre inkább szükségét éreztem annak, hogy valami kézzelfoghatót hozzak létre.",
    programmingRoots: "A programozás mindig közel állt hozzám: már az alapképzésem alatt is próbáltam kis játékokat készíteni. Később kísérleti feladatok megjelenítéséhez és adatelemzéshez használtam.",
    programmingWhy: "Aztán rátaláltam a webfejlesztésre, egy olyan területre, amely sok érdeklődési körömhöz kapcsolódik: problémamegoldás, vizuális művészet és az emberi viselkedés.",
    experience: "Az elmúlt öt évben (2021–2026) fantasztikus csapatokban dolgoztam (Warner Brothers, Warner Brothers and Discovery, a Mindtechapps belső csapatai, IESF, Mazed, Spotify). Mindig hálás leszek azoknak a vezetőknek, akiktől rengeteget tanultam (teljesség igénye nélkül): Lei, Mikael Ek, Légár Eszter, Volosin Márton, Tóth Dávid és Néninger Milán.",
    choiceOfWeapon: "Választott eszközeim:",
    hobbies: "Hobbik: kertészkedés, kutyázás, növényi alapú receptekkel való kísérletezés, olvasás"
  },
  projects: {
    descriptionOld: "Vívódtam, hogy megmutassak-e valamit a legelső próbálkozásaimból, de egyszerűen cukinak találtam, hogy írtam egy játékot, amelyből megtanulhattam, mely műanyagtípusok újrahasznosíthatók.",
    plastic3matchDescription: "Csak az újrahasznosítható műanyagdarabokat tudod kombinálni és eltávolítani, kivéve, ha új technológiát fejlesztesz.",
    kasszy: {
      eyebrow: "Kiemelt projekt",
      tagline: "PWA a háztartás mindennapi pénzügyeihez: tranzakciók, bevásárlólista és kamra egy helyen.",
      cta: "Kasszy kipróbálása",
      learnMore: "Bővebben a Kasszyról",
      newTab: "(új lapon nyílik meg)",
      imageAlt: "A Kasszy bejelentkező képernyője Face ID-s, Google-os és e-mailes belépéssel",
      carouselLabel: "A Kasszy funkciói",
      prev: "Előző funkció",
      next: "Következő funkció",
      slideLabel: "{current} / {total}",
      features: {
        login: {
          title: "Belépés, ahogy kényelmes",
          description: "Google-fiókkal vagy e-mail-címmel és jelszóval. A kétlépcsős azonosítás opcionális: te döntöd el, mennyire legyen szigorú."
        },
        passkey: {
          title: "Passkey",
          description: "Jelszó helyett Face ID vagy ujjlenyomat: gyorsabb, és ellenáll az adathalászatnak."
        },
        mcp: {
          title: "AI-asszisztenssel is működik",
          description: "Csatlakoztasd a Claude-ot vagy a ChatGPT-t a Kasszy MCP-szerveréhez, és kérésedre rögzíti a tranzakciókat, vagy frissíti a bevásárlólistát és a kamrát."
        },
        offline: {
          title: "Offline bevásárlólista",
          description: "Ha egyszer betöltődött, a bevásárlólista a boltban térerő nélkül is elérhető."
        },
        realtime: {
          title: "Élő tudástárjelvény",
          description: "Amint új tudástárcikk jelenik meg, a jelvény valós időben frissül. A tudástár jelenleg csak az adminok számára érhető el."
        },
        recurring: {
          title: "Ismétlődő tranzakciók",
          description: "Állítsd be a rendszeres számlákat és előfizetéseket. Egy ütemezett feladat küld alkalmazáson belüli emlékeztetőt az esedékesség előtti napon."
        },
        push: {
          title: "Választható push értesítések",
          description: "Külön kapcsolhatod be a napi emlékeztetőt és az ismétlődő tranzakciók emlékeztetőjét. Ha be vagy jelentkezve, akkor is megérkeznek, amikor az alkalmazás a háttérben fut."
        },
        backup: {
          title: "Napi mentés",
          description: "Az adatokról mindennap automatikus biztonsági mentés készül."
        },
        encryption: {
          title: "Titkosított összegek",
          description: "A tranzakciók összegei titkosítva tárolódnak, így az adatbázisban nem olvashatók egyszerű számként."
        },
        sharing: {
          title: "Közös kamra és bevásárlólista",
          description: "Oszd meg a kamrát és a bevásárlólistát a háztartással, így mindenki ugyanazt a listát látja."
        },
        securityAlerts: {
          title: "Értesítés fontos pillanatokról",
          description: "E-mailt kapsz a tranzakciók exportálásakor, a kétlépcsős azonosítás bekapcsolásakor és a fiók megszüntetésekor."
        },
        export: {
          title: "Tranzakciók exportálása",
          description: "Töltsd le a tranzakcióidat, és dolgozz velük bárhol máshol."
        },
        import: {
          title: "Régi tranzakciók importálása",
          description: "Hozd át a korábbi előzményeidet, hogy ne nulláról kelljen kezdeni."
        },
        stats: {
          title: "Statisztikák",
          description: "Többféle grafikon és összesítés mutatja meg, hová megy a pénz."
        }
      }
    },
  },
  author: {
    name: "Simon Júlia",
    alternateName: "Júlia Simon",
    jobTitle: "Webfejlesztő",
  },
  post: {
    updated: "Frissítve:",
    firstPublished: "Első megjelenés:",
  },
  notFound: {
    heading: "Az oldal nem található",
    message: "Ez az oldal nem létezik, vagy átkerült máshová.",
    homeLink: "Ugrás a főoldalra",
  },
  footer: {
    copyright: "- © Simon Júlia 2021 -",
  },
  dyslexicToggle: {
    dyslexicMode: "Diszlexiabarát szöveg bekapcsolása",
    dyslexicModeDisclaimer: "A beállításodat a böngésződ helyi tárolójába mentjük, hogy oldalváltáskor is megmaradjon. A gomb használatával elfogadod ezt a mentési módot. Az adat csak a saját eszközödön van: a honlap üzemeltetője nem fér hozzá, és más módon sem menti.",
    settings: "Beállítások"
  },
  sqlQuiz: {
    metaTitle: "SQL-kvíz | Simon Júlia – webfejlesztő",
    metaDescription: "Teszteld a PostgreSQL-tudásodat egy ingyenes, interaktív kvízzel kezdő, haladó és profi szinten.",
    heading: "PostgreSQL SQL-kvíz",
    intro: "Válassz egy nehézségi szintet egy 15 kérdéses PostgreSQL kvíz elindításához. (A kérdések angol nyelvűek.) Tanuld meg a helyes gondolkodásmódot, a kulcsszavakat és a buktatókat, hogy magabiztosan tudj lekérdezéseket tartalmazó PR-eket átnézni.",
    levelSelect: {
      heading: "Válassz szintet",
      beginnerLabel: "Kezdő",
      beginnerDescription: "Alapvető SELECT-utasítások, szűrés, rendezés és egyszerű join-ok.",
      intermediateLabel: "Haladó",
      intermediateDescription: "Többtáblás join-ok, allekérdezések, CTE-k és aggregálások.",
      expertLabel: "Profi",
      expertDescription: "Ablakfüggvények, indexelés, zárolás és kevésbé ismert kulcsszavak.",
      startButton: "Kvíz indítása"
    },
    quiz: {
      progressTemplate: "{current}. kérdés / {total}",
      correctFeedback: "Helyes!",
      incorrectFeedback: "Helytelen",
      explanationLabel: "Magyarázat",
      nextButton: "Következő kérdés"
    },
    results: {
      heading: "Vége a kvíznek!",
      scoreTemplate: "{score} / {total} pontot értél el",
      playAgainButton: "Újrajátszás",
      changeLevelButton: "Másik szint választása"
    }
  }
};