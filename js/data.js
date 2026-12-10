/* =====================================================================
   DATA WEBU - SEM SE UPRAVUJÍ TEXTY, PRODUKTY, CENY A KONTAKTY
   Prezentační kód (app.js) si vše bere odsud. Nový produkt = nový blok
   v poli PRODUCTS. Stránku není potřeba přepisovat.
   ===================================================================== */

window.SITE = {
  brand: "Pořadník",
  brandShort: "Pořadník",
  tagline: "Jednoduché programy pro řemeslníky a malé firmy",
  contact: {
    email: "info@priklad.cz",    // TODO: skutečný e-mail
    phone: "+420 000 000 000",   // TODO: skutečný telefon
    company: "Firemní údaje doplníme (název, IČO, sídlo)"
  },
  currency: "Kč"
};

/* Ceny: číslo v Kč bez DPH/s DPH upřesnit. Zatím demonstrační. */
window.PRODUCTS = [
  {
    id: "zakladni", thumb: "zakazky",
    name: "Základní pomocník",
    benefit: "Jeden jednoduchý program přesně pro vás",
    short: "Zkopírujeme jednu vaši tabulku do programu a zautomatizujeme ji. Pracujete po svém, jen bez opisování.",
    forWhom: "Pro řemeslníky a drobné živnostníky, kteří chtějí zrušit opisování a mít pořádek v jedné věci.",
    price: 10000,
    problem: "Zákazníky, zakázky nebo nabídky vedete v papíru či Excelu a pořád dokola je přepisujete. Chcete jednoduchou pomoc, ne velký systém.",
    features: ["Podle vašeho Excelu nebo sešitu", "Vaše názvy a postupy, žádná šablona", "Tisk a PDF"],
    examples: ["zakaznici", "zakazky", "nabidky", "material"],
    examplesNote: "Vyberete si jednu z oblastí. Takto mohou vypadat:"
  },
  {
    id: "rozsireny", thumb: "nabidky",
    name: "Rozšířený pomocník",
    benefit: "Více věcí propojených dohromady",
    short: "Zkopírujeme víc vašich tabulek a propojíme je. Zákazníka zadáte jednou a objeví se všude.",
    forWhom: "Pro menší firmy a živnostníky, kteří řeší víc věcí najednou a chtějí je mít propojené.",
    price: 20000,
    problem: "Máte víc tabulek a sešitů a v každém stejné údaje. Hledáte, co jste komu slíbili, a nabídky skládáte ručně.",
    features: ["Více vašich tabulek propojených", "Zákazník se doplní všude sám", "Nabídky s výpočtem a PDF"],
    examples: ["zakaznici", "zakazky", "nabidky", "servis", "material"],
    examplesNote: "Spojíme tolik částí, kolik potřebujete. Takto mohou vypadat:"
  }
];

window.SERVICES = {
  title: "Úpravy a doplnění",
  priceFrom: 1500,
  priceTo: 5000,
  text: "Chcete po čase něco přidat nebo změnit? Tiskopis, sloupec, import z Excelu, malou funkci. Cenu řekneme předem."
};

window.PROFESSIONS = [
  { name: "Truhláři", icon: "saw", say: "Večer po dílně sedím nad nabídkami a nevím, kolik jsem komu slíbil dřeva.", tasks: ["Nabídky na nábytek na míru", "Termíny zakázek a montáží", "Přehled materiálu v dílně"] },
  { name: "Topenáři a instalatéři", icon: "pipe", say: "Zákazník volá kvůli kotli a já hledám, kdy jsem u něj byl naposledy.", tasks: ["Nabídky na výměnu kotle a rozvody", "Historie oprav u zákazníka", "Připomínky kontrol"] },
  { name: "Elektrikáři", icon: "bolt", say: "Kabel dojde uprostřed práce a musím jet do obchodu.", tasks: ["Nabídky na rozvaděče a instalace", "Zakázky a revize", "Přehled kabelů a součástek"] },
  { name: "Stavební firmy", icon: "wall", say: "Běží mi tři stavby naráz a termíny mám napsané na kusu papíru.", tasks: ["Přehled stavebních zakázek", "Cenové nabídky po položkách", "Materiál na stavbu"] },
  { name: "Servisní technici", icon: "wrench", say: "Po roce nevím, co jsme u zákazníka vlastně dělali.", tasks: ["Záznamy o zásazích", "Historie oprav", "Plánované kontroly"] },
  { name: "Montážní firmy", icon: "crane", say: "Partu v terénu mám jen v hlavě a na papírku.", tasks: ["Termíny a stav montáží", "Nabídky podle ceníku", "Materiál pro party v terénu"] },
  { name: "Hodinoví manželé a údržbáři", icon: "wrench", say: "Samá drobná práce a nikdy nevím, komu jsem co a kdy dělal.", tasks: ["Seznam zákazníků a drobných zakázek", "Rychlé nabídky a vyúčtování", "Přehled materiálu v autě"] },
  { name: "Ostatní živnostníci", icon: "briefcase", say: "Na všechno jsem sám a papíry mi berou čas na práci.", tasks: ["Kartotéka zákazníků", "Jednoduché nabídky", "Přehled práce na měsíc dopředu"] }
];

window.COMPARE = {
  general: {
    title: "Čím nejsme",
    items: ["Online CRM systém", "Napojení na účetnictví a e-shopy", "Řešení pro firmy s desítkami zaměstnanců", "Předplatné a měsíční poplatky"]
  },
  ours: {
    title: "Čím jsme",
    items: ["První pomoc pro ty, kdo dnes jedou na papíru, Excelu a Wordu", "Každý program je originál, žádná šablona", "Kopie vašich zvyklostí, jen zautomatizovaná", "Jednorázová cena a data u vás"]
  }
};

window.STEPS = [
  { t: "Ukážete svůj Excel", d: "Tabulku, sešit nebo postup, jak dnes pracujete." },
  { t: "Zkopírujeme a zautomatizujeme", d: "Program ušijeme podle vašich zvyklostí. Cenu znáte předem." },
  { t: "Nainstalujete", d: "Do počítače s Windows. Poradíme." },
  { t: "Pracujete po svém", d: "Zaplatíte jednou. Máte víc času na řemeslo." }
];

window.FAQ = [
  ["Kolik stojí program na míru?", "Základní pomocník (jeden program z jedné vaší tabulky) stojí 10 000 Kč. Rozšířený pomocník (více propojených tabulek, například zákazníci, zakázky a nabídky) stojí 20 000 Kč. Platí se jednou, bez měsíčních poplatků. Pozdější úpravy stojí 1 500 až 5 000 Kč podle složitosti. Ceny jsou zatím orientační."],
  ["Pro koho je Pořadník určený?", "Pro řemeslníky, živnostníky a malé firmy, které dnes vedou zákazníky, zakázky, nabídky nebo sklad v Excelu, ve Wordu nebo na papíře. Například truhláře, topenáře, elektrikáře, stavaře, údržbáře nebo servisní techniky."],
  ["Čím se liší od hotového programu nebo aplikace z internetu?", "Hotový program vás nutí pracovat podle něj. My děláme opak: zkopírujeme vaši tabulku, vaše názvy a postupy a jen je zautomatizujeme. Každý program je originál a běží ve vašem počítači."],
  ["Je to online CRM nebo systém napojený na účetnictví?", "Ne. Jsou to jednoduché programy pro Windows, které běží u vás v počítači. Nejsou propojené s účetnictvím ani s internetovými systémy. Jsou určené pro živnostníky a malé firmy, které dnes pracují s papírem, Excelem a Wordem. Pro velké firmy s desítkami zaměstnanců nejsou."],
  ["Potřebuji k používání internet?", "Ne. Aplikace běží přímo ve vašem počítači a pro běžnou práci internet nepotřebuje. Připojení se může hodit jen při stahování programu nebo aktualizace."],
  ["Kde jsou uložena moje data?", "Lokálně, na vašem počítači nebo na vašem vlastním firemním úložišti (například na síťovém disku). Nepotřebujeme je ukládat na našich serverech."],
  ["Platím každý měsíc?", "Ne. Licenci kupujete jednou a k zakoupené verzi programu ji máte bez časového omezení. Žádné povinné měsíční poplatky za používání neexistují."],
  ["Mohu aplikaci používat na více počítačích?", "Podmínky počtu zařízení upřesníme u každé aplikace. Základní licence počítá s používáním ve vaší firmě, rozšíření na více počítačů je věc domluvy. (Podmínky se před spuštěním prodeje doplní.)"],
  ["Musím se učit nové postupy?", "Ne, a to je hlavní myšlenka. Program upravíme podle toho, jak pracujete dnes: s vašimi pojmy, sloupci a podobou nabídek. Rozsah úprav se vždy domluví předem."],
  ["Co když potřebuji novou funkci?", "Napište nám. Úpravy a doplnění děláme podle složitosti za 1 500 až 5 000 Kč. Cenu uslyšíte předem."],
  ["Jak probíhá aktualizace?", "Aktualizace jsou dobrovolné. Používáte zakoupenou verzi, dokud chcete. Pokud si novější verzi přejete, nabídneme vám ji za dohodnutých podmínek."],
  ["Co když změním počítač?", "Program nainstalujete na nový počítač a přenesete do něj soubor s daty. Postup vám v případě potřeby poradíme."],
  ["Jak funguje zálohování?", "Data jsou běžné soubory ve vámi zvolené složce. O zálohování si rozhodujete sami, například kopií na externí disk nebo na firemní úložiště. Doporučení k zálohování vám rádi předáme."],
  ["Poskytujete technickou podporu?", "Ano, jako dobrovolnou placenou službu. Rozsah a cena podpory budou upřesněny před spuštěním prodeje."]
];

/* Příklady z praxe (programy, které vznikly z Excelu). Bez firemních údajů. */
window.PRAXE = [
  { title: "Kartotéka zákazníků", mock: "kart2", icon: "kartoteka",
    before: "Jedna velká tabulka. Špatně se v ní hledalo a poznámky ležely jinde.",
    after: ["Hledání za zlomek vteřiny", "U zákazníka historie poznámek (kdo a kdy)", "Údaje se doplní z hotových nabídek (PDF)", "Každý má své přihlášení a svá práva"] },
  { title: "Cenové nabídky", mock: "builder", icon: "nabidky",
    before: "Nabídky ve Wordu a v Excelu. Ceny se počítaly ručně.",
    after: ["Nabídka z vašeho ceníku", "Program sám počítá ceny a slevy", "Hotové PDF jedním kliknutím", "Více ceníků a varianty nabídky"] },
  { title: "Faktury a sklad", mock: "dash", icon: "sklad",
    before: "Sdílená tabulka s fakturami a zvlášť sklad.",
    after: ["Faktury, zálohy a dobropisy", "QR kód pro platbu", "Částečné platby a hlídání splatnosti", "Sklad propojený s fakturou", "Export pro účetní"] }
];
