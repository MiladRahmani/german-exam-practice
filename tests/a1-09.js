registerTest({
  "id": "a1-09", "level": "A1", "format": "A1",
  "title": "Tiere, Handys und Wetter",
  "summary": "Pets and the vet, phone repairs, the hairdresser, the weather, the zoo and a flea market",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Liebe Ivana,\n\nich habe eine Bitte. Ich fahre am Freitag zu meiner Schwester nach Erfurt und komme am Montag zurück. Meine Katze Minka bleibt hier. Kannst du ihr bitte jeden Morgen Futter geben? Das Futter steht in der Küche. Abends kommt mein Nachbar zu ihr. Den Schlüssel bringe ich dir am Donnerstag.\n\nVielen Dank und liebe Grüße\nNele" } ],
        "items": [
          { "type": "rf", "q": "Die Katze fährt mit Nele nach Erfurt.", "answer": false, "why": "Nele goes alone: „Meine Katze Minka bleibt hier“." },
          { "type": "rf", "q": "Ivana soll am Morgen zu der Katze gehen.", "answer": true, "why": "Nele asks her to feed the cat „jeden Morgen“; in the evening the neighbour comes." }
        ] },
      { "texts": [ { "body": "Sehr geehrter Herr Okafor,\n\nIhr Handy ist fertig. Es hat jetzt ein neues Display, und auch die Kamera funktioniert wieder. Sie können das Handy ab morgen abholen. Wir haben von Montag bis Freitag von 10 bis 18 Uhr geöffnet, am Samstag nur bis 14 Uhr. Die Reparatur kostet 85 Euro. Bitte bringen Sie Bargeld mit. Karten nehmen wir leider nicht.\n\nMit freundlichen Grüßen\nTanja Riedel" } ],
        "items": [
          { "type": "rf", "q": "Das Handy von Herrn Okafor ist noch kaputt.", "answer": false, "why": "The repair is done: „Ihr Handy ist fertig“." },
          { "type": "rf", "q": "Herr Okafor kann das Handy am Samstag um 16 Uhr abholen.", "answer": false, "why": "The shop is open „am Samstag nur bis 14 Uhr“." },
          { "type": "rf", "q": "Herr Okafor muss bar bezahlen.", "answer": true, "why": "She writes „Bitte bringen Sie Bargeld mit. Karten nehmen wir leider nicht“." }
        ] }
    ] },
    { "blocks": [
      { "texts": [
          { "title": "Tierarztpraxis Falk", "body": "Wir helfen kranken Hunden, Katzen und Vögeln. Montag bis Freitag 8 bis 18 Uhr, Samstag 9 bis 12 Uhr." },
          { "title": "Tierklinik am Park", "body": "Ist Ihr Tier krank? Unsere Ärzte sind jeden Tag für Sie da, auch am Wochenende und in der Nacht." } ],
        "items": [ { "type": "mc", "q": "Es ist Sonntag. Ihr Hund ist sehr krank.", "options": ["Tierarztpraxis Falk", "Tierklinik am Park"], "answer": 1, "why": "The Tierklinik is open „jeden Tag … auch am Wochenende“; Falk is open only from Monday to Saturday." } ] },
      { "texts": [
          { "title": "Telefonladen Zweite Runde", "body": "Wir kaufen alte Handys, reparieren sie und verkaufen sie wieder. Gute Telefone gibt es bei uns schon ab 40 Euro." },
          { "title": "Handy-Haus Sander", "body": "Die neuen Handys sind da! Alle Telefone kosten zwischen 300 und 900 Euro. Eine Tasche bekommen Sie kostenlos dazu." } ],
        "items": [ { "type": "mc", "q": "Sie brauchen ein Handy. Sie haben aber nur 60 Euro.", "options": ["Telefonladen Zweite Runde", "Handy-Haus Sander"], "answer": 0, "why": "Zweite Runde sells phones „schon ab 40 Euro“; at Sander they cost „zwischen 300 und 900 Euro“." } ] },
      { "texts": [
          { "title": "Friseursalon Marlene", "body": "Haare schneiden für Frauen, Männer und Kinder. Kommen Sie einfach zu uns! Sie brauchen keinen Termin. Montag geschlossen." },
          { "title": "Salon Kamm und Schere", "body": "Haare schneiden ab 28 Euro. Wir arbeiten nur mit Termin. Rufen Sie uns bitte eine Woche vorher an: 0171 39200 44." } ],
        "items": [ { "type": "mc", "q": "Es ist Mittwoch. Ihre Haare sind zu lang. Sie möchten heute noch zum Friseur gehen.", "options": ["Friseursalon Marlene", "Salon Kamm und Schere"], "answer": 0, "why": "At Marlene „Sie brauchen keinen Termin“; the other salon wants a call „eine Woche vorher“." } ] },
      { "texts": [
          { "title": "Wetter Jetzt", "body": "Regen, Sonne oder Wind? Wir zeigen das Wetter für jede Stadt in Deutschland, aber nur für heute und morgen." },
          { "title": "Wetter Sieben", "body": "Hier sehen Sie das Wetter für die nächsten sieben Tage. Wählen Sie Ihre Stadt: Wir haben Informationen für ganz Deutschland." } ],
        "items": [ { "type": "mc", "q": "Heute ist Montag. Sie fahren am Samstag nach Rostock und möchten wissen: Regnet es dort?", "options": ["Wetter Jetzt", "Wetter Sieben"], "answer": 1, "why": "Saturday is five days away: only Wetter Sieben shows „die nächsten sieben Tage“, the other „nur … heute und morgen“." } ] },
      { "texts": [
          { "title": "Flohmarkt am Fluss", "body": "Haben Sie zu Hause alte Bücher, Kleider oder Kameras? Verkaufen Sie sie bei uns! Jeden Sonntag. Ein Tisch kostet 8 Euro." },
          { "title": "Kamera-Lorenz", "body": "Kameras für Anfänger und Profis. Wir verkaufen nur neue Kameras. Alte Kameras nehmen wir leider nicht." } ],
        "items": [ { "type": "mc", "q": "Sie möchten Ihre alte Kamera verkaufen.", "options": ["Flohmarkt am Fluss", "Kamera-Lorenz"], "answer": 0, "why": "At the flea market you can sell old cameras: „Verkaufen Sie sie bei uns!“; Lorenz says „Alte Kameras nehmen wir leider nicht“." } ] }
    ] },
    { "blocks": [
      { "texts": [ { "title": "Im Park", "body": "Keine Hunde auf dem Spielplatz! Auf der großen Wiese am See dürfen Hunde laufen und spielen. Vielen Dank!" } ],
        "items": [ { "type": "rf", "q": "Sie dürfen mit Ihrem Hund auf die Wiese gehen.", "answer": true, "why": "Only the playground is forbidden; „auf der großen Wiese am See dürfen Hunde laufen“." } ] },
      { "texts": [ { "title": "An der Tür vom Friseur", "body": "Wir machen Urlaub! Vom 3. bis zum 16. August ist unser Salon geschlossen. Ab dem 17. August sind wir wieder für Sie da." } ],
        "items": [ { "type": "rf", "q": "Am 17. August ist der Salon noch zu.", "answer": false, "why": "The salon opens again „ab dem 17. August“." } ] },
      { "texts": [ { "title": "Im Theater", "body": "Bitte machen Sie Ihr Handy aus! Fotos und Videos sind hier verboten. Fotos von unseren Schauspielern können Sie an der Kasse kaufen." } ],
        "items": [ { "type": "rf", "q": "Man darf im Theater mit dem Handy fotografieren.", "answer": false, "why": "The sign says „Fotos und Videos sind hier verboten“; you can only buy photos." } ] },
      { "texts": [ { "title": "An der Kasse im Zoo", "body": "Heute regnet es! Deshalb bezahlen Erwachsene ab 14 Uhr nur 8 Euro und nicht 12 Euro. Die Karte für Kinder kostet immer 5 Euro." } ],
        "items": [ { "type": "rf", "q": "Für Erwachsene ist der Zoo heute um 15 Uhr billiger.", "answer": true, "why": "Adults pay „ab 14 Uhr nur 8 Euro und nicht 12 Euro“." } ] },
      { "texts": [ { "title": "Im Elektrogeschäft", "body": "Haben Sie alte Batterien? Bitte werfen Sie sie nicht zu Hause in den Müll! Bringen Sie sie zu uns. Die Box steht neben der Kasse." } ],
        "items": [ { "type": "rf", "q": "Die Box für alte Batterien steht vor dem Geschäft.", "answer": false, "why": "„Die Box steht neben der Kasse“, so it is inside the shop." } ] }
    ] }
  ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Im Tierheim", "lines": [
          { "s": "Frau Seidel", "v": "f1", "t": "Guten Tag! Ich möchte gern ein Tier haben, vielleicht einen Hund." },
          { "s": "Mitarbeiter", "v": "m1", "t": "Haben Sie denn viel Zeit?" },
          { "s": "Frau Seidel", "v": "f1", "t": "Leider nein. Ich arbeite jeden Tag bis 17 Uhr." },
          { "s": "Mitarbeiter", "v": "m1", "t": "Dann ist ein Hund nicht gut für Sie. Wir haben zwei Vögel. Oder hier, diese Katze. Sie ist sehr ruhig." },
          { "s": "Frau Seidel", "v": "f1", "t": "Vögel sind mir zu laut. Aber die Katze ist süß! Die nehme ich." } ] },
        "items": [ { "type": "mc", "q": "Welches Tier nimmt Frau Seidel?", "options": ["Einen Hund", "Eine Katze", "Zwei Vögel"], "answer": 1, "why": "She says „die Katze ist süß! Die nehme ich“; birds are too loud and a dog needs time." } ] },
      { "audio": { "scene": "Im Handygeschäft", "lines": [
          { "s": "Kunde", "v": "m2", "t": "Guten Tag, können Sie mein Handy reparieren?" },
          { "s": "Verkäuferin", "v": "f2", "t": "Was ist denn das Problem? Das Display?" },
          { "s": "Kunde", "v": "m2", "t": "Nein, das Display ist in Ordnung. Aber ich kann keine Fotos mehr machen. Alle Bilder sind schwarz." },
          { "s": "Verkäuferin", "v": "f2", "t": "Und können Sie telefonieren? Hören Sie alles?" },
          { "s": "Kunde", "v": "m2", "t": "Ja, der Ton ist sehr gut." },
          { "s": "Verkäuferin", "v": "f2", "t": "Gut, kommen Sie bitte morgen wieder." } ] },
        "items": [ { "type": "mc", "q": "Was ist am Handy kaputt?", "options": ["Das Display", "Der Ton", "Die Kamera"], "answer": 2, "why": "He cannot take pictures: „ich kann keine Fotos mehr machen“; display and sound are fine." } ] },
      { "audio": { "scene": "Beim Friseur", "lines": [
          { "s": "Friseurin", "v": "f1", "t": "Guten Tag, Herr Demir! Möchten Sie die Haare waschen und schneiden, wie immer?" },
          { "s": "Herr Demir", "v": "m1", "t": "Nein, heute nur schneiden, bitte. Ich war gerade schwimmen, meine Haare sind schon sauber." },
          { "s": "Friseurin", "v": "f1", "t": "Und vielleicht eine neue Farbe? Braun ist sehr schön." },
          { "s": "Herr Demir", "v": "m1", "t": "Nein, danke. Ich finde meine grauen Haare gut. Und bitte nicht zu kurz!" } ] },
        "items": [ { "type": "mc", "q": "Was macht die Friseurin heute?", "options": ["Haare schneiden", "Haare waschen", "Eine neue Haarfarbe"], "answer": 0, "why": "Herr Demir wants „heute nur schneiden“; his hair is clean and he likes it grey." } ] },
      { "audio": { "scene": "Am Telefon", "lines": [
          { "s": "Vater", "v": "m2", "t": "Hallo Lea! Wie ist dein Urlaub in Kiel? Hier in München scheint die Sonne, wir haben 25 Grad." },
          { "s": "Lea", "v": "f2", "t": "Hallo Papa! Du hast es gut. Hier regnet es heute den ganzen Tag." },
          { "s": "Vater", "v": "m2", "t": "Oh, das tut mir leid. Und morgen?" },
          { "s": "Lea", "v": "f2", "t": "Morgen haben wir keinen Regen, aber viel Wind. Dann gehe ich ans Meer." },
          { "s": "Vater", "v": "m2", "t": "Schön! Nimm eine warme Jacke mit." } ] },
        "items": [ { "type": "mc", "q": "Wie ist das Wetter heute in Kiel?", "options": ["Es regnet.", "Es ist sonnig.", "Es ist windig."], "answer": 0, "why": "Lea says „Hier regnet es heute den ganzen Tag“; the sun is in Munich and the wind comes tomorrow." } ] },
      { "audio": { "scene": "Auf dem Flohmarkt", "lines": [
          { "s": "Kundin", "v": "f1", "t": "Entschuldigung, was kostet das Radio?" },
          { "s": "Verkäufer", "v": "m1", "t": "30 Euro. Es ist alt, aber es funktioniert sehr gut." },
          { "s": "Kundin", "v": "f1", "t": "Das ist zu teuer für mich. Ich gebe Ihnen 15 Euro." },
          { "s": "Verkäufer", "v": "m1", "t": "Nein, das geht nicht. Sagen wir 20?" },
          { "s": "Kundin", "v": "f1", "t": "Na gut, das ist in Ordnung. Hier, bitte." },
          { "s": "Verkäufer", "v": "m1", "t": "Danke, und viel Spaß mit dem Radio!" } ] },
        "items": [ { "type": "mc", "q": "Wie viel bezahlt die Frau für das Radio?", "options": ["15 Euro", "20 Euro", "30 Euro"], "answer": 1, "why": "The seller suggests „20“ and she agrees: „Na gut, das ist in Ordnung“." } ] },
      { "audio": { "scene": "Zu Hause", "lines": [
          { "s": "Jan", "v": "m2", "t": "Tina, wo ist die Katze? Liegt sie wieder auf dem Sofa?" },
          { "s": "Tina", "v": "f2", "t": "Nein, hier auf dem Sofa sitze ich! Sieh mal unter das Bett. Da schläft sie oft." },
          { "s": "Jan", "v": "m2", "t": "Da sind nur deine Schuhe. Moment, die Tür vom Schrank ist offen. Ach, da ist sie ja! Sie schläft auf deinen Pullovern." },
          { "s": "Tina", "v": "f2", "t": "Oh nein, meine Pullover!" } ] },
        "items": [ { "type": "mc", "q": "Wo ist die Katze?", "options": ["Auf dem Sofa", "Unter dem Bett", "Im Schrank"], "answer": 2, "why": "Jan sees the open „Schrank“ and says „da ist sie ja!“; only shoes are under the bed." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Durchsage im Zoo", "lines": [
          { "s": "Ansage", "v": "f1", "t": "Liebe Gäste, um 15 Uhr bekommen unsere Affen ihr Essen. Kommen Sie zum Affenhaus und sehen Sie zu! Aber bitte geben Sie den Tieren selbst nichts. Brot und Schokolade machen die Affen krank. Vielen Dank!" } ] },
        "items": [ { "type": "rf", "q": "Die Gäste dürfen den Affen Essen geben.", "answer": false, "why": "Visitors may only watch: „geben Sie den Tieren selbst nichts“." } ] },
      { "audio": { "scene": "Durchsage im Elektrogeschäft", "lines": [
          { "s": "Ansage", "v": "m1", "t": "Liebe Kundinnen und Kunden, brauchen Sie einen Drucker? Heute bezahlen Sie nur 60 Euro und nicht 90 Euro! Unsere Drucker finden Sie im ersten Stock neben den Computern. Dieses Angebot gibt es nur bis heute Abend." } ] },
        "items": [ { "type": "rf", "q": "Die Drucker sind heute billiger.", "answer": true, "why": "Today they cost „nur 60 Euro und nicht 90 Euro“." } ] },
      { "audio": { "scene": "Im Radio", "lines": [
          { "s": "Sprecherin", "v": "f2", "t": "Guten Morgen! Hier ist das Wetter für heute. Am Vormittag scheint die Sonne, und es ist warm. Am Nachmittag brauchen Sie aber einen Schirm: Ab 14 Uhr kommt der Regen. Morgen bleibt es dann trocken." } ] },
        "items": [ { "type": "rf", "q": "Heute Nachmittag scheint die Sonne.", "answer": false, "why": "The sun shines only „am Vormittag“; „ab 14 Uhr kommt der Regen“." } ] },
      { "audio": { "scene": "Durchsage auf dem Flohmarkt", "lines": [
          { "s": "Ansage", "v": "m2", "t": "Liebe Besucher, wir haben hier einen kleinen Hund. Er ist braun und ganz allein. Ist das Ihr Hund? Dann kommen Sie bitte schnell zur Information neben dem Eingang. Er wartet dort auf Sie." } ] },
        "items": [ { "type": "rf", "q": "Der Hund ist jetzt bei der Information.", "answer": true, "why": "The owner should come „zur Information“, and the dog „wartet dort“." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Nachricht von einer Tierarztpraxis", "lines": [
          { "s": "Praxis", "v": "f1", "t": "Guten Tag, Herr Lindner, hier ist die Tierarztpraxis Albrecht. Ihrer Katze geht es wieder gut. Sie kann heute nach Hause. Bitte kommen Sie bis 18 Uhr und nehmen Sie sie mit. Die Medikamente bekommen Sie dann von uns. Einen neuen Termin brauchen Sie nicht." } ] },
        "items": [ { "type": "mc", "q": "Was soll Herr Lindner heute machen?", "options": ["In die Apotheke gehen", "Seine Katze abholen", "Einen Termin machen"], "answer": 1, "why": "The cat can go home: „kommen Sie bis 18 Uhr und nehmen Sie sie mit“; the medicine comes from the practice." } ] },
      { "audio": { "scene": "Nachricht von einem Freund", "lines": [
          { "s": "Emre", "v": "m1", "t": "Hallo Rosa, hier ist Emre. Ich habe ein neues Handy und auch eine neue Nummer. Die alte Nummer mit 2 5 am Ende funktioniert nicht mehr. Schreib bitte auf: 0 1 7 1, 3 9 2 0 0, 5 2. Noch einmal das Ende: 5 2. Ruf mich mal an! Tschüss!" } ] },
        "items": [ { "type": "mc", "q": "Wie ist die neue Nummer von Emre?", "options": ["0171 39200 25", "0171 39200 55", "0171 39200 52"], "answer": 2, "why": "He repeats „das Ende: 5 2“; „2 5“ is the end of the old number." } ] },
      { "audio": { "scene": "Nachricht vom Friseur", "lines": [
          { "s": "Salon", "v": "f2", "t": "Guten Tag, Frau Nowak, hier ist der Friseursalon Rosengarten. Sie haben morgen um 14 Uhr einen Termin bei Sabine. Sabine ist leider krank. Aber unsere Kollegin Yasmin hat Zeit für Sie. Der Termin bleibt morgen um 14 Uhr. Bis dann!" } ] },
        "items": [ { "type": "mc", "q": "Was ist bei dem Termin von Frau Nowak neu?", "options": ["Die Friseurin", "Der Tag", "Die Uhrzeit"], "answer": 0, "why": "Sabine is ill and „unsere Kollegin Yasmin“ takes over; the appointment stays „morgen um 14 Uhr“." } ] },
      { "audio": { "scene": "Nachricht von der Schwester", "lines": [
          { "s": "Karin", "v": "f1", "t": "Hallo Ben, hier ist Karin. Es regnet und regnet! Wir können heute nicht im Park essen. Und das Restaurant am See ist heute leider geschlossen. Kommt doch alle zu mir! Ich habe Platz für sechs Personen, und ich koche eine Suppe. Bis später!" } ] },
        "items": [ { "type": "mc", "q": "Wo essen Karin und Ben heute?", "options": ["Im Park", "Bei Karin zu Hause", "Im Restaurant"], "answer": 1, "why": "Karin says „Kommt doch alle zu mir!“; it is raining in the park and the restaurant is closed." } ] },
      { "audio": { "scene": "Nachricht aus dem Büro", "lines": [
          { "s": "Frau Kröger", "v": "f2", "t": "Guten Morgen, Herr Weiß, hier ist Kröger aus dem Büro. Der Computer in Raum 3 ist kaputt. Können Sie heute bitte Ihren Laptop mitbringen? Der Drucker funktioniert, und Papier haben wir auch genug. Vielen Dank, bis gleich!" } ] },
        "items": [ { "type": "mc", "q": "Was braucht Frau Kröger von Herrn Weiß?", "options": ["Seinen Laptop", "Einen Drucker", "Papier"], "answer": 0, "why": "She asks him „Ihren Laptop mitbringen“; the printer works and there is enough paper." } ] }
    ] }
  ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihr Nachbar Dragan Petrović möchte mit seinem Hund einen Kurs in der Hundeschule „Gute Freunde“ machen. Helfen Sie ihm und schreiben Sie die fünf fehlenden Informationen in das Formular.",
      "story": "Dragan Petrović wohnt in Erfurt, in der Blumenstraße 22. Er kommt aus Serbien und ist Busfahrer. Sein Hund heißt Bobby. Bobby ist zwei Jahre alt und sehr lieb, aber er hört nicht gut. Dragan arbeitet von Montag bis Freitag. Nur am Samstag hat er Zeit für den Kurs. Er hat keine Karte und bezahlt den Kurs bar.",
      "fields": [
        { "label": "Familienname", "value": "Petrović" },
        { "label": "Vorname", "value": "Dragan" },
        { "label": "Straße", "value": "Blumenstraße" },
        { "label": "Hausnummer", "answer": ["22"] },
        { "label": "Wohnort", "value": "Erfurt" },
        { "label": "Name des Hundes", "answer": ["Bobby"] },
        { "label": "Alter des Hundes", "answer": ["2", "zwei", "2 Jahre", "zwei Jahre", "2 Jahre alt", "zwei Jahre alt"] },
        { "label": "Kurstag (Mittwoch / Freitag / Samstag)", "answer": ["Samstag", "am Samstag", "samstags"] },
        { "label": "Zahlung (bar / Karte)", "answer": ["bar", "in bar"] }
      ] },
    { "prompt": "Sie haben im Internet eine Anzeige gelesen: Frau Hansen verkauft ihren Laptop. Schreiben Sie eine E-Mail an Frau Hansen.",
      "points": ["Warum schreiben Sie?", "Preis?", "Wann können Sie kommen?"],
      "model": "Sehr geehrte Frau Hansen,\n\nich habe Ihre Anzeige im Internet gelesen. Ich möchte gern Ihren Laptop kaufen. Wie viel kostet er? Ich kann am Samstag um 11 Uhr zu Ihnen kommen.\n\nMit freundlichen Grüßen\nJoana Ribeiro" }
  ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Sprechen Sie zu jeder Karte ein bis zwei Sätze. Danach: Buchstabieren Sie bitte Ihren Vornamen. Sagen Sie bitte Ihre Postleitzahl.",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Mein Name ist …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich wohne in …", "Ich spreche …", "Ich arbeite als …", "Mein Hobby ist …"],
      "model": "Hallo! Mein Name ist Joana Ribeiro. Ich bin 26 Jahre alt. Ich komme aus Portugal und wohne in Erfurt. Ich spreche Portugiesisch, Spanisch und ein bisschen Deutsch. Ich arbeite als Friseurin. Mein Hobby ist Fotografieren. Am Wochenende mache ich gern Fotos von Tieren.\nMein Vorname ist Joana: J – O – A – N – A.\nMeine Postleitzahl ist 99084." },
    { "prompt": "Nehmen Sie eine Karte. Stellen Sie eine Frage mit dem Wort. Ihr Partner oder Ihre Partnerin antwortet. Dann tauschen Sie.",
      "themes": [
        { "title": "Thema: Tiere", "points": ["Hund", "Katze", "Zoo", "Lieblingstier", "Fisch", "Park"] },
        { "title": "Thema: Handy und Computer", "points": ["telefonieren", "Fotos", "Internet", "Nachrichten", "neu", "am Abend"] }
      ],
      "phrases": ["Hast du …? / Haben Sie …?", "Magst du …?", "Was ist dein …?", "Wie oft …?", "Mit wem …?", "Ja, sehr gern.", "Nein, leider nicht."],
      "model": "A: Hast du einen Hund?\nB: Nein, leider nicht. Meine Wohnung ist zu klein.\nB: Was ist dein Lieblingstier?\nA: Mein Lieblingstier ist der Elefant.\nA: Mit wem telefonierst du oft?\nB: Ich telefoniere oft mit meiner Mutter.\nB: Ist dein Handy neu?\nA: Nein, es ist schon drei Jahre alt." },
    { "prompt": "Nehmen Sie eine Karte. Formulieren Sie eine Bitte. Ihr Partner oder Ihre Partnerin reagiert. Dann tauschen Sie.",
      "cards": ["Regenschirm", "Handy (leise machen)", "Hund (nicht ins Haus)", "Taschentuch", "Kamera", "Radio (anmachen)"],
      "phrases": ["Kannst du mir bitte … geben?", "Können Sie bitte …?", "Machen Sie bitte …!", "Ja, natürlich.", "Kein Problem.", "Tut mir leid, ich habe kein(e/n) …"],
      "model": "A: Es regnet. Kannst du mir bitte deinen Regenschirm geben?\nB: Ja, natürlich. Hier, bitte.\nB: Ihr Handy ist sehr laut. Können Sie es bitte leise machen?\nA: Oh, Entschuldigung! Ich mache es sofort leise.\nA: Kannst du bitte das Radio anmachen? Ich möchte das Wetter hören.\nB: Kein Problem.\nB: Haben Sie bitte ein Taschentuch für mich?\nA: Tut mir leid, ich habe kein Taschentuch." }
  ] }
});
