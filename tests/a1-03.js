registerTest({
  "id": "a1-03", "level": "A1", "format": "A1",
  "title": "Wohnen und Nachbarn",
  "summary": "Flat hunting, moving in, repairs, house rules, furniture and helping the neighbours",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Hallo Rafael,\n\nendlich haben wir eine neue Wohnung! Sie hat vier Zimmer und einen Balkon. Einen Garten haben wir leider nicht, aber der Park ist gleich gegenüber. Die Wohnung ist im dritten Stock und es gibt keinen Aufzug. Am 1. Oktober ziehen wir um. Kannst du uns an dem Tag helfen? Mein Bruder kommt auch. Nach der Arbeit essen wir alle zusammen Pizza.\n\nLiebe Grüße\nYasmin" } ],
        "items": [
          { "type": "rf", "q": "Die neue Wohnung hat einen Garten.", "answer": false, "why": "She writes „Einen Garten haben wir leider nicht“; there is only a balcony." },
          { "type": "rf", "q": "Yasmin braucht am 1. Oktober Hilfe.", "answer": true, "why": "They move that day and she asks „Kannst du uns an dem Tag helfen?“." }
        ] },
      { "texts": [ { "body": "Liebe Frau Hoffmann,\n\nvom 5. bis 12. Juli sind wir im Urlaub. Können Sie bitte wieder unsere Blumen gießen? Zweimal in der Woche ist genug. Die Katze nehmen wir dieses Mal mit. Den Schlüssel bringe ich Ihnen morgen Abend. Bitte nehmen Sie auch die Post aus dem Briefkasten und legen Sie sie auf den Küchentisch. Vielen Dank für Ihre Hilfe!\n\nIhr Nachbar\nDaniel Krüger" } ],
        "items": [
          { "type": "rf", "q": "Frau Hoffmann soll die Blumen jeden Tag gießen.", "answer": false, "why": "It is not every day: „Zweimal in der Woche ist genug“." },
          { "type": "rf", "q": "Die Katze bleibt zu Hause.", "answer": false, "why": "The cat travels with them: „Die Katze nehmen wir dieses Mal mit“." },
          { "type": "rf", "q": "Herr Krüger gibt Frau Hoffmann morgen den Schlüssel.", "answer": true, "why": "He writes „Den Schlüssel bringe ich Ihnen morgen Abend“." }
        ] }
    ] },
    { "blocks": [
      { "texts": [
          { "title": "Wohnung Bergstraße", "body": "3 Zimmer, Küche, Bad, 75 Quadratmeter, 890 Euro. Fünfter Stock ohne Aufzug. Schöner Blick über die Stadt. Frei ab März." },
          { "title": "Wohnung Uferweg", "body": "3 Zimmer, Küche, Bad, 70 Quadratmeter, 910 Euro. Erdgeschoss mit kleinem Garten. Haltestelle vor dem Haus. Frei ab April." } ],
        "items": [ { "type": "mc", "q": "Ihre Mutter ist alt und kann keine Treppen steigen. Sie sucht eine Wohnung.", "options": ["Wohnung Bergstraße", "Wohnung Uferweg"], "answer": 1, "why": "Uferweg is on the „Erdgeschoss“; Bergstraße is „Fünfter Stock ohne Aufzug“." } ] },
      { "texts": [
          { "title": "Möbel aus zweiter Hand", "body": "Tische, Schränke, Betten und Sofas, alt, aber gut. Preise von 10 bis 90 Euro. Wir bringen die Möbel auch zu Ihnen." },
          { "title": "Wohnwelt Kramer", "body": "Neue Möbel für das ganze Haus. Diese Woche im Angebot: Sofas ab 499 Euro, Betten ab 350 Euro. Großer Parkplatz." } ],
        "items": [ { "type": "mc", "q": "Sie haben nur 80 Euro und brauchen ein Bett.", "options": ["Möbel aus zweiter Hand", "Wohnwelt Kramer"], "answer": 0, "why": "Second-hand beds cost „von 10 bis 90 Euro“; at Kramer beds start at 350 Euro." } ] },
      { "texts": [
          { "title": "Malerbetrieb Roth", "body": "Neue Farbe für Ihre Wohnung! Wir streichen Wände und Türen schnell und sauber. Rufen Sie uns an: Montag bis Freitag." },
          { "title": "Firma Quelle & Sohn", "body": "Dusche, Toilette oder Heizung kaputt? Wir reparieren alles in Bad und Küche. Auch am Wochenende und in der Nacht." } ],
        "items": [ { "type": "mc", "q": "Es ist Sonntag. In Ihrem Bad kommt kein Wasser aus der Dusche.", "options": ["Malerbetrieb Roth", "Firma Quelle & Sohn"], "answer": 1, "why": "Quelle & Sohn repairs a broken „Dusche“ „auch am Wochenende“; Roth only paints." } ] },
      { "texts": [
          { "title": "Umzüge Flott", "body": "Zwei Männer und ein großes Auto: Wir tragen und fahren Ihre Möbel. Eine Stunde kostet 70 Euro. Auch am Samstag." },
          { "title": "Autovermietung Stern", "body": "Große Autos für Ihren Umzug: 60 Euro am Tag. Sie fahren selbst. Bitte bringen Sie Ihren Führerschein mit." } ],
        "items": [ { "type": "mc", "q": "Sie ziehen um. Sie haben keinen Führerschein und brauchen Hilfe.", "options": ["Umzüge Flott", "Autovermietung Stern"], "answer": 0, "why": "Flott carries and drives your furniture; at Stern „Sie fahren selbst“ and need a licence." } ] },
      { "texts": [
          { "title": "Nachbarn helfen Nachbarn", "body": "Wir gehen für alte und kranke Menschen einkaufen oder zur Apotheke. Kostenlos! Rufen Sie einfach an." },
          { "title": "Familienservice Klein", "body": "Sie arbeiten viel? Wir putzen Ihre Wohnung und passen auf Ihre Kinder auf. Eine Stunde kostet 18 Euro." } ],
        "items": [ { "type": "mc", "q": "Sie gehen am Samstag ins Theater. Ihr Kind kann nicht allein bleiben.", "options": ["Nachbarn helfen Nachbarn", "Familienservice Klein"], "answer": 1, "why": "Klein offers „passen auf Ihre Kinder auf“; the neighbours only do shopping for others." } ] }
    ] },
    { "blocks": [
      { "texts": [ { "title": "Im Treppenhaus", "body": "Ruhe, bitte! Von 13 bis 15 Uhr und ab 22 Uhr keine laute Musik. Am Sonntag bitte den ganzen Tag leise sein." } ],
        "items": [ { "type": "rf", "q": "Am Sonntagvormittag darf man laut Musik hören.", "answer": false, "why": "On Sunday you must be quiet „den ganzen Tag“." } ] },
      { "texts": [ { "title": "Am Aufzug", "body": "Der Aufzug ist kaputt. Der Techniker kommt morgen um 9 Uhr. Bitte nehmen Sie heute die Treppe. Ihre Hausverwaltung" } ],
        "items": [ { "type": "rf", "q": "Heute kann man nicht mit dem Aufzug fahren.", "answer": true, "why": "The lift is „kaputt“ and you must take „heute die Treppe“." } ] },
      { "texts": [ { "title": "An der Haustür", "body": "Ein Paket für Familie Schulz ist bei mir. Ich bin heute ab 17 Uhr zu Hause. Erster Stock links. Gruß, M. Peric" } ],
        "items": [ { "type": "rf", "q": "Familie Schulz kann das Paket heute Abend abholen.", "answer": true, "why": "The neighbour is at home „heute ab 17 Uhr“." } ] },
      { "texts": [ { "title": "Bei den Mülltonnen", "body": "Blaue Tonne: nur Papier. Gelbe Tonne: Plastik. Glas gehört nicht hierher! Bringen Sie es bitte zum Container am Parkplatz." } ],
        "items": [ { "type": "rf", "q": "Für Glas gibt es hier eine Tonne.", "answer": false, "why": "There are only paper and plastic bins: „Glas gehört nicht hierher“." } ] },
      { "texts": [ { "title": "Im Hof", "body": "Am 20. Mai grillen wir im Hof! Alle Nachbarn sind herzlich eingeladen. Würstchen und Getränke sind da. Bitte bringt einen Stuhl mit!" } ],
        "items": [ { "type": "rf", "q": "Die Nachbarn sollen etwas zum Sitzen mitbringen.", "answer": true, "why": "The note asks „Bitte bringt einen Stuhl mit“." } ] }
    ] }
  ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Vor dem Haus", "lines": [
          { "s": "Bote", "v": "m1", "t": "Guten Tag, ich habe ein Paket für Familie Winter. Wohnen Sie hier?" },
          { "s": "Nachbarin", "v": "f1", "t": "Ja, ich wohne im ersten Stock. Familie Winter wohnt ganz oben, im vierten." },
          { "s": "Bote", "v": "m1", "t": "Hier steht aber: zweiter Stock." },
          { "s": "Nachbarin", "v": "f1", "t": "Das ist falsch. Da wohnt jetzt Herr Lang." },
          { "s": "Bote", "v": "m1", "t": "Ah, danke für die Hilfe!" } ] },
        "items": [ { "type": "mc", "q": "In welchem Stock wohnt Familie Winter?", "options": ["Im ersten Stock", "Im zweiten Stock", "Im vierten Stock"], "answer": 2, "why": "The neighbour says they live „ganz oben, im vierten“." } ] },
      { "audio": { "scene": "Zwei Freunde sprechen", "lines": [
          { "s": "Farid", "v": "m2", "t": "Na, Lena, wie ist eure neue Wohnung? Hat sie auch nur zwei Zimmer?" },
          { "s": "Lena", "v": "f2", "t": "Nein, zum Glück nicht! Die alte Wohnung hatte zwei Zimmer. Jetzt haben wir drei." },
          { "s": "Farid", "v": "m2", "t": "Schön! Und bekommt jedes Kind ein Zimmer?" },
          { "s": "Lena", "v": "f2", "t": "Leider nein. Dafür brauchen wir vier Zimmer und das ist zu teuer." } ] },
        "items": [ { "type": "mc", "q": "Wie viele Zimmer hat Lenas neue Wohnung?", "options": ["Zwei", "Drei", "Vier"], "answer": 1, "why": "The old flat had two rooms: „Jetzt haben wir drei“." } ] },
      { "audio": { "scene": "Am Telefon mit einem Vermieter", "lines": [
          { "s": "Frau Ortega", "v": "f1", "t": "Guten Tag, ich habe Ihre Anzeige gelesen. Was kostet die Wohnung im Monat?" },
          { "s": "Herr Maurer", "v": "m1", "t": "Die Miete ist 600 Euro. Dazu kommen 150 Euro für Heizung und Wasser." },
          { "s": "Frau Ortega", "v": "f1", "t": "Also zusammen 750 Euro. Und der Parkplatz?" },
          { "s": "Herr Maurer", "v": "m1", "t": "Der kostet noch einmal 50 Euro." },
          { "s": "Frau Ortega", "v": "f1", "t": "Den brauche ich nicht, ich habe kein Auto. Kann ich die Wohnung heute sehen?" } ] },
        "items": [ { "type": "mc", "q": "Wie viel muss Frau Ortega im Monat zusammen bezahlen?", "options": ["600 Euro", "750 Euro", "800 Euro"], "answer": 1, "why": "Rent plus heating and water is „zusammen 750 Euro“; she does not need the parking space." } ] },
      { "audio": { "scene": "Im Treppenhaus", "lines": [
          { "s": "Frau Jung", "v": "f2", "t": "Herr Petrow, gut, dass ich Sie sehe! Können Sie heute noch in meine Wohnung kommen?" },
          { "s": "Hausmeister", "v": "m2", "t": "Ist die Heizung schon wieder kaputt?" },
          { "s": "Frau Jung", "v": "f2", "t": "Nein, die ist seit Montag wieder warm. Aber das Fenster in der Küche geht nicht mehr zu." },
          { "s": "Hausmeister", "v": "m2", "t": "Gut, ich repariere erst die Lampe im Keller. Dann komme ich zu Ihnen." } ] },
        "items": [ { "type": "mc", "q": "Was ist bei Frau Jung kaputt?", "options": ["Die Heizung", "Das Fenster", "Die Lampe"], "answer": 1, "why": "In her kitchen „das Fenster … geht nicht mehr zu“; the heating works and the lamp is in the cellar." } ] },
      { "audio": { "scene": "An der Wohnungstür", "lines": [
          { "s": "Nachbarin", "v": "f1", "t": "Hallo, ich bin Eva Lindner von nebenan. Entschuldigung, haben Sie vielleicht einen Hammer?" },
          { "s": "Nachbar", "v": "m1", "t": "Ja, sicher. Möchten Sie ein Bild aufhängen? Brauchen Sie auch eine Leiter?" },
          { "s": "Nachbarin", "v": "f1", "t": "Nein danke, die habe ich selbst. Das ist sehr nett. In einer Stunde bringe ich ihn zurück." },
          { "s": "Nachbar", "v": "m1", "t": "Kein Problem. Ich bin den ganzen Tag zu Hause." } ] },
        "items": [ { "type": "mc", "q": "Was braucht die Nachbarin?", "options": ["Einen Hammer", "Eine Leiter", "Ein Bild"], "answer": 0, "why": "She asks „haben Sie vielleicht einen Hammer?“; she has a ladder herself." } ] },
      { "audio": { "scene": "Am Telefon", "lines": [
          { "s": "Kundin", "v": "f2", "t": "Guten Tag, ich habe bei Ihnen einen Schrank gekauft. Wann bringen Sie ihn?" },
          { "s": "Mitarbeiter", "v": "m2", "t": "Am Dienstag zwischen 8 und 12 Uhr. Passt das?" },
          { "s": "Kundin", "v": "f2", "t": "Nein, am Dienstag und am Mittwoch arbeite ich vormittags." },
          { "s": "Mitarbeiter", "v": "m2", "t": "Und am Donnerstag? Da können wir auch am Vormittag kommen." },
          { "s": "Kundin", "v": "f2", "t": "Donnerstag ist gut, da habe ich frei." } ] },
        "items": [ { "type": "mc", "q": "Wann kommt der Schrank?", "options": ["Am Dienstag", "Am Mittwoch", "Am Donnerstag"], "answer": 2, "why": "She works on Tuesday and Wednesday and agrees: „Donnerstag ist gut“." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Im Möbelhaus", "lines": [
          { "s": "Ansage", "v": "f1", "t": "Liebe Kundinnen und Kunden, suchen Sie Möbel für Ihr Kind? Heute sind alle Kinderbetten 20 Prozent billiger. Sie finden sie im Erdgeschoss neben den Lampen. Und im dritten Stock ist unser Café für Sie geöffnet." } ] },
        "items": [ { "type": "rf", "q": "Die Kinderbetten sind im dritten Stock.", "answer": false, "why": "The beds are „im Erdgeschoss neben den Lampen“; the café is on the third floor." } ] },
      { "audio": { "scene": "Im Baumarkt", "lines": [
          { "s": "Ansage", "v": "m1", "t": "Achtung, eine Durchsage! Das Auto mit der Nummer K L 4 8 2 steht vor unserem Ausgang. Unsere Kunden können nicht vorbeifahren. Bitte kommen Sie sofort zu Ihrem Auto und parken Sie auf dem Parkplatz." } ] },
        "items": [ { "type": "rf", "q": "Das Auto steht am falschen Platz.", "answer": true, "why": "The car is „vor unserem Ausgang“ and must move to the car park." } ] },
      { "audio": { "scene": "Im Radio", "lines": [
          { "s": "Sprecherin", "v": "f2", "t": "Und noch eine Information für die Nordstadt: Am Samstag feiern die Nachbarn in der Lindenstraße ihr Straßenfest. Autos dürfen von 10 bis 22 Uhr nicht durch die Straße fahren. Es gibt Musik, Spiele und Essen aus vielen Ländern." } ] },
        "items": [ { "type": "rf", "q": "Am Samstagnachmittag kann man mit dem Auto durch die Lindenstraße fahren.", "answer": false, "why": "Cars may not drive there „von 10 bis 22 Uhr“ on Saturday." } ] },
      { "audio": { "scene": "Im Schwimmbad", "lines": [
          { "s": "Ansage", "v": "m2", "t": "Liebe Gäste, unser Bad schließt in 30 Minuten. Bitte gehen Sie jetzt aus dem Wasser und duschen Sie. An der Kasse liegt ein Schlüssel mit einem roten Band. Ist das Ihrer? Dann holen Sie ihn bitte ab." } ] },
        "items": [ { "type": "rf", "q": "Jemand hat einen Schlüssel verloren.", "answer": true, "why": "A key was found: „An der Kasse liegt ein Schlüssel … Ist das Ihrer?“." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Am Telefon: Nachricht von der Hausverwaltung", "lines": [
          { "s": "Frau Seidel", "v": "f1", "t": "Guten Tag, Herr Demir, hier Seidel von der Hausverwaltung. Am Montag kommt der Techniker in Ihre Wohnung und kontrolliert die Heizung. Es dauert nur eine halbe Stunde. Er kommt um 14 Uhr. Bitte bleiben Sie zu Hause. Bezahlen müssen Sie nichts." } ] },
        "items": [ { "type": "mc", "q": "Was soll Herr Demir machen?", "options": ["Am Montag zu Hause sein", "Die Heizung kontrollieren", "Den Techniker bezahlen"], "answer": 0, "why": "She asks „Bitte bleiben Sie zu Hause“; the technician does the check and it is free." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einer Nachbarin", "lines": [
          { "s": "Frau Lindner", "v": "f1", "t": "Hallo Herr Wagner, hier ist Eva Lindner von nebenan. Ihre Katze sitzt bei mir im Wohnzimmer! Ihr geht es gut. Ich muss aber um 16 Uhr zum Arzt. Können Sie sie bitte vorher abholen? Klingeln Sie einfach. Danke!" } ] },
        "items": [ { "type": "mc", "q": "Warum ruft Frau Lindner an?", "options": ["Frau Lindner sucht ihre Katze.", "Herr Wagner soll seine Katze holen.", "Die Katze muss zum Arzt."], "answer": 1, "why": "His cat is in her flat: „Können Sie sie bitte vorher abholen?“." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einem Freund", "lines": [
          { "s": "Farid", "v": "m2", "t": "Hallo Lena, hier ist Farid. Danke für die Einladung in eure neue Wohnung! Ich komme gern. Ihr wohnt in der Schillerstraße, das weiß ich. Aber ist es Nummer 15 oder 50? Ich nehme den Bus um sechs. Schreib mir bitte kurz. Bis dann!" } ] },
        "items": [ { "type": "mc", "q": "Was weiß Farid nicht?", "options": ["Den Namen der Straße", "Die Uhrzeit für den Bus", "Die Hausnummer"], "answer": 2, "why": "He asks „ist es Nummer 15 oder 50?“; street and bus time he knows." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einem Vermieter", "lines": [
          { "s": "Herr Maurer", "v": "m1", "t": "Guten Tag, Frau Ortega, Maurer hier. Sie haben gestern meine Wohnung angesehen. Sie können sie gern haben! Der Vertrag ist fertig. Die Wohnung ist ab dem 15. Mai frei, nicht schon ab dem 1. Mai. Rufen Sie mich bitte bis zum 10. April an." } ] },
        "items": [ { "type": "mc", "q": "Ab wann kann Frau Ortega in der Wohnung wohnen?", "options": ["Ab dem 10. April", "Ab dem 15. Mai", "Ab dem 1. Mai"], "answer": 1, "why": "The flat is free „ab dem 15. Mai frei, nicht schon ab dem 1. Mai“." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht vom Bruder", "lines": [
          { "s": "Milan", "v": "m1", "t": "Hi Vera, hier ist Milan. Ich bin gerade im Möbelhaus. Den Teppich für dein Zimmer haben sie nicht mehr. Aber es gibt schöne Regale für deine Bücher. Ein Regal kostet 40 Euro. Soll ich eins kaufen? Ruf mich schnell an!" } ] },
        "items": [ { "type": "mc", "q": "Was möchte Milan vielleicht kaufen?", "options": ["Bücher", "Einen Teppich", "Ein Regal"], "answer": 2, "why": "He asks about a shelf: „Ein Regal kostet 40 Euro. Soll ich eins kaufen?“." } ] }
    ] }
  ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihr Bekannter Arif Rahman sucht eine Wohnung. Helfen Sie ihm und schreiben Sie die fünf fehlenden Informationen in das Formular der Wohnungsfirma.",
      "story": "Arif Rahman kommt aus Bangladesch und arbeitet seit zwei Jahren als Busfahrer in Augsburg. Er ist verheiratet und hat eine Tochter. Die Familie wohnt noch in einem Zimmer. Arif sucht für sich, seine Frau und seine Tochter eine Wohnung mit drei Zimmern. Er kann im Monat 850 Euro bezahlen. Die Familie möchte ab dem 1. September dort wohnen. Tiere haben sie nicht.",
      "fields": [
        { "label": "Familienname", "value": "Rahman" },
        { "label": "Vorname", "value": "Arif" },
        { "label": "Beruf", "answer": ["Busfahrer"] },
        { "label": "Familienstand (ledig / verheiratet)", "answer": ["verheiratet"] },
        { "label": "Wie viele Personen?", "answer": ["3", "drei", "3 Personen", "drei Personen"] },
        { "label": "Wie viele Zimmer?", "value": "3" },
        { "label": "Miete bis", "answer": ["850 Euro", "850", "850 €", "850,- Euro", "850 EUR"] },
        { "label": "Einzug ab", "answer": ["1. September", "1.9.", "01.09.", "1. 9.", "01. September", "dem 1. September", "ab 1. September", "1.9", "01.09"] },
        { "label": "Haustiere (ja / nein)", "value": "nein" }
      ] },
    { "prompt": "Sie fahren nächste Woche weg. Ihre Nachbarin, Frau Bauer, soll Ihnen helfen. Schreiben Sie Frau Bauer eine Nachricht.",
      "points": ["Wohin fahren Sie und wie lange?", "Was soll Frau Bauer machen?", "Wann bringen Sie den Schlüssel?"],
      "model": "Liebe Frau Bauer,\n\nich fahre nächste Woche für fünf Tage zu meiner Schwester nach Wien. Können Sie bitte meine Blumen gießen? Ich bringe Ihnen den Schlüssel am Sonntag um 18 Uhr.\n\nViele Grüße\nIvana Marić" }
  ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Danach: Buchstabieren Sie bitte Ihre Straße. Sagen Sie bitte Ihre Hausnummer.",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Ich heiße …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich wohne seit … in …", "Zu Hause spreche ich …", "Ich bin … von Beruf.", "Ich … gern."],
      "model": "Guten Morgen! Ich heiße Ivana Marić. Ich bin 38 Jahre alt. Ich komme aus Kroatien. Ich wohne seit einem Jahr in Trier. Zu Hause spreche ich Kroatisch. Ich spreche auch Italienisch und etwas Deutsch. Ich bin Friseurin von Beruf. Ich lese gern und fahre gern Rad.\nMeine Straße ist die Feldstraße: F – E – L – D, Straße.\nMeine Hausnummer ist 23." },
    { "prompt": "Nehmen Sie eine Karte. Stellen Sie eine Frage mit dem Wort. Ihr Partner oder Ihre Partnerin antwortet. Dann tauschen Sie.",
      "themes": [
        { "title": "Thema: Wohnen", "points": ["Zimmer", "Miete", "Garten", "Nachbarn", "Küche", "Möbel"] },
        { "title": "Thema: Tagesablauf", "points": ["aufstehen", "Arbeit", "Mittagessen", "Abend", "fernsehen", "schlafen"] }
      ],
      "phrases": ["Wie viele … hat deine Wohnung?", "Hast du einen / eine / ein …?", "Wie sind deine …?", "Wann stehst du … auf?", "Um … Uhr …", "Am Abend … ich …"],
      "model": "A: Wie viele Zimmer hat deine Wohnung?\nB: Meine Wohnung hat zwei Zimmer.\nB: Wie sind deine Nachbarn?\nA: Meine Nachbarn sind sehr nett.\nA: Wann stehst du am Morgen auf?\nB: Ich stehe um sechs Uhr auf.\nB: Was machst du am Abend?\nA: Am Abend koche ich und höre Musik." },
    { "prompt": "Nehmen Sie eine Karte. Formulieren Sie eine Bitte. Ihr Partner oder Ihre Partnerin reagiert. Dann tauschen Sie.",
      "cards": ["Schlüssel", "Leiter", "Musik leise machen", "Tür", "Lampe reparieren", "Paket annehmen"],
      "phrases": ["Können Sie mir bitte … geben?", "Kannst du bitte … machen?", "Haben Sie vielleicht …?", "Ja, natürlich.", "Das mache ich gern.", "Heute kann ich leider nicht."],
      "model": "A: Können Sie mir bitte den Schlüssel geben?\nB: Ja, natürlich. Hier ist er.\nB: Haben Sie vielleicht eine Leiter?\nA: Ja, sie steht im Keller. Ich hole sie.\nA: Kannst du bitte die Musik leise machen? Ich möchte schlafen.\nB: Oh, Entschuldigung! Ich mache sie aus.\nB: Kannst du bitte meine Lampe reparieren?\nA: Heute kann ich leider nicht, aber morgen gern." }
  ] }
});
