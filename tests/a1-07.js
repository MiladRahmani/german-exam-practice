registerTest({
  "id": "a1-07", "level": "A1", "format": "A1",
  "title": "Familie und Feste",
  "summary": "Birthdays, weddings, presents and relatives, plus the bakery, the post office, neighbours and travel announcements",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Liebe Tante Hedwig,\n\nvielen Dank für das Geburtstagspaket! Die Handschuhe sind sehr warm, und die Farbe ist schön. Leider sind sie ein bisschen zu klein. Kann ich sie im Geschäft umtauschen? Hast du noch die Rechnung?\n\nAm Samstag habe ich mit acht Freunden gefeiert. Wir haben gegrillt und viel getanzt. Im Mai besuche ich dich in Bremen. Ich freue mich schon!\n\nDeine Smilla" } ],
        "items": [
          { "type": "rf", "q": "Die Handschuhe passen Smilla gut.", "answer": false, "why": "The gloves are „ein bisschen zu klein“ and she wants to exchange them." },
          { "type": "rf", "q": "Smilla fährt im Mai zu ihrer Tante.", "answer": true, "why": "She writes „Im Mai besuche ich dich in Bremen“." } ] },
      { "texts": [ { "body": "Liebe Nachbarn,\n\nam Freitag heiraten wir! Am Abend feiern wir mit unserer Familie hier im Garten, und es gibt Musik. Vielleicht ist es bis 23 Uhr ein bisschen laut. Danach feiern wir leise im Haus weiter.\n\nMöchten Sie mit uns ein Glas Sekt trinken? Dann kommen Sie um 17 Uhr einfach zu uns in den Garten. Bitte bringen Sie keine Geschenke mit!\n\nHerzliche Grüße\nAnnika und Yusuf (2. Stock)" } ],
        "items": [
          { "type": "rf", "q": "Annika und Yusuf feiern in einem Restaurant.", "answer": false, "why": "They celebrate „hier im Garten“ and later „im Haus“." },
          { "type": "rf", "q": "Die Nachbarn dürfen am Freitag um 17 Uhr in den Garten kommen.", "answer": true, "why": "They are invited: „kommen Sie um 17 Uhr einfach zu uns in den Garten“." },
          { "type": "rf", "q": "Annika und Yusuf möchten Geschenke von den Nachbarn.", "answer": false, "why": "They ask „Bitte bringen Sie keine Geschenke mit!“." } ] } ] },
    { "blocks": [
      { "texts": [
          { "title": "Bäckerei Zimtstern", "body": "Torten für Hochzeit und Geburtstag!\nBitte drei Tage vorher bestellen.\nWir backen alles frisch für Sie." },
          { "title": "Konditorei Amalie", "body": "Jeden Tag 15 fertige Torten im Geschäft!\nEinfach kommen, aussuchen und gleich mitnehmen." } ],
        "items": [ { "type": "mc", "q": "Ihre Freundin hat heute Geburtstag. Sie brauchen sofort eine Torte. Wohin gehen Sie?", "options": ["Bäckerei Zimtstern", "Konditorei Amalie"], "answer": 1, "why": "Amalie has „fertige Torten“ to take away; Zimtstern needs orders three days before." } ] },
      { "texts": [
          { "title": "Saal am Kirchplatz", "body": "Raum für Ihr Fest, bis 25 Personen.\nMit kleiner Küche.\nEin Abend: 120 Euro" },
          { "title": "Gasthof Weinberg", "body": "Großer Festsaal für 40 bis 90 Gäste.\nAuf Wunsch mit Essen und Musik.\nEin Abend: 300 Euro" } ],
        "items": [ { "type": "mc", "q": "Ihre Eltern feiern ihre goldene Hochzeit mit 60 Gästen. Sie suchen einen Raum. Was passt?", "options": ["Saal am Kirchplatz", "Gasthof Weinberg"], "answer": 1, "why": "Weinberg has space „für 40 bis 90 Gäste“; the other room takes only 25 people." } ] },
      { "texts": [
          { "title": "Clown Pippo", "body": "Musik, Ballons und viel Spaß!\nPippo kommt zu Ihnen nach Hause.\nFür Kinder von 4 bis 8 Jahren." },
          { "title": "Kindertheater Knopf", "body": "Lustige Stücke für Kinder ab 4 Jahren.\nJeden Sonntag um 15 Uhr in unserem Theater, Hafenstraße 9." } ],
        "items": [ { "type": "mc", "q": "Ihr Sohn wird sechs. Sie feiern in Ihrer Wohnung und möchten den Kindern dort etwas Schönes zeigen. Was passt?", "options": ["Clown Pippo", "Kindertheater Knopf"], "answer": 0, "why": "Pippo „kommt zu Ihnen nach Hause“; for the theatre you must go to Hafenstraße." } ] },
      { "texts": [
          { "title": "Foto Albers", "body": "Machen Sie bei uns schöne Familienfotos!\nIm Studio oder im Park.\nTermine auch am Samstag." },
          { "title": "Bilderladen Krone", "body": "Sie haben ein schönes Foto von Ihrer Familie?\nWir haben den passenden Rahmen, in allen Größen und Farben." } ],
        "items": [ { "type": "mc", "q": "Sie haben ein Foto von Ihren Großeltern und möchten es an die Wand hängen. Sie brauchen noch einen Rahmen. Wohin gehen Sie?", "options": ["Foto Albers", "Bilderladen Krone"], "answer": 1, "why": "Krone sells frames: „Wir haben den passenden Rahmen“; Albers only takes photos." } ] },
      { "texts": [
          { "title": "Blumen Iris", "body": "Rosen, Tulpen und Pflanzen für Haus und Garten.\nSonntags von 9 bis 12 Uhr geöffnet!" },
          { "title": "Blumenhaus Sonnental", "body": "Blumen für jedes Fest.\nMontag bis Samstag 8–19 Uhr.\nDienstag: alle Rosen nur 1 Euro!" } ],
        "items": [ { "type": "mc", "q": "Es ist Sonntagmorgen. Sie besuchen heute Ihre Schwiegermutter und möchten Blumen kaufen. Welches Geschäft ist offen?", "options": ["Blumen Iris", "Blumenhaus Sonnental"], "answer": 0, "why": "Iris is open „Sonntags von 9 bis 12 Uhr“; Sonnental closes on Sundays." } ] } ] },
    { "blocks": [
      { "texts": [ { "title": "Im Kindergarten", "body": "Liebe Eltern,\nam Donnerstag feiern wir unser Sommerfest!\nBitte holen Sie Ihre Kinder an diesem Tag schon um 12 Uhr ab. Das Fest beginnt dann um 15 Uhr." } ],
        "items": [ { "type": "rf", "q": "Die Kinder können am Donnerstag bis 15 Uhr im Kindergarten bleiben.", "answer": false, "why": "Parents must collect them „schon um 12 Uhr“; at 15.00 the party starts." } ] },
      { "texts": [ { "title": "Am Restaurant", "body": "Heute geschlossene Gesellschaft: Wir feiern eine Hochzeit.\nMorgen sind wir ab 11 Uhr wieder für alle Gäste da." } ],
        "items": [ { "type": "rf", "q": "Morgen Mittag können Sie hier essen.", "answer": true, "why": "The restaurant is open to everyone again „Morgen … ab 11 Uhr“." } ] },
      { "texts": [ { "title": "Im Spielzeugladen", "body": "Sie möchten etwas umtauschen? Kein Problem!\nSie haben 14 Tage Zeit. Aber bitte nur mit Rechnung." } ],
        "items": [ { "type": "rf", "q": "Zum Umtauschen brauchen Sie die Rechnung.", "answer": true, "why": "Exchange is possible „nur mit Rechnung“ (only with the receipt)." } ] },
      { "texts": [ { "title": "An der Haustür", "body": "Liebe Gäste von Familie Demir, die Klingel ist kaputt!\nBitte gehen Sie durch den Garten. Die Tür hinten ist offen." } ],
        "items": [ { "type": "rf", "q": "Die Gäste sollen klingeln.", "answer": false, "why": "The bell does not work („die Klingel ist kaputt“); guests go through the garden." } ] },
      { "texts": [ { "title": "Auf dem Weihnachtsmarkt", "body": "Der Weihnachtsmarkt ist täglich von 11 bis 21 Uhr geöffnet.\nAm 24. Dezember schließen wir schon um 14 Uhr." } ],
        "items": [ { "type": "rf", "q": "Am 24. Dezember ist der Markt nicht so lange offen wie sonst.", "answer": true, "why": "On that day it closes „schon um 14 Uhr“ instead of 21.00." } ] } ] } ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Im Kaufhaus", "lines": [
          { "s": "Bruder", "v": "m1", "t": "Was schenken wir Oma zum Geburtstag? Vielleicht ein Buch?" },
          { "s": "Schwester", "v": "f1", "t": "Sie liest nicht mehr gern, ihre Augen sind schlecht. Schau mal, der Schal hier!" },
          { "s": "Bruder", "v": "m1", "t": "Schön, aber sie hat doch schon so viele Schals. Wie findest du diese Tasse?" },
          { "s": "Schwester", "v": "f1", "t": "Oh ja, die ist hübsch! Oma trinkt so gern Kaffee." },
          { "s": "Bruder", "v": "m1", "t": "Gut, die kaufen wir." } ] },
        "items": [ { "type": "mc", "q": "Was bekommt die Oma?", "options": ["Eine Tasse.", "Einen Schal.", "Ein Buch."], "answer": 0, "why": "About the cup („diese Tasse“) the brother says „die kaufen wir“." } ] },
      { "audio": { "scene": "Auf einer Party", "lines": [
          { "s": "Dunja", "v": "f2", "t": "Du, Frederik, wer ist denn die Frau dort am Fenster? Ist das deine Schwester?" },
          { "s": "Frederik", "v": "m2", "t": "Nein, meine Schwester ist heute nicht hier. Das ist Paula, wir arbeiten zusammen." },
          { "s": "Dunja", "v": "f2", "t": "Ach so. Und die Frau neben ihr?" },
          { "s": "Frederik", "v": "m2", "t": "Das ist meine Tante Lotte. Sie kommt aus Kiel. Komm, wir gehen zu ihnen!" } ] },
        "items": [ { "type": "mc", "q": "Wer ist Paula?", "options": ["Frederiks Schwester.", "Frederiks Tante.", "Frederiks Kollegin."], "answer": 2, "why": "Frederik says about Paula „wir arbeiten zusammen“, so she is a colleague." } ] },
      { "audio": { "scene": "In der Bäckerei", "lines": [
          { "s": "Kunde", "v": "m1", "t": "Guten Tag, ich brauche für morgen eine Schokoladentorte. Kann ich sie um neun Uhr abholen?" },
          { "s": "Verkäuferin", "v": "f1", "t": "Um neun ist sie leider noch nicht fertig. Aber um elf Uhr." },
          { "s": "Kunde", "v": "m1", "t": "Ja, das geht. Unsere Gäste kommen erst um zwei." },
          { "s": "Verkäuferin", "v": "f1", "t": "Sehr gut. Und wie ist Ihr Name, bitte?" },
          { "s": "Kunde", "v": "m1", "t": "Szabo. S, Z, A, B, O." } ] },
        "items": [ { "type": "mc", "q": "Wann ist die Torte fertig?", "options": ["Um 9 Uhr.", "Um 11 Uhr.", "Um 14 Uhr."], "answer": 1, "why": "At nine it is not ready, „Aber um elf Uhr“; the guests come at two." } ] },
      { "audio": { "scene": "Auf der Post", "lines": [
          { "s": "Kundin", "v": "f2", "t": "Guten Tag, ich möchte dieses Paket nach Portugal schicken." },
          { "s": "Mitarbeiter", "v": "m2", "t": "Gern. Hier steht aber eine Adresse in Spanien." },
          { "s": "Kundin", "v": "f2", "t": "Oh, Entschuldigung, das ist das falsche Paket! Das für Spanien schicke ich erst nächste Woche. Hier, bitte, das ist das richtige." },
          { "s": "Mitarbeiter", "v": "m2", "t": "Danke. Nach Portugal kostet es 15 Euro. Möchten Sie auch Briefmarken?" },
          { "s": "Kundin", "v": "f2", "t": "Ja, eine für einen Brief nach Italien." } ] },
        "items": [ { "type": "mc", "q": "Wohin schickt die Frau heute ein Paket?", "options": ["Nach Spanien.", "Nach Portugal.", "Nach Italien."], "answer": 1, "why": "Today's parcel goes „nach Portugal“; Spain is next week and Italy is a letter." } ] },
      { "audio": { "scene": "Zu Hause in der Küche", "lines": [
          { "s": "Frau", "v": "f1", "t": "Heute Abend sind wir bei Familie Ostermann. Bringen wir einen Kuchen mit?" },
          { "s": "Mann", "v": "m2", "t": "Den macht Frau Ostermann schon selbst. Kaufen wir eine Flasche Wein?" },
          { "s": "Frau", "v": "f1", "t": "Sie trinken doch keinen Wein. Ich mache einen Nudelsalat, das geht schnell." },
          { "s": "Mann", "v": "m2", "t": "Prima, den essen alle gern. Ich helfe dir." } ] },
        "items": [ { "type": "mc", "q": "Was bringen die Frau und der Mann mit?", "options": ["Salat.", "Kuchen.", "Wein."], "answer": 0, "why": "She says „Ich mache einen Nudelsalat“ and he agrees." } ] },
      { "audio": { "scene": "Vor der Schule", "lines": [
          { "s": "Frau Bischoff", "v": "f2", "t": "Hallo, Herr Rossi! Ihre Tochter feiert am Sonntag, richtig? Wie viele Kinder kommen denn?" },
          { "s": "Herr Rossi", "v": "m1", "t": "Emilia hat zwölf Kinder eingeladen, aber drei sind krank. Es kommen also nur neun." },
          { "s": "Frau Bischoff", "v": "f2", "t": "Das sind immer noch viele! Und wie alt wird Emilia?" },
          { "s": "Herr Rossi", "v": "m1", "t": "Acht. Bringen Sie Jannis um drei Uhr zu uns?" },
          { "s": "Frau Bischoff", "v": "f2", "t": "Ja, gern!" } ] },
        "items": [ { "type": "mc", "q": "Wie viele Kinder kommen zur Feier?", "options": ["8 Kinder.", "12 Kinder.", "9 Kinder."], "answer": 2, "why": "Twelve are invited, three are ill: „Es kommen also nur neun“." } ] } ] },
    { "blocks": [
      { "audio": { "scene": "Durchsage im Kaufhaus", "lines": [ { "s": "Sprecherin", "v": "f1", "t": "Liebe Kundinnen und Kunden, suchen Sie noch ein Geschenk zum Muttertag? In unserer Buchabteilung packen wir Ihre Geschenke heute kostenlos ein. Bitte zeigen Sie dort einfach Ihre Rechnung. Sie finden uns im zweiten Stock." } ] },
        "items": [ { "type": "rf", "q": "Das Einpacken von Geschenken kostet heute nichts.", "answer": true, "why": "Gifts are wrapped „heute kostenlos“." } ] },
      { "audio": { "scene": "Durchsage im Zug", "lines": [ { "s": "Zugbegleiter", "v": "m1", "t": "Meine Damen und Herren, in wenigen Minuten erreichen wir Göttingen. Dort steigen heute sehr viele Familien ein. Bitte stellen Sie Ihre Koffer nicht auf die Sitze. Unser Bordrestaurant in Wagen sechs ist geöffnet und hat heute eine Suppe für Kinder." } ] },
        "items": [ { "type": "rf", "q": "Das Restaurant im Zug ist heute geschlossen.", "answer": false, "why": "The announcement says the restaurant „in Wagen sechs ist geöffnet“." } ] },
      { "audio": { "scene": "Durchsage auf dem Stadtfest", "lines": [ { "s": "Sprecher", "v": "m2", "t": "Hallo und willkommen auf unserem Stadtfest! Um 16 Uhr singt der Kinderchor. Achtung, der Chor singt nicht auf der großen Bühne am Rathaus, sondern in der Kirche, denn es regnet gleich. Der Eintritt ist frei." } ] },
        "items": [ { "type": "rf", "q": "Der Kinderchor singt am Rathaus.", "answer": false, "why": "The choir does not sing „am Rathaus, sondern in der Kirche“." } ] },
      { "audio": { "scene": "Durchsage am Flughafen", "lines": [ { "s": "Sprecherin", "v": "f2", "t": "Achtung, letzter Aufruf für Familie Castellani, gebucht nach Mailand. Bitte kommen Sie sofort zum Ausgang B 14. Ihr Flugzeug startet in wenigen Minuten. Familie Castellani bitte zum Ausgang B 14." } ] },
        "items": [ { "type": "rf", "q": "Familie Castellani muss sich beeilen.", "answer": true, "why": "It is the last call and they must come „sofort“ to the gate." } ] } ] },
    { "blocks": [
      { "audio": { "scene": "Nachricht von der Mutter", "lines": [ { "s": "Mutter", "v": "f1", "t": "Hallo Korbinian, hier ist Mama. Papas Geburtstagsessen ist am Sonntag. Wir gehen nicht ins Restaurant, denn dort ist kein Tisch mehr frei. Wir essen auch nicht bei uns, die Küche ist noch nicht fertig. Onkel Gustav kocht für alle in seiner Wohnung. Komm bitte um zwölf dorthin!" } ] },
        "items": [ { "type": "mc", "q": "Wo isst die Familie am Sonntag?", "options": ["Im Restaurant.", "Bei Onkel Gustav.", "Bei den Eltern."], "answer": 1, "why": "Uncle Gustav cooks „für alle in seiner Wohnung“." } ] },
      { "audio": { "scene": "Nachricht von einem Freund", "lines": [ { "s": "Leopold", "v": "m2", "t": "Hallo Nuria, hier ist Leopold. Vielen Dank für die Einladung! Ich komme gern zu deiner Party, aber meine Frau kann leider nicht. Sie muss am Samstag arbeiten. Darf ich meinen Sohn mitbringen? Er ist jetzt vier und isst sehr gern Kuchen. Bis Samstag!" } ] },
        "items": [ { "type": "mc", "q": "Mit wem möchte Leopold kommen?", "options": ["Mit seinem Sohn.", "Mit seiner Frau.", "Allein."], "answer": 0, "why": "His wife works, and he asks „Darf ich meinen Sohn mitbringen?“." } ] },
      { "audio": { "scene": "Nachricht von einem Restaurant", "lines": [ { "s": "Frau Jansen", "v": "f2", "t": "Guten Tag, Herr Moradi, hier ist das Restaurant Seeblick, Jansen. Sie möchten am 21. Juni mit 30 Personen bei uns feiern. Am 21. haben wir leider schon eine Hochzeit. Aber am 22. ist unser großer Raum noch frei. Passt das? Bitte rufen Sie bis zum 15. Juni an. Danke!" } ] },
        "items": [ { "type": "mc", "q": "Wann ist der Raum im Restaurant noch frei?", "options": ["Am 15. Juni.", "Am 21. Juni.", "Am 22. Juni."], "answer": 2, "why": "The 21st is taken, but „am 22. ist unser großer Raum noch frei“." } ] },
      { "audio": { "scene": "Nachricht von der Schwester", "lines": [ { "s": "Friederike", "v": "f1", "t": "Hallo Anselm, hier ist Friederike. Mein Zug kommt um 17 Uhr an. Du musst mich nicht abholen, ich nehme den Bus. Aber ich bin noch nie bei dir zu Hause gewesen. Schick mir bitte deine genaue Adresse! Und koch nichts, ich habe schon gegessen. Bis später!" } ] },
        "items": [ { "type": "mc", "q": "Was soll Anselm machen?", "options": ["Friederike abholen.", "Seine Adresse schicken.", "Etwas kochen."], "answer": 1, "why": "She asks „Schick mir bitte deine genaue Adresse!“ and refuses the other two." } ] },
      { "audio": { "scene": "Nachricht von einem Geschäft", "lines": [ { "s": "Verkäufer", "v": "m1", "t": "Guten Tag, Frau Wieland, hier ist das Modehaus Silberfaden. Ihr Kleid für die Hochzeit ist fertig. Wir haben es ein bisschen kürzer gemacht. Das Kleid ist ja schon bezahlt. Für die Änderung bekommen wir noch 25 Euro. Wir haben heute bis 20 Uhr geöffnet." } ] },
        "items": [ { "type": "mc", "q": "Was muss Frau Wieland noch bezahlen?", "options": ["Nichts.", "20 Euro.", "25 Euro."], "answer": 2, "why": "The dress is paid, but for the alteration „bekommen wir noch 25 Euro“." } ] } ] } ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihr Kollege Nikos Papadakis möchte im Hotel „Zur Linde“ ein Zimmer reservieren. Seine Cousine heiratet dort. Helfen Sie ihm und schreiben Sie die fünf fehlenden Informationen in das Formular.",
      "story": "Nikos Papadakis wohnt in Mainz. Seine Cousine Eleni heiratet am Samstag, dem 12. September, in Regensburg. Nikos fährt mit seiner Frau und seinen zwei Kindern zur Hochzeit. Sie kommen schon am 11. September an und fahren am 13. September wieder nach Hause. Die Familie fährt mit dem Zug, denn sie hat kein Auto. Im Hotel möchten alle vier in einem Zimmer schlafen und am Morgen dort frühstücken. Nikos bezahlt das Zimmer mit Karte.",
      "fields": [
        { "label": "Familienname", "answer": ["Papadakis"] },
        { "label": "Vorname", "value": "Nikos" },
        { "label": "Wohnort", "value": "Mainz" },
        { "label": "Ankunft am", "answer": ["11. September", "11.9.", "11.09.", "11. 9.", "11.9", "11.09", "am 11. September", "11 September"] },
        { "label": "Abreise am", "value": "13. September" },
        { "label": "Zahl der Personen", "answer": ["4", "vier", "4 Personen", "vier Personen"] },
        { "label": "Frühstück (ja oder nein)", "answer": ["ja"] },
        { "label": "Parkplatz (ja oder nein)", "answer": ["nein"] },
        { "label": "Bezahlung (bar oder mit Karte)", "value": "mit Karte" } ] },
    { "prompt": "Sie haben bald Geburtstag und machen eine Party. Schreiben Sie an Ihre Freundin Olivia.",
      "points": ["Laden Sie Olivia ein.", "Schreiben Sie: Wann und wo ist die Party?", "Bitten Sie Olivia um Hilfe."],
      "model": "Liebe Olivia,\n\nich habe bald Geburtstag und möchte dich zu meiner Party einladen. Wir feiern am Samstag um 19 Uhr bei mir zu Hause. Kannst du mir bitte beim Kochen helfen?\n\nLiebe Grüße\nMeera" } ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Sprechen Sie zu jeder Karte ein bis zwei Sätze. Danach: Buchstabieren Sie bitte den Namen von Ihrer Straße. Wie ist Ihre Hausnummer?",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Ich heiße …", "Ich bin … Jahre alt.", "Ich bin in … geboren.", "Ich wohne mit … in …", "Zu Hause sprechen wir …", "Von Beruf bin ich …", "Ich … sehr gern.", "Meine Hausnummer ist …"],
      "model": "Guten Tag, ich heiße Marta Kowalczyk. Ich bin 41 Jahre alt und komme aus Polen. Ich wohne mit meinem Mann und meinen zwei Söhnen in Mainz. Zu Hause sprechen wir Polnisch. Ich spreche auch Russisch und ein bisschen Deutsch. Von Beruf bin ich Friseurin. Ich backe sehr gern Kuchen.\nMeine Straße heißt Talweg: T – A – L – W – E – G. Meine Hausnummer ist achtzehn." },
    { "prompt": "Fragen Sie und antworten Sie. Stellen Sie zu jeder Karte eine Frage zum Thema und geben Sie auch eine Antwort.",
      "themes": [
        { "title": "Familie", "points": ["Geschwister", "Eltern", "Kinder", "Sonntag", "Telefon", "Haustier"] },
        { "title": "Feste", "points": ["Geburtstag", "Geschenk", "Kuchen", "tanzen", "Gäste", "Kleidung"] } ],
      "phrases": ["Haben Sie …?", "Wo wohnen …?", "Wann haben Sie …?", "Was schenken Sie …?", "Ich habe einen … und eine …", "Nein, leider nicht.", "Zum Geburtstag …"],
      "model": "A: Haben Sie Geschwister? \n B: Ja, ich habe einen Bruder und zwei Schwestern. \n A: Wo wohnen Ihre Eltern? \n B: Meine Eltern wohnen in Polen. \n A: Haben Sie ein Haustier? \n B: Ja, eine Katze. \n A: Wann haben Sie Geburtstag? \n B: Am vierten August. \n A: Tanzen Sie gern? \n B: Ja, auf Hochzeiten tanze ich immer." },
    { "prompt": "Formulieren Sie zu jeder Karte eine Bitte und reagieren Sie auf die Bitte.",
      "cards": ["ein Stück Kuchen", "Teller (auf den Tisch)", "Blumen (ins Wasser)", "eine Kerze", "die Jacke (halten)", "die Tür (öffnen)"],
      "phrases": ["Geben Sie mir bitte …", "Stell bitte … auf den Tisch.", "Können Sie bitte … öffnen?", "Ja, sofort.", "Natürlich, gern.", "Tut mir leid, es gibt keine … mehr."],
      "model": "A: Geben Sie mir bitte ein Stück Kuchen. \n B: Natürlich, gern. Mit Sahne? \n A: Stell bitte die Teller auf den Tisch. \n B: Ja, sofort. \n A: Können Sie bitte die Tür öffnen? Es klingelt. \n B: Ja, ich gehe schon. \n A: Kannst du bitte kurz meine Jacke halten? \n B: Klar, gib sie mir." } ] }
});
