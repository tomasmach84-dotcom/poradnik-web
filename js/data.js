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

/* Cena: rozpětí od-do. Nejsme plátci DPH, cena je konečná (změnit, až se to změní). */
window.PRODUCTS = [
  {
    id: "program", thumb: "zakazky",
    name: "Váš program na míru",
    benefit: "Program se přizpůsobí vám, ne vy jemu",
    short: "Zkopírujeme vaši tabulku nebo sešit do programu a zautomatizujeme. Vaše názvy, vaše postupy. Běží ve vašem počítači, i bez internetu.",
    forWhom: "Pro řemeslníky, živnostníky a malé firmy, které dnes jedou na papíru, Excelu a Wordu.",
    priceFrom: 5900, priceTo: 15000,
    priceNote: "Běžně 5 900 až cca 15 000 Kč podle náročnosti. Přesnou cenu řekneme předem.",
    vatNote: "Nejsme plátci DPH, cena je konečná.",
    problem: "Zákazníky, zakázky nebo nabídky vedete v papíru či Excelu a pořád dokola je přepisujete. Hotové programy vás nutí pracovat podle nich a online služby bez internetu nefungují.",
    features: ["Podle vašeho Excelu nebo sešitu", "Vaše názvy a postupy, žádná šablona", "Funguje i bez internetu", "Tisk a PDF"],
    examples: ["zakaznici", "zakazky", "nabidky", "servis", "material"],
    examplesNote: "Jednu oblast, nebo víc propojených. Takto mohou vypadat:"
  }
];

window.SERVICES = {
  title: "Úpravy a doplnění",
  priceFrom: 990,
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
    title: "Hotové a online programy",
    items: ["Vy se musíte přizpůsobit programu", "Bez internetu nefungují", "Když jejich služba vypadne, stojí i vaše práce", "Účet na internetu, na který se dá útočit", "Měsíční poplatky"]
  },
  ours: {
    title: "Pořadník",
    items: ["Program se přizpůsobí vám a vašim zvyklostem", "Běží ve vašem počítači, i bez internetu", "Spadne síť? Řemeslo jede dál", "Žádný online účet, data u vás", "Zaplatíte jednou"]
  }
};

window.STEPS = [
  { t: "Ukážete svůj Excel", d: "Tabulku, sešit nebo postup, jak dnes pracujete." },
  { t: "Zkopírujeme a zautomatizujeme", d: "Program ušijeme podle vašich zvyklostí. Cenu znáte předem." },
  { t: "Nainstalujete", d: "Do počítače s Windows. Poradíme." },
  { t: "Pracujete po svém", d: "Zaplatíte jednou. Máte víc času na řemeslo." }
];

window.FAQ = [
  ["Kolik stojí program na míru?", "Od 5 900 Kč, běžně 5 900 až cca 15 000 Kč podle náročnosti (jedna tabulka, nebo víc propojených částí). Přesnou cenu řekneme předem. Platí se jednou, bez měsíčních poplatků. Pozdější úpravy od 990 Kč. Nejsme plátci DPH, cena je konečná. Ceny jsou zatím orientační."],
  ["Pro koho je Pořadník určený?", "Pro řemeslníky, živnostníky a malé firmy, které dnes vedou zákazníky, zakázky, nabídky nebo sklad v Excelu, ve Wordu nebo na papíře. Například truhláře, topenáře, elektrikáře, stavaře, údržbáře nebo servisní techniky."],
  ["Čím se liší od hotového programu nebo aplikace z internetu?", "Hotový program vás nutí pracovat podle něj. My děláme opak: přizpůsobíme se vám. Zkopírujeme vaši tabulku, vaše názvy a postupy a jen je zautomatizujeme. Program běží ve vašem počítači, takže nezávisí na internetu ani na cizím serveru. Když vypadne síť nebo cloudová služba, pracujete dál."],
  ["Je to online CRM nebo systém napojený na účetnictví?", "Ne. Jsou to jednoduché programy pro Windows, které běží u vás v počítači. Nejsou propojené s účetnictvím ani s internetovými systémy. Jsou určené pro živnostníky a malé firmy, které dnes pracují s papírem, Excelem a Wordem. Pro velké firmy s desítkami zaměstnanců nejsou."],
  ["Potřebuji k používání internet?", "Ne. Program běží přímo ve vašem počítači a pro běžnou práci internet nepotřebuje. Výpadek internetu ani výpadek cizí služby vás nezastaví. Připojení se hodí jen při stahování programu nebo aktualizace."],
  ["Kde jsou uložena moje data?", "Lokálně, na vašem počítači nebo na vašem vlastním firemním úložišti (například na síťovém disku). Nepotřebujeme je ukládat na našich serverech."],
  ["Platím každý měsíc?", "Ne. Licenci kupujete jednou a k zakoupené verzi programu ji máte bez časového omezení. Žádné povinné měsíční poplatky za používání neexistují."],
  ["Mohu aplikaci používat na více počítačích?", "Podmínky počtu zařízení upřesníme u každé aplikace. Základní licence počítá s používáním ve vaší firmě, rozšíření na více počítačů je věc domluvy. (Podmínky se před spuštěním prodeje doplní.)"],
  ["Musím se učit nové postupy?", "Ne, a to je hlavní myšlenka. Program upravíme podle toho, jak pracujete dnes: s vašimi pojmy, sloupci a podobou nabídek. Rozsah úprav se vždy domluví předem."],
  ["Co když potřebuji novou funkci?", "Napište nám. Úpravy a doplnění děláme od 990 Kč podle složitosti. Cenu uslyšíte předem."],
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
