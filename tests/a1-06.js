registerTest({
  "id": "a1-06", "level": "A1", "format": "A1",
  "title": "Freizeit und Sport",
  "summary": "Sports clubs, meeting friends, going out and trips, plus a café order, station announcements and phone messages",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Hallo Bastian,\n\nam Samstag spielen wir wieder Fußball im Stadtpark, diesmal schon um 14 Uhr und nicht um 16 Uhr. Oleg ist im Urlaub, deshalb brauchen wir noch einen Spieler. Hast du Zeit? Dein Cousin kann auch kommen!\n\nEinen Ball habe ich. Bring bitte etwas zu trinken mit. Nach dem Spiel gehen wir alle zusammen Pizza essen.\n\nSchreib mir bitte bis morgen.\nTill" } ],
        "items": [
          { "type": "rf", "q": "Das Spiel beginnt am Samstag um 16 Uhr.", "answer": false, "why": "This time it starts „schon um 14 Uhr und nicht um 16 Uhr“." },
          { "type": "rf", "q": "Bastian soll einen Ball mitbringen.", "answer": false, "why": "Till has a ball („Einen Ball habe ich“); Bastian should bring drinks." },
          { "type": "rf", "q": "Nach dem Fußball essen die Freunde zusammen.", "answer": true, "why": "After the match „gehen wir alle zusammen Pizza essen“." } ] },
      { "texts": [ { "body": "Liebe Frau Dragan,\n\nherzlich willkommen im Sportverein Blau-Gelb! Ihr Yogakurs beginnt am 5. Oktober. Er findet jeden Montag von 18 bis 19 Uhr in der Sporthalle in der Gartenstraße statt.\n\nIhre Trainerin heißt Carla Winter. Matten haben wir in der Halle, Sie brauchen nur bequeme Kleidung. Die erste Stunde ist kostenlos. Danach zahlen Sie 20 Euro im Monat.\n\nViele Grüße\nJost Kamp" } ],
        "items": [
          { "type": "rf", "q": "Frau Dragan muss eine Matte kaufen.", "answer": false, "why": "The club has them: „Matten haben wir in der Halle“." },
          { "type": "rf", "q": "Am 5. Oktober bezahlt Frau Dragan nichts.", "answer": true, "why": "The course starts on 5 October and „Die erste Stunde ist kostenlos“." } ] } ] },
    { "blocks": [
      { "texts": [
          { "title": "Tennisclub Süd", "body": "Neu: Tennis für Anfänger!\nKurse für Erwachsene, jeden Samstag.\nSchläger und Bälle bekommen Sie bei uns." },
          { "title": "Tennishalle Ost", "body": "Sie spielen schon gut Tennis und suchen einen Partner?\nBei uns finden Sie Spieler für jeden Tag." } ],
        "items": [ { "type": "mc", "q": "Sie haben noch nie Tennis gespielt und möchten es lernen. Wohin gehen Sie?", "options": ["Tennisclub Süd", "Tennishalle Ost"], "answer": 0, "why": "Süd offers „Tennis für Anfänger“; Ost is for people who already play well." } ] },
      { "texts": [
          { "title": "Kino Lichtblick", "body": "Heute, 20 Uhr: „Der letzte Sommer“\nDeutscher Film, neu im Kino.\nEintritt: 11 Euro" },
          { "title": "Kino im Hof", "body": "Heute, 21 Uhr: „Winter in Rom“\nItalienischer Film, mit deutschen Untertiteln.\nEintritt: 7 Euro" } ],
        "items": [ { "type": "mc", "q": "Sie möchten heute Abend ins Kino gehen, aber nicht mehr als 8 Euro bezahlen. Welches Kino passt?", "options": ["Kino Lichtblick", "Kino im Hof"], "answer": 1, "why": "Kino im Hof costs „7 Euro“, the other cinema costs 11 euros." } ] },
      { "texts": [
          { "title": "Radhaus Pedal", "body": "Neue Fahrräder für Stadt und Berge.\nGroße Auswahl, gute Preise.\nWir reparieren auch Ihr altes Rad." },
          { "title": "Rad und See", "body": "Fahrräder für einen Tag oder ein Wochenende mieten!\n15 Euro pro Tag, Helm kostenlos.\nDirekt am Seeufer." } ],
        "items": [ { "type": "mc", "q": "Sie machen am Sonntag einen Ausflug und brauchen nur für diesen Tag ein Fahrrad. Wo bekommen Sie es?", "options": ["Radhaus Pedal", "Rad und See"], "answer": 1, "why": "Rad und See rents bikes „für einen Tag“; Pedal only sells and repairs." } ] },
      { "texts": [
          { "title": "Museum am Fluss", "body": "Bilder und Fotos aus 200 Jahren.\nDienstag bis Sonntag 10–18 Uhr.\nMontag geschlossen." },
          { "title": "Technikmuseum", "body": "Alte Autos und Flugzeuge.\nFreitag bis Montag 9–17 Uhr.\nFür Kinder kostenlos." } ],
        "items": [ { "type": "mc", "q": "Sie haben am Montag frei und möchten in ein Museum gehen. Welches Museum ist offen?", "options": ["Museum am Fluss", "Technikmuseum"], "answer": 1, "why": "Technikmuseum opens „Freitag bis Montag“; the other says „Montag geschlossen“." } ] },
      { "texts": [
          { "title": "Chor Regenbogen", "body": "Wir singen Lieder aus aller Welt.\nJeden Mittwoch, 19 Uhr, im Rathaus.\nNeue Leute sind herzlich willkommen!" },
          { "title": "Konzert im Rathaus", "body": "Der Chor „Fünfklang“ singt Lieder aus Europa.\nMittwoch, 19 Uhr.\nKarten an der Abendkasse, 9 Euro." } ],
        "items": [ { "type": "mc", "q": "Sie singen gern und möchten zusammen mit anderen Leuten singen. Was passt?", "options": ["Chor Regenbogen", "Konzert im Rathaus"], "answer": 0, "why": "The choir wants new singers („Neue Leute sind herzlich willkommen“); at the concert you only listen." } ] } ] },
    { "blocks": [
      { "texts": [ { "title": "Am Schwimmbad", "body": "Das Schwimmbad ist heute nur bis 15 Uhr geöffnet.\nAb 16 Uhr schwimmen hier die Schulen der Stadt." } ],
        "items": [ { "type": "rf", "q": "Sie können heute um 17 Uhr hier schwimmen gehen.", "answer": false, "why": "The pool is open „heute nur bis 15 Uhr“; later it is for schools." } ] },
      { "texts": [ { "title": "In der Sporthalle", "body": "Bitte nur mit Sportschuhen in die Halle!\nLassen Sie Ihre Straßenschuhe bitte im Umkleideraum." } ],
        "items": [ { "type": "rf", "q": "In der Halle muss man Sportschuhe tragen.", "answer": true, "why": "The sign says „nur mit Sportschuhen in die Halle“." } ] },
      { "texts": [ { "title": "Im Stadtpark", "body": "Liebe Gäste, auf der großen Wiese dürfen Sie gern Ball spielen und grillen.\nHunde dürfen nicht auf die Wiese." } ],
        "items": [ { "type": "rf", "q": "Auf der großen Wiese darf man Fußball spielen.", "answer": true, "why": "Ball games are allowed: „dürfen Sie gern Ball spielen“." } ] },
      { "texts": [ { "title": "An der Theaterkasse", "body": "Für heute Abend gibt es keine Karten mehr.\nKarten für morgen und für das Wochenende bekommen Sie hier ab 17 Uhr." } ],
        "items": [ { "type": "rf", "q": "Ab 17 Uhr kann man noch Karten für heute kaufen.", "answer": false, "why": "For tonight there are „keine Karten mehr“; from 17.00 they sell other days." } ] },
      { "texts": [ { "title": "Im Café am See", "body": "Heute ist es warm und schön!\nSie möchten draußen sitzen? Dann bestellen und bezahlen Sie bitte hier an der Theke." } ],
        "items": [ { "type": "rf", "q": "Sie sitzen draußen. Sie bezahlen an der Theke.", "answer": true, "why": "Guests who sit outside should „bestellen und bezahlen“ „hier an der Theke“." } ] } ] } ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Zwei Freunde am Telefon", "lines": [
          { "s": "Ines", "v": "f1", "t": "Hallo Kilian! Was machen wir am Samstag? Gehen wir wieder schwimmen?" },
          { "s": "Kilian", "v": "m1", "t": "Ach nein, das Schwimmbad ist am Samstag immer so voll. Fahren wir Rad?" },
          { "s": "Ines", "v": "f1", "t": "Das geht nicht, mein Fahrrad ist kaputt. Aber wir können wandern." },
          { "s": "Kilian", "v": "m1", "t": "Gute Idee! Das Wetter wird schön." },
          { "s": "Ines", "v": "f1", "t": "Super, dann bis Samstag um zehn!" } ] },
        "items": [ { "type": "mc", "q": "Was machen Ines und Kilian am Samstag?", "options": ["Wandern.", "Schwimmen.", "Rad fahren."], "answer": 0, "why": "The pool is too full, the bike is broken, so „wir können wandern“ – „Gute Idee“." } ] },
      { "audio": { "scene": "An der Kasse im Zoo", "lines": [
          { "s": "Mann", "v": "m2", "t": "Guten Tag, zweimal bitte: ein Erwachsener und ein Kind." },
          { "s": "Kassiererin", "v": "f2", "t": "Wie alt ist Ihre Tochter?" },
          { "s": "Mann", "v": "m2", "t": "Sie ist sieben. Muss ich für sie bezahlen?" },
          { "s": "Kassiererin", "v": "f2", "t": "Ja, sechs Euro. Und Sie zahlen zwölf Euro, das macht zusammen achtzehn Euro." },
          { "s": "Mann", "v": "m2", "t": "Gut. Hier sind zwanzig Euro." },
          { "s": "Kassiererin", "v": "f2", "t": "Danke, und zwei Euro zurück. Viel Spaß!" } ] },
        "items": [ { "type": "mc", "q": "Was kosten die zwei Karten zusammen?", "options": ["12 Euro.", "18 Euro.", "20 Euro."], "answer": 1, "why": "The cashier says „das macht zusammen achtzehn Euro“." } ] },
      { "audio": { "scene": "Im Sportgeschäft", "lines": [
          { "s": "Kundin", "v": "f1", "t": "Guten Tag, ich suche eine Sportjacke in Größe 40." },
          { "s": "Verkäufer", "v": "m1", "t": "Gern. Die rote Jacke hier ist ganz neu." },
          { "s": "Kundin", "v": "f1", "t": "Rot steht mir leider nicht. Haben Sie die auch in Schwarz?" },
          { "s": "Verkäufer", "v": "m1", "t": "Schwarz habe ich nur noch in Größe 36. Aber in Blau habe ich sie in 40." },
          { "s": "Kundin", "v": "f1", "t": "Oh, die ist schön! Die nehme ich." } ] },
        "items": [ { "type": "mc", "q": "Welche Jacke kauft die Frau?", "options": ["Die rote.", "Die schwarze.", "Die blaue."], "answer": 2, "why": "Only „in Blau“ is there in size 40, and she says „Die nehme ich“." } ] },
      { "audio": { "scene": "Im Café", "lines": [
          { "s": "Kellnerin", "v": "f2", "t": "Guten Tag! Was möchten Sie trinken?" },
          { "s": "Gast", "v": "m1", "t": "Einen Kaffee, bitte." },
          { "s": "Kellnerin", "v": "f2", "t": "Tut mir leid, unsere Kaffeemaschine ist kaputt. Möchten Sie einen Tee?" },
          { "s": "Gast", "v": "m1", "t": "Nein, dann lieber etwas Kaltes. Haben Sie Apfelsaft?" },
          { "s": "Kellnerin", "v": "f2", "t": "Ja, natürlich. Groß oder klein?" },
          { "s": "Gast", "v": "m1", "t": "Einen großen, bitte. Und ein Stück Käsekuchen." } ] },
        "items": [ { "type": "mc", "q": "Was trinkt der Mann?", "options": ["Einen Tee.", "Einen Apfelsaft.", "Einen Kaffee."], "answer": 1, "why": "He asks for „Apfelsaft“ and orders „Einen großen“." } ] },
      { "audio": { "scene": "In der Firma", "lines": [
          { "s": "Frau Thiel", "v": "f1", "t": "Herr Moreau, das Konzert heute beginnt um acht. Wo treffen wir uns? Vor der Konzerthalle?" },
          { "s": "Herr Moreau", "v": "m2", "t": "Da sind immer so viele Leute. Treffen wir uns lieber im Restaurant?" },
          { "s": "Frau Thiel", "v": "f1", "t": "Ich esse heute zu Hause. Aber wir kommen doch beide mit der Straßenbahn. Also an der Haltestelle?" },
          { "s": "Herr Moreau", "v": "m2", "t": "Ja, gut. Um halb acht." } ] },
        "items": [ { "type": "mc", "q": "Wo treffen sich Frau Thiel und Herr Moreau?", "options": ["Vor der Konzerthalle.", "Im Restaurant.", "An der Haltestelle."], "answer": 2, "why": "She suggests „an der Haltestelle“ and he agrees with „Ja, gut“." } ] },
      { "audio": { "scene": "Im Tanzkurs", "lines": [
          { "s": "Ruben", "v": "m1", "t": "Hallo, ich bin Ruben. Tanzt du schon lange hier?" },
          { "s": "Freya", "v": "f2", "t": "Hallo, ich bin Freya. Nein, erst seit zwei Monaten. Und du?" },
          { "s": "Ruben", "v": "m1", "t": "Heute ist mein erster Tag. Der Kurs ist jeden Dienstag, oder?" },
          { "s": "Freya", "v": "f2", "t": "Im Winter ja. Aber jetzt im Sommer tanzen wir immer donnerstags. Und am Sonntag gibt es manchmal eine Party." },
          { "s": "Ruben", "v": "m1", "t": "Toll!" } ] },
        "items": [ { "type": "mc", "q": "Wann ist der Tanzkurs im Sommer?", "options": ["Am Donnerstag.", "Am Dienstag.", "Am Sonntag."], "answer": 0, "why": "Freya says „jetzt im Sommer tanzen wir immer donnerstags“; Tuesday is for winter." } ] } ] },
    { "blocks": [
      { "audio": { "scene": "Durchsage im Stadion", "lines": [ { "s": "Sprecher", "v": "m1", "t": "Liebe Fußballfreunde, herzlich willkommen! Es regnet sehr stark. Deshalb beginnt unser Spiel heute nicht um 15 Uhr, sondern erst um 15 Uhr 30. Bitte warten Sie so lange unter dem Dach. Dort bekommen Sie auch heiße Getränke." } ] },
        "items": [ { "type": "rf", "q": "Das Spiel fängt heute später an.", "answer": true, "why": "It starts „nicht um 15 Uhr, sondern erst um 15 Uhr 30“." } ] },
      { "audio": { "scene": "Durchsage im Reisebus", "lines": [ { "s": "Busfahrerin", "v": "f1", "t": "Meine Damen und Herren, wir sind jetzt am Schloss Falkenau. Hier machen wir zwei Stunden Pause. Um 13 Uhr fahren wir weiter an den See. Ihre Taschen können Sie gern im Bus lassen. Der Bus ist abgeschlossen." } ] },
        "items": [ { "type": "rf", "q": "Die Leute müssen ihre Taschen mitnehmen.", "answer": false, "why": "They may leave them: „Ihre Taschen können Sie gern im Bus lassen“." } ] },
      { "audio": { "scene": "Durchsage im Kaufhaus", "lines": [ { "s": "Sprecherin", "v": "f2", "t": "Liebe Kundinnen und Kunden, der Sommer kommt! Besuchen Sie unsere Sportabteilung im vierten Stock. Alle Badehosen und Bikinis kosten heute nur die Hälfte. Sie haben Hunger? Unser Restaurant finden Sie im fünften Stock." } ] },
        "items": [ { "type": "rf", "q": "Badehosen sind heute billiger.", "answer": true, "why": "Today swimwear costs „nur die Hälfte“ (half price)." } ] },
      { "audio": { "scene": "Durchsage auf dem Schiff", "lines": [ { "s": "Kapitän", "v": "m2", "t": "Guten Tag, hier spricht Ihr Kapitän. In zehn Minuten sind wir in Seedorf. Sie möchten zur Insel Lerchenau? Dann bleiben Sie bitte auf dem Schiff. Wir fahren von Seedorf direkt weiter zur Insel." } ] },
        "items": [ { "type": "rf", "q": "Gäste zur Insel müssen in Seedorf ein anderes Schiff nehmen.", "answer": false, "why": "They should stay on board („bleiben Sie bitte auf dem Schiff“); it goes on to the island." } ] } ] },
    { "blocks": [
      { "audio": { "scene": "Nachricht von einer Freundin", "lines": [ { "s": "Malin", "v": "f1", "t": "Hallo Hannes, hier ist Malin. Du kommst doch morgen mit zum Picknick. Ich mache einen Kartoffelsalat, und Pavel kauft die Getränke. Kannst du bitte Brot mitbringen? Eine Decke habe ich auch schon. Wir treffen uns um zwölf im Park. Tschüss!" } ] },
        "items": [ { "type": "mc", "q": "Was soll Hannes mitbringen?", "options": ["Getränke.", "Brot.", "Eine Decke."], "answer": 1, "why": "Malin asks „Kannst du bitte Brot mitbringen?“; the other things are taken care of." } ] },
      { "audio": { "scene": "Nachricht vom Sportverein", "lines": [ { "s": "Trainer", "v": "m1", "t": "Guten Tag, Frau Eklund, hier ist der Turnverein. Das Kindertraining ist diese Woche nicht am Mittwoch. Die Halle ist geschlossen, denn die Heizung ist kaputt. In der Schule ist auch kein Platz. Wir trainieren am Freitag draußen auf dem Sportplatz. Lasse braucht also eine warme Jacke. Bis dann!" } ] },
        "items": [ { "type": "mc", "q": "Wo ist das Training diese Woche?", "options": ["In der Halle.", "In der Schule.", "Auf dem Sportplatz."], "answer": 2, "why": "The hall is closed, so they train „draußen auf dem Sportplatz“." } ] },
      { "audio": { "scene": "Nachricht vom Bruder", "lines": [ { "s": "Vincent", "v": "m2", "t": "Hallo Mareike, hier ist Vincent. Ich habe die Karten für das Handballspiel! Das Spiel beginnt um sieben. Ich hole dich mit dem Auto ab, ich bin um sechs bei dir. Sei bitte pünktlich! Um neun ist das Spiel zu Ende, dann gehen wir noch etwas trinken." } ] },
        "items": [ { "type": "mc", "q": "Wann holt Vincent seine Schwester ab?", "options": ["Um 18 Uhr.", "Um 19 Uhr.", "Um 21 Uhr."], "answer": 0, "why": "He says „ich bin um sechs bei dir“; seven is the start of the match." } ] },
      { "audio": { "scene": "Nachricht von der Musikschule", "lines": [ { "s": "Frau Conradi", "v": "f2", "t": "Guten Tag, Herr Abidi, hier ist die Musikschule Conradi. Sie möchten Gitarre lernen und haben nach dem Preis gefragt. Eine Stunde kostet 28 Euro. Rufen Sie uns bitte zurück? Unsere Nummer ist 6, 0, 3, 5, 2. Wir sind bis 18 Uhr im Büro. Danke!" } ] },
        "items": [ { "type": "mc", "q": "Wie ist die Telefonnummer der Musikschule?", "options": ["6 0 3 2 5", "6 0 3 5 2", "6 3 0 5 2"], "answer": 1, "why": "Frau Conradi says „Unsere Nummer ist 6, 0, 3, 5, 2“." } ] },
      { "audio": { "scene": "Nachricht von einem Kollegen", "lines": [ { "s": "Edgar", "v": "m1", "t": "Hallo Sunita, hier ist Edgar. Ich kann heute Abend leider nicht mit dir laufen gehen. Mein Fuß ist wieder gesund, und das Wetter ist mir egal. Aber ich muss heute bis acht Uhr arbeiten. Laufen wir am Sonntag? Ruf mich bitte an. Bis bald!" } ] },
        "items": [ { "type": "mc", "q": "Warum kommt Edgar heute nicht?", "options": ["Sein Fuß tut weh.", "Das Wetter ist schlecht.", "Er muss arbeiten."], "answer": 2, "why": "The reason is „ich muss heute bis acht Uhr arbeiten“; his foot is fine again." } ] } ] } ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihre Nachbarin Daria Lysenko möchte ihren Sohn im Schwimmverein anmelden. Helfen Sie ihr und schreiben Sie die fünf fehlenden Informationen in das Formular.",
      "story": "Daria Lysenko hat zwei Kinder: Mila ist elf Jahre alt, Maksym ist acht. Die Familie wohnt in Erfurt, Am Mühlbach 5. Maksym möchte schwimmen lernen, er kann es noch nicht. Seine Schwester spielt lieber Tennis. Am Dienstag hat Maksym Musikunterricht, aber am Donnerstag hat er Zeit für den Kurs. Frau Lysenko möchte jeden Monat bezahlen, nicht einmal im Jahr. Ihre E-Mail-Adresse ist d.lysenko@post.example.",
      "fields": [
        { "label": "Familienname des Kindes", "value": "Lysenko" },
        { "label": "Vorname des Kindes", "answer": ["Maksym"] },
        { "label": "Alter", "answer": ["8", "acht", "8 Jahre", "acht Jahre", "8 Jahre alt", "acht Jahre alt"] },
        { "label": "Straße, Hausnummer", "value": "Am Mühlbach 5" },
        { "label": "Wohnort", "answer": ["Erfurt"] },
        { "label": "E-Mail", "value": "d.lysenko@post.example" },
        { "label": "Kurs für Anfänger oder Fortgeschrittene?", "value": "Anfänger" },
        { "label": "Kurstag (Dienstag oder Donnerstag)", "answer": ["Donnerstag", "am Donnerstag", "Do", "Do.", "donnerstags"] },
        { "label": "Zahlung (pro Monat oder pro Jahr)", "answer": ["pro Monat", "Monat", "monatlich", "jeden Monat", "im Monat"] } ] },
    { "prompt": "Sie möchten am Sonntag einen Ausflug machen. Schreiben Sie an Ihren Freund Matteo.",
      "points": ["Was möchten Sie machen?", "Wann und wo treffen Sie sich?", "Was soll Matteo mitbringen?"],
      "model": "Lieber Matteo,\n\nam Sonntag möchte ich an den See fahren und schwimmen. Kommst du mit? Wir treffen uns um zehn Uhr am Bahnhof. Bring bitte etwas zu essen mit.\n\nViele Grüße\nAnjali" } ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Sprechen Sie zu jeder Karte ein bis zwei Sätze. Danach: Buchstabieren Sie bitte Ihren Vornamen. Wie ist Ihre Handynummer?",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Mein Name ist …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich lebe jetzt in …", "Meine Muttersprache ist …", "Ich arbeite als …", "Mein Hobby ist …", "Meine Handynummer ist …"],
      "model": "Hallo, mein Name ist Rafael Teixeira. Ich bin 27 Jahre alt. Ich komme aus Brasilien und lebe jetzt in Erfurt. Meine Muttersprache ist Portugiesisch. Ich spreche auch Spanisch und lerne Deutsch. Ich arbeite als Kellner. Mein Hobby ist Fußball, ich spiele jeden Samstag.\nMein Vorname ist Rafael: R – A – F – A – E – L. Meine Handynummer ist null – eins – sieben – eins – drei – neun – zwei – null – null – zwei – vier." },
    { "prompt": "Fragen Sie und antworten Sie. Stellen Sie zu jeder Karte eine Frage zum Thema und geben Sie auch eine Antwort.",
      "themes": [
        { "title": "Freizeit", "points": ["Wochenende", "Kino", "Freunde", "Musik", "Buch", "Fußball"] },
        { "title": "Reisen", "points": ["Zug", "Sommer", "Hotel", "Meer", "Koffer", "Fotos"] } ],
      "phrases": ["Was machst du am …?", "Hörst du gern …?", "Wie oft …?", "Fährst du gern …?", "Am liebsten …", "Einmal pro Woche.", "Und du?"],
      "model": "A: Was machst du am Wochenende? \n B: Ich treffe meine Freunde und schlafe lange. \n A: Welche Musik hörst du gern? \n B: Ich höre gern Popmusik. \n A: Gehst du oft ins Kino? \n B: Nein, nur einmal im Monat. \n A: Wohin fährst du im Sommer? \n B: Ich fahre ans Meer, nach Italien. \n A: Fährst du gern mit dem Zug? \n B: Ja, das ist bequem." },
    { "prompt": "Formulieren Sie zu jeder Karte eine Bitte und reagieren Sie auf die Bitte.",
      "cards": ["ein Ball", "ein Foto (von uns)", "die Speisekarte", "ein Handtuch", "das Fahrrad (reparieren)", "der Fernseher (zu laut)"],
      "phrases": ["Kannst du mir bitte … geben?", "Können Sie bitte … machen?", "Bringen Sie mir bitte …", "Klar, kein Problem.", "Einen Moment, bitte.", "Das geht leider nicht."],
      "model": "A: Können Sie bitte ein Foto von uns machen? \n B: Ja, gern. Bitte lachen! \n A: Bringen Sie mir bitte die Speisekarte. \n B: Einen Moment, bitte. \n A: Kannst du mir ein Handtuch geben? \n B: Klar, hier bitte. \n A: Kannst du bitte mein Fahrrad reparieren? \n B: Das geht leider nicht. Ich habe heute keine Zeit." } ] }
});
