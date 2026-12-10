/* Ukázky vzhledu aplikací (fiktivní data). Každá aplikace má jiný typ okna.
   main = základní ukázka, alt = "stejný program u jiné firmy".
   theme = barva okna. Typy: contacts, kanban, quote, schedule, stock. */
window.MOCKS = {
  kart2: { main: { kind: "kart2", theme: "#2563eb", title: "Kartotéka zákazníků",
      list: [["Stavby Dvořák s.r.o.", "čeká na schválení", "amber"], ["Kovář Tomáš", "zavolat zpět", "red"], ["BD Slunce", "hotovo", "green"], ["Reality Haná", "nová", "blue"]],
      detail: { name: "Stavby Dvořák s.r.o.", tel: "602 000 222", mail: "info@dvorak.example",
        history: [["amber", "Jana · 10:32", "Stav: čeká na schválení"], ["blue", "Petr · včera", "Telefonát, ptá se na termín"], ["green", "Jana · 3. 11.", "Nabídka odeslána"]] } } },
  builder: { main: { kind: "builder", theme: "#0f9d7a", title: "Nabídky", customer: "Novák Jan",
      catalog: [["Kotel 24 kW", "28 000 Kč"], ["Potrubí a fitinky", "4 600 Kč"], ["Montáž", "800 Kč/h"], ["Revize", "1 500 Kč"]], hot: 2,
      lines: [["Kotel 24 kW", "1", "28 000"], ["Potrubí a fitinky", "1", "4 600"], ["Montáž", "10", "8 000"]], total: "38 570 Kč" } },
  dash: { main: { kind: "dash", theme: "#1f8a5b", title: "Faktury a sklad",
      kpis: [["Zaplaceno", "186 400", "green"], ["Čeká", "42 000", "amber"], ["Po splatnosti", "3 200", "red"]],
      bars: [["čer", 38], ["čvc", 52], ["srp", 31], ["zář", 64], ["říj", 58], ["lis", 72]],
      rows: [["2026-0031", "Procházka", "3 200", "po splatnosti", "red"], ["2026-0032", "Novák", "42 000", "čeká", "amber"], ["2026-0030", "BD Slunce", "120 000", "zaplaceno", "green"]] } },
  zaznamy: { main: { kind: "contacts", theme: "#0f766e", title: "Kartotéka", altLabel: "Kartotéka",
      list: [["Stavby Dvořák s.r.o.", "Olomouc"], ["Kovář Tomáš", "Otrokovice"], ["BD Slunce", "Brno"], ["Reality Haná", "Olomouc"]],
      detail: { name: "Stavby Dvořák s.r.o.", meta: ["Olomouc, Hlavní 8", "602 000 222", "info@dvorak.example"], tags: ["Rozvaděče", "Stálý zákazník"],
        note: "Nová nabídka čeká na schválení.",
        history: [["Jana, 10:32", "Změna stavu: čeká na schválení"], ["Petr, včera", "Telefonát, zajímá ho termín"], ["Jana, 3. 11.", "Nabídka odeslána"]] } } },
  faktury: { main: { kind: "quote", theme: "#1f8a5b", title: "Faktura 2026-0031", tools: ["Uložit PDF", "QR platba", "Zaplaceno"], customer: "Procházka Petr, Prostějov",
      items: [["Servis klimatizace", "1 ks", "2 200"], ["Doprava", "1 ks", "400"], ["Materiál", "1 sada", "600"]], total: "3 200 Kč" } },
  zakaznici: {
    main: { kind: "contacts", theme: "#2b7fff", title: "Zákazníci", altLabel: "Truhlářství",
      list: [["Novák Jan", "Brno"], ["Stavby Dvořák s.r.o.", "Olomouc"], ["Svobodová Marie", "Zlín"], ["BD Slunce", "Brno"], ["Procházka Petr", "Prostějov"]],
      detail: { name: "Novák Jan", meta: ["Brno, Květná 12", "777 000 111", "jan.novak@priklad.cz"], tags: ["Kuchyň", "Stálý zákazník"],
        note: "Volat po 16. hodině. Chce dub, matný lak.",
        history: [["12. 11.", "Telefonát: potvrzen termín zaměření"], ["28. 10.", "Nabídka odeslána e-mailem"], ["15. 10.", "První schůzka na místě"]] } },
    alt: { kind: "contacts", theme: "#0f9d7a", title: "Klienti", altLabel: "Topenářská firma",
      list: [["Pension U Lípy", "Zlín"], ["Hotel Panorama", "Vsetín"], ["Kovář Tomáš", "Otrokovice"], ["Reality Haná", "Olomouc"]],
      detail: { name: "Pension U Lípy", meta: ["Zlín, Lipová 5", "603 000 777", "recepce@priklad.cz"], tags: ["Kotelna", "Roční smlouva"],
        note: "Klíč od kotelny na recepci. Servis vždy před sezónou.",
        history: [["2. 4.", "Servis kotle, vyměněn filtr"], ["20. 3.", "Objednávka servisu telefonicky"], ["5. 11.", "Roční prohlídka"]] } }
  },
  zakazky: {
    main: { kind: "kanban", theme: "#1f9d55", title: "Zakázky",
      cols: [["Čeká", [["Rozvaděč 3f", "Stavby Dvořák", "25. 11."], ["Koupelna", "BD Slunce", "2. 12."]]],
             ["Probíhá", [["Kuchyň na míru", "Novák Jan", "20. 11."], ["Výměna kotle", "Svobodová", "18. 11."]]],
             ["Hotovo", [["Servis klimatizace", "Procházka", "5. 11."]]]] },
    alt: { kind: "kanban", theme: "#c2410c", title: "Výroba", altLabel: "Truhlářská dílna",
      cols: [["K zaměření", [["Šatna", "Kovář", "tento týden"]]],
             ["Ve výrobě", [["Kuchyň dub", "Novák", "20. 11."], ["Schody", "Dvořák", "30. 11."]]],
             ["K montáži", [["Vestavba", "Haná", "17. 11."]]]] }
  },
  nabidky: {
    main: { kind: "quote", theme: "#2b7fff", title: "Nabídka č. 2026-014", customer: "Novák Jan, Brno",
      items: [["Kotel kondenzační 24 kW", "1 ks", "28 000"], ["Potrubí a fitinky", "1 sada", "4 600"], ["Demontáž starého kotle", "3 hod", "2 100"], ["Montáž a zapojení", "10 hod", "8 000"], ["Zkušební provoz", "3 hod", "2 100"]],
      total: "44 800 Kč" },
    alt: { kind: "quote", theme: "#8a5a2b", title: "Nabídka kuchyně", altLabel: "Truhlářství", customer: "Svobodová Marie, Zlín",
      items: [["Korpusy, dub 18 mm", "12 ks", "36 000"], ["Pracovní deska", "3,2 m", "14 400"], ["Dvířka lakovaná", "18 ks", "21 600"], ["Zaměření a montáž", "2 dny", "12 000"]],
      total: "84 000 Kč" }
  },
  servis: {
    main: { kind: "schedule", theme: "#d97706", title: "Plánované kontroly",
      counters: [["6", "do 30 dnů"], ["2", "po termínu"], ["23", "zásahů v měsíci"]],
      rows: [["14", "12.", "Svobodová Marie", "Tepelné čerpadlo", "Blíží se"], ["9", "12.", "BD Slunce", "Výtah (revize)", "Blíží se"], ["2", "10.", "Pension U Lípy", "Klimatizace", "Po termínu"], ["21", "2.", "Stavby Dvořák", "Rozvaděč", "V pořádku"]] },
    alt: { kind: "schedule", theme: "#7c3aed", title: "Kontroly kotlů", altLabel: "Topenářská firma",
      counters: [["4", "tento měsíc"], ["1", "po termínu"], ["58", "zařízení"]],
      rows: [["3", "12.", "Novák Jan", "Plynový kotel", "Blíží se"], ["10", "11.", "Hotel Panorama", "Kotelna 80 kW", "Po termínu"], ["18", "1.", "Kovář Tomáš", "Krbová vložka", "V pořádku"]] }
  },
  material: {
    main: { kind: "stock", theme: "#0e7490", title: "Sklad materiálu",
      chips: ["Vše", "Pod minimem", "Kabely", "Spojovací"],
      rows: [["Vruty 4x40", "bal", 46, 20], ["Kabel CYKY 3x1,5", "m", 120, 150], ["Trubka PPR 20", "m", 64, 40], ["Silikon sanitární", "ks", 3, 10], ["Svorky WAGO", "ks", 210, 100]] },
    alt: { kind: "stock", theme: "#8a5a2b", title: "Sklad dřeva", altLabel: "Truhlářská dílna",
      chips: ["Vše", "Pod minimem", "Desky", "Okenice"],
      rows: [["Dub 27 mm", "m²", 18, 10], ["Buk 20 mm", "m²", 4, 8], ["Překližka 18 mm", "ks", 22, 12], ["Lak matný 5 l", "ks", 2, 3]] }
  }
};

/* Typický Excel řemeslníka: má ODRAZOVAT. Předpona buňky:
   ~ znovu opsaný údaj (žlutě)   ! červená poznámka   # chyba (#REF!, ######)
   + zeleně   * oranžově   - přeškrtnuto */
window.EXCEL = {
  file: "Moje firma 2026 (nové) - kopie (2) FINAL.xlsx",
  warn: "JEN PRO ČTENÍ: Soubor má otevřený uživatel Jana. Vaše změny se neuloží.",
  status: "Připraveno   |   Počet: 37   |   2 chyby ve vzorcích",
  sheets: [
    { name: "Zákazníci", cols: ["Jméno", "Adresa", "Telefon", "E-mail", "Poznámka"], rows: [
      ["Novák Jan", "Květná 12, Brno", "777 000 111", "jan.novak@priklad.cz", "volat po 16h"],
      ["Svobodova M.", "Lipová 5 Zlín", "731000333", "", "!zapomenuto zavolat!"],
      ["Stavby Dvořák s.r.o.", "Hlavní 8, Olomouc", "602 000 222", "info@dvorak.example", "nový tel.?? zjistit"],
      ["BD Slunce", "Sluneční 3, Brno", "-724 000 444", "", "!předseda změnil číslo!"],
      ["Novák Jan", "Květná 12", "777000111", "", "DUPLICITA?"],
      ["Procházka P.", "Polní 20, Prostějov", "603 000 555", "", "kotel Vaillant"]
    ] },
    { name: "Zakázky", cols: ["Zakázka", "Zákazník", "Telefon", "Termín", "Stav", "Cena", "Poznámka"], rows: [
      ["Kuchyň na míru dub masiv", "~Novák Jan", "~777 000 111", "20.11.", "*probíhá", "-79 000", "!cena se změnila, nahlásit!"],
      ["Výměna kotle", "~Svobodová Marie", "~731 000 333", "18/11", "*probíhá", "#######", "!zákazník neví o termínu!"],
      ["Rozvaděč 3f", "~Stavby Dvořák", "~602 000 222", "25. 11.", "čeká", "31500", ""],
      ["Koupelna", "~BD Slunce", "~724 000 444", "!2. 12.?", "ceka", "#REF!", "!objednat dlaždice!"],
      ["Servis klimatizace", "~Procházka Petr", "~603 000 555", "5.11", "+hotovo", "3 200", "!zapomenuto vystavit fakturu!"],
      ["Kuchyň na míru dub masiv", "~Novák Jan", "~777 000 111", "20.11.", "probíhá", "79 000", "(asi stejné jako nahoře?)"]
    ] },
    { name: "Zakázky (2)", cols: ["Zakázka", "Zákazník", "Telefon", "Cena"], rows: [
      ["Kuchyň", "~Novák", "~777 000 112", "75 000"], ["Kotel", "~Svobodová", "~731 000 333", "40 000"], ["!kterej list je aktuální???", "", "", ""]
    ] },
    { name: "Nabídky", cols: ["Číslo", "Zákazník", "Adresa", "Položka", "Cena", "Odesláno"], rows: [
      ["2026-014", "~Novák Jan", "~Květná 12, Brno", "Kotel 24 kW + montáž", "44 800", "+ano"],
      ["2026-015", "~Svobodová Marie", "~Lipová 5, Zlín", "Servis čerpadla", "2 900", "!NEODESLÁNO!"],
      ["2026-015", "~BD Slunce", "~Sluneční 3, Brno", "Koupelna kompletní", "-125 000", "!dvakrát stejné číslo!"]
    ] },
    { name: "Faktury", cols: ["Číslo", "Zákazník", "Adresa", "Částka", "Splatnost", "Zaplaceno"], rows: [
      ["260031", "~Procházka Petr", "~Polní 20, Prostějov", "3 200", "19. 11.", "!NE, upomenout!"],
      ["260032", "~Novák Jan", "~Květná 12, Brno", "#DIV/0!", "30. 11.", "?"]
    ] },
    { name: "Sklad", cols: ["Materiál", "MJ", "Stav", "Min"], rows: [
      ["Vruty 4x40", "bal", "46", "20"], ["Kabel CYKY 3x1,5", "m", "!120?", "150"], ["Trubka PPR 20", "m", "64", ""], ["Silikon", "ks", "3", "10"]
    ] },
    { name: "List1", cols: ["", "", ""], rows: [["???", "", ""], ["", "", ""]] },
    { name: "NEMAZAT!!", cols: ["Hesla a čísla účtů", "", ""], rows: [["!(tohle by tu vůbec nemělo být)", "", ""]] }
  ]
};

/* Obory: bohaté okno programu + co za vás program udělá (příklad) */
window.TRADES = [
  { name: "Truhlář", icon: "pila",
    mock: { kind: "builder", title: "Nabídky kuchyní", customer: "Svobodová Marie",
      catalog: [["Korpus dub 18 mm", "3 000 Kč/ks"], ["Pracovní deska", "4 500 Kč/m"], ["Dvířka lakovaná", "1 200 Kč/ks"], ["Montáž", "6 000 Kč/den"]], hot: 1,
      lines: [["Korpus dub 18 mm", "12", "36 000"], ["Pracovní deska", "3", "13 500"], ["Montáž", "2", "12 000"]], total: "58 425 Kč" },
    pain: "Nabídku na kuchyň zase počítám v neděli večer.",
    flow: ["Zaměření zapíšete do karty zákazníka", "Nabídka z vašeho ceníku desek a kování", "Po schválení se sama založí zakázka", "Zálohová faktura jedním kliknutím"] },
  { name: "Topenář", icon: "radiator",
    mock: { kind: "kart2", title: "Zákazníci a kotle",
      list: [["Pension U Lípy", "kontrola po termínu", "red"], ["Novák Jan", "kontrola za 14 dní", "amber"], ["Hotel Panorama", "v pořádku", "green"], ["Kovář Tomáš", "nová poptávka", "blue"]],
      detail: { name: "Pension U Lípy", tel: "603 000 777", mail: "recepce@priklad.cz",
        history: [["amber", "dnes", "Kontrola kotle po termínu!"], ["green", "2. 4.", "Servis, vyměněn filtr"], ["blue", "20. 3.", "Objednávka telefonem"]] } },
    pain: "Kontrola kotle v penzionu propadla a nikdo si nevšiml.",
    flow: ["Zákazník i jeho kotel na jednom místě", "Program hlídá termíny kontrol za vás", "Servisní list se vyplní sám", "Faktura s QR kódem jedním kliknutím"] },
  { name: "Elektrikář", icon: "blesk",
    mock: { kind: "builder", title: "Nabídky", customer: "Stavby Dvořák",
      catalog: [["Rozvaděč 3f 24M", "12 400 Kč"], ["Jistič B16", "180 Kč/ks"], ["Kabel CYKY 3x2,5", "52 Kč/m"], ["Revize", "2 500 Kč"]], hot: 2,
      lines: [["Rozvaděč 3f 24M", "1", "12 400"], ["Jistič B16", "18", "3 240"], ["Kabel CYKY 3x2,5", "60", "3 120"]], total: "17 822 Kč" },
    pain: "Nabídka neodeslaná, zákazník čeká už týden.",
    flow: ["Ceník jističů a kabelů máte v programu", "Nabídka rozvaděče za pár kliknutí", "Revize a termíny u každého zákazníka", "Faktura bez přepisování"] },
  { name: "Stavař", icon: "helma",
    mock: { kind: "dash", title: "Moje stavby",
      kpis: [["Rozestavěno", "4 stavby", "green"], ["Čeká na materiál", "2", "amber"], ["Po termínu", "1", "red"]],
      bars: [["RD Hrubý", 80], ["Garáž", 45], ["Střecha", 95], ["Byt", 30], ["Koupelna", 60], ["Půdní", 20]], barsLabel: "Hotovo na stavbách (%)",
      side: ["3", "předání tento týden"],
      rows: [["Střecha RD", "Malá", "20. 11.", "po termínu", "red"], ["Přístavba garáže", "Kovář", "15. 12.", "čeká", "amber"], ["Rekonstrukce bytu", "BD Slunce", "tento týden", "předání", "green"]] },
    pain: "Termín předání se posunul a nikdo to nevěděl.",
    flow: ["Všechny stavby na jednom přehledu", "Termíny předání pod kontrolou", "Materiál na stavbu ze skladu", "Faktury a zálohy po etapách"] },
  { name: "Údržbář", icon: "klic",
    mock: { kind: "kart2", title: "Drobné zakázky",
      list: [["Paní Horáková", "zavolat zpět", "red"], ["Pan Černý", "zítra 9:00", "amber"], ["Paní Malá", "hotovo", "green"], ["SVJ Lipová", "nová", "blue"]],
      detail: { name: "Paní Horáková", tel: "608 000 123", mail: "horakova@priklad.cz",
        history: [["amber", "dnes", "Chce zavolat kvůli baterii"], ["green", "12. 11.", "Výměna baterie v koupelně"], ["blue", "3. 10.", "Posazení poličky"]] } },
    pain: "Paní Horáková chtěla zavolat zpátky. Kdy to bylo?",
    flow: ["Každá drobná práce v kartě zákazníka", "Připomínka, komu zavolat zpět", "Rychlé vyúčtování hodin a materiálu", "Přehled, co jste za měsíc udělali"] },
  { name: "Servis", icon: "servis",
    mock: { kind: "dash", title: "Servis a kontroly",
      kpis: [["Zásahů v měsíci", "23", "green"], ["Kontroly do 30 dní", "6", "amber"], ["Po termínu", "2", "red"]],
      bars: [["čer", 14], ["čvc", 19], ["srp", 11], ["zář", 22], ["říj", 18], ["lis", 23]], barsLabel: "Zásahy po měsících",
      side: ["6", "kontrol do 30 dní"],
      rows: [["Klimatizace", "Pension U Lípy", "2. 10.", "po termínu", "red"], ["Tepelné čerpadlo", "Svobodová", "14. 12.", "blíží se", "amber"], ["Rozvaděč", "Stavby Dvořák", "21. 2.", "v pořádku", "green"]] },
    pain: "Po roce nevím, co jsme u zákazníka vlastně dělali.",
    flow: ["Historie oprav u každého zařízení", "Plánované kontroly se hlídají samy", "Servisní protokol do PDF", "Faktura z protokolu jedním tlačítkem"] }
];
