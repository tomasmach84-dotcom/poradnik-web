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
    email: "info@mujporadnik.cz",
    phone: "",   // telefon doplnit, až bude (prázdný se na webu nezobrazí)
    company: "Programy vytváří TMAI APPS"
  },
  currency: "Kč"
};

/* Cena: rozpětí od-do. Nejsme plátci DPH, cena je konečná (změnit, až se to změní). */
window.PRODUCTS = [
  {
    id: "program", thumb: "zakazky",
    name: "Váš program na míru",
    benefit: "Program se přizpůsobí vám, ne vy jemu",
    short: "Převedeme váš sešit, papíry nebo tabulku do programu a zautomatizujeme. Vaše názvy, vaše postupy. Běží ve vašem počítači, i bez internetu.",
    forWhom: "Pro řemeslníky, živnostníky a malé firmy, které dnes jedou na sešitu, papírcích, Excelu nebo Wordu.",
    priceFrom: 4900, priceTo: 15000,
    priceNote: "Běžně 4 900 až cca 15 000 Kč podle náročnosti. Přesnou cenu řekneme předem.",
    vatNote: "Nejsme plátci DPH, cena je konečná.",
    problem: "Zákazníky, zakázky nebo nabídky vedete v sešitu, na papírcích nebo v Excelu a pořád dokola je přepisujete. Hotové programy vás nutí pracovat podle nich a online služby bez internetu nefungují.",
    features: ["Podle vašeho sešitu, papírů nebo Excelu", "Vaše názvy a postupy, žádná šablona", "Funguje i bez internetu", "Tisk a PDF"],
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
  head: ["Hotový nebo online program", "Pořadník"],
  rows: [
    ["Přizpůsobujete se vy", "Přizpůsobíme se my"],
    ["Data v cizím cloudu", "Data ve vašem počítači"],
    ["Bez internetu nefunguje", "Funguje i bez internetu"],
    ["Měsíční poplatek", "Zaplatíte jednou"],
    ["Zpráva „předplatné vám končí“", "Program je váš napořád"]
  ]
};

window.STEPS = [
  { t: "Ukážete, jak to vedete", d: "Sešit, papírky, tabulku, nebo nám to jen popíšete." },
  { t: "Zkopírujeme a zautomatizujeme", d: "Program ušijeme podle vašich zvyklostí. Cenu znáte předem." },
  { t: "Nainstalujete", d: "Do počítače s Windows. Poradíme." },
  { t: "Pracujete po svém", d: "Zaplatíte jednou. Máte víc času na řemeslo." }
];

window.FAQ = [
  ["Kolik stojí program na míru?", "Od 4 900 Kč, běžně 4 900 až cca 15 000 Kč podle náročnosti (jedna tabulka, nebo víc propojených částí). Přesnou cenu řekneme předem. Platí se jednou, bez měsíčních poplatků. Pozdější úpravy od 990 Kč. Nejsme plátci DPH, cena je konečná. Ceny jsou zatím orientační."],
  ["Pro koho je Pořadník určený?", "Pro řemeslníky, živnostníky a malé firmy, které dnes vedou zákazníky, zakázky, nabídky, faktury nebo sklad v sešitu, na papírcích, v Excelu nebo ve Wordu. Například truhláře, topenáře, elektrikáře, stavaře, čalouníky, zahradníky, autoservisy, kominíky, servisní techniky, ale třeba i kadeřníky, kosmetičky nebo fotografy."],
  ["Čím se liší od hotového programu nebo aplikace z internetu?", "Hotový program vás nutí pracovat podle něj. My děláme opak: přizpůsobíme se vám. Převezmeme váš sešit, papíry nebo tabulku, vaše názvy a postupy a jen je zautomatizujeme. Program běží ve vašem počítači, takže nezávisí na internetu ani na cizím serveru. Když vypadne síť nebo cloudová služba, pracujete dál."],
  ["Je to online CRM nebo systém napojený na účetnictví?", "Ne. Jsou to jednoduché programy pro Windows, které běží u vás v počítači. Nejsou propojené s účetnictvím ani s internetovými systémy. Jsou určené pro živnostníky a malé firmy, které dnes pracují se sešitem, papíry, Excelem nebo Wordem. Pro velké firmy s desítkami zaměstnanců nejsou."],
  ["Potřebuji k používání internet?", "Ne. Program běží přímo ve vašem počítači a pro běžnou práci internet nepotřebuje. Výpadek internetu ani výpadek cizí služby vás nezastaví. Připojení se hodí jen při stahování programu nebo aktualizace."],
  ["Kde jsou uložena moje data?", "Lokálně, na vašem počítači nebo na vašem vlastním firemním úložišti (například na síťovém disku). Nepotřebujeme je ukládat na našich serverech."],
  ["Platím každý měsíc?", "Ne. Zaplatíte jednou a zakoupenou verzi máte bez časového omezení. Žádné předplatné, žádné měsíční poplatky a žádná zpráva, že vám něco končí."],
  ["Co se stane, když přestanu platit?", "Nic, protože žádné předplatné neplatíte. Zaplatíte jednou a program i všechna data zůstávají vaše. Nikdo vám je nevypne ani nezamkne."],
  ["Mohu aplikaci používat na více počítačích?", "Podmínky počtu zařízení upřesníme u každé aplikace. Základní licence počítá s používáním ve vaší firmě, rozšíření na více počítačů je věc domluvy. (Podmínky se před spuštěním prodeje doplní.)"],
  ["Musím se učit nové postupy?", "Ne, a to je hlavní myšlenka. Program se přizpůsobí tomu, jak pracujete dnes: vašim pojmům, sloupcům a podobě nabídek. Když narazíme na něco, co jde udělat jednodušeji, poradíme. Rozhodnutí je ale vždycky na vás."],
  ["Co když potřebuji novou funkci?", "Napište nám. Úpravy a doplnění děláme od 990 Kč podle složitosti. Cenu uslyšíte předem."],
  ["Jak probíhá aktualizace?", "Aktualizace jsou dobrovolné. Používáte zakoupenou verzi, dokud chcete. Pokud si novější verzi přejete, nabídneme vám ji za dohodnutých podmínek."],
  ["Co když změním počítač?", "Program nainstalujete na nový počítač a přenesete do něj soubor s daty. Postup vám v případě potřeby poradíme."],
  ["Jak funguje zálohování?", "Data jsou běžné soubory ve vámi zvolené složce. O zálohování si rozhodujete sami, například kopií na externí disk nebo na firemní úložiště. Doporučení k zálohování vám rádi předáme."],
  ["Poskytujete technickou podporu?", "Ano, jako dobrovolnou placenou službu. Rozsah a cena podpory budou upřesněny před spuštěním prodeje."]
];

/* Příklady (programy z papírů, sešitů a tabulek). Bez firemních údajů. */
window.PRAXE = [
  { title: "Kartotéka zákazníků", mock: "kart2", icon: "kartoteka",
    from: ["sesit", "telefon", "excel"],
    before: "Kontakty v sešitu, v telefonu a v tabulce. Poznámky ležely jinde.",
    after: ["Hledání za zlomek vteřiny", "U zákazníka historie poznámek (kdo a kdy)", "Údaje se doplní z hotových nabídek (PDF)", "Každý má své přihlášení a svá práva"] },
  { title: "Cenové nabídky", mock: "builder", icon: "nabidky",
    from: ["sesit", "word", "excel"],
    before: "Nabídky ručně, ve Wordu nebo v Excelu. Ceny z hlavy a z kalkulačky.",
    after: ["Nabídka z vašeho ceníku", "Program sám počítá ceny a slevy", "Hotové PDF jedním kliknutím", "Více ceníků a varianty nabídky"] },
  { title: "Faktury a sklad", mock: "dash", icon: "sklad",
    from: ["papirky", "excel"],
    before: "Faktury v šanonu a v tabulce, sklad na papírcích.",
    after: ["Faktury, zálohy a dobropisy", "QR kód pro platbu", "Částečné platby a hlídání splatnosti", "Sklad propojený s fakturou", "Export pro účetní"] }
];
