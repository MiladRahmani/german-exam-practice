registerTest({
  "id": "a1-01", "level": "A1", "format": "A1",
  "title": "Ankommen in Deutschland",
  "summary": "Language school, registration office, first flat, new colleagues and getting around a new town",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Liebe Olena,\n\nwie geht es dir? Ich wohne jetzt seit drei Wochen in Kassel. Meine Wohnung ist klein, aber sehr hell. Vormittags lerne ich Deutsch, am Nachmittag arbeite ich in einem Café. Am Samstag habe ich frei. Möchtest du mich besuchen? Die Fahrkarte kostet nur 19 Euro. Dein Zug kommt um 11 Uhr an und ich hole dich am Bahnhof ab.\n\nViele Grüße\nMarta" } ],
        "items": [
          { "type": "rf", "q": "Marta arbeitet am Vormittag.", "answer": false, "why": "In the morning she learns German; she works „am Nachmittag“." },
          { "type": "rf", "q": "Marta kommt zum Bahnhof.", "answer": true, "why": "She writes „ich hole dich am Bahnhof ab“." }
        ] },
      { "texts": [ { "body": "Lieber Herr Tadesse,\n\nwillkommen im Haus Gartenweg 8! Den Schlüssel bekommen Sie am Donnerstag um 16 Uhr von mir. Am Freitag bin ich leider nicht da. Die Waschmaschine ist im Keller. Sie können dort jeden Tag von 8 bis 20 Uhr waschen. Bitte schreiben Sie noch Ihren Namen an den Briefkasten. Haben Sie Fragen? Dann rufen Sie mich bitte an.\n\nFreundliche Grüße\nPetra Vogt" } ],
        "items": [
          { "type": "rf", "q": "Herr Tadesse bekommt den Schlüssel am Freitag.", "answer": false, "why": "He gets the key „am Donnerstag um 16 Uhr“; on Friday Frau Vogt is away." },
          { "type": "rf", "q": "Herr Tadesse darf um 19 Uhr waschen.", "answer": true, "why": "Washing is allowed „von 8 bis 20 Uhr“." },
          { "type": "rf", "q": "Frau Vogt schreibt den Namen an den Briefkasten.", "answer": false, "why": "He must do it himself: „Bitte schreiben Sie noch Ihren Namen an den Briefkasten“." }
        ] }
    ] },
    { "blocks": [
      { "texts": [
          { "title": "Sprachstudio Linde", "body": "Deutsch A1 und A2 in kleinen Gruppen. Montag bis Donnerstag, 18.30 bis 20.00 Uhr. Der Test am ersten Tag ist kostenlos." },
          { "title": "Lernhaus Mitte", "body": "Deutsch für Anfänger: Montag bis Freitag, 9 bis 12 Uhr. Am Abend: Englisch und Spanisch für alle." } ],
        "items": [ { "type": "mc", "q": "Sie arbeiten bis 17 Uhr und möchten danach Deutsch lernen.", "options": ["Sprachstudio Linde", "Lernhaus Mitte"], "answer": 0, "why": "Only Linde has German „18.30 bis 20.00 Uhr“; Lernhaus Mitte offers German only in the morning." } ] },
      { "texts": [
          { "title": "Zimmer bei Familie Horn", "body": "Schönes Zimmer mit Bett und Schrank, 290 Euro im Monat. Sie bleiben mindestens ein Jahr. Bitte keine Haustiere." },
          { "title": "Gästehaus Sonnenhof", "body": "Neu in der Stadt? Zimmer für eine bis acht Wochen. Eine Woche kostet 80 Euro. Küche und Bad für alle Gäste." } ],
        "items": [ { "type": "mc", "q": "Sie brauchen für einen Monat ein Zimmer.", "options": ["Zimmer bei Familie Horn", "Gästehaus Sonnenhof"], "answer": 1, "why": "Sonnenhof rents „für eine bis acht Wochen“; Familie Horn wants „mindestens ein Jahr“." } ] },
      { "texts": [
          { "title": "Praxis Dr. Behrens", "body": "Zahnarzt für Kinder und Erwachsene. Wir kontrollieren Ihre Zähne. Montag bis Freitag von 8 bis 16 Uhr. Wir sprechen auch Englisch." },
          { "title": "Praxis Dr. Sommer", "body": "Kinderärztin. Husten, Fieber, Bauchschmerzen? Wir helfen Ihrem Kind. Montag bis Freitag von 9 bis 15 Uhr." } ],
        "items": [ { "type": "mc", "q": "Ihre Tochter ist vier Jahre alt. Sie hat Fieber.", "options": ["Praxis Dr. Behrens", "Praxis Dr. Sommer"], "answer": 1, "why": "Dr. Sommer is a „Kinderärztin“ and treats „Fieber“; Dr. Behrens is a dentist." } ] },
      { "texts": [
          { "title": "Kiosk am Rathaus", "body": "Zeitungen, Getränke, Briefmarken. Neu: Bei uns können Sie auch Pakete abgeben! Jeden Tag geöffnet von 7 bis 20 Uhr." },
          { "title": "Postladen Weber", "body": "Briefe und Pakete in alle Länder. Montag bis Freitag 8 bis 18 Uhr, Samstag 9 bis 12 Uhr." } ],
        "items": [ { "type": "mc", "q": "Es ist Samstag, 15 Uhr. Sie möchten heute noch ein Paket schicken.", "options": ["Kiosk am Rathaus", "Postladen Weber"], "answer": 0, "why": "The kiosk takes parcels and is open „jeden Tag … von 7 bis 20 Uhr“; Weber closes on Saturday at 12." } ] },
      { "texts": [
          { "title": "Restaurant Vier Länder", "body": "Unser Koch kocht für Sie Essen aus Italien, Syrien, Polen und Vietnam. Dienstag bis Sonntag ab 17 Uhr." },
          { "title": "Treffpunkt Nordstadt", "body": "Jeden Mittwoch kochen hier Menschen aus vielen Ländern zusammen. Kommen Sie auch und lernen Sie neue Leute kennen!" } ],
        "items": [ { "type": "mc", "q": "Sie möchten mit anderen Leuten kochen.", "options": ["Restaurant Vier Länder", "Treffpunkt Nordstadt"], "answer": 1, "why": "At the Treffpunkt people „kochen hier … zusammen“; in the restaurant the chef cooks for the guests." } ] }
    ] },
    { "blocks": [
      { "texts": [ { "title": "In der Sprachschule", "body": "Achtung! Der Kurs A1 von Frau Stein ist heute nicht in Raum 5. Bitte gehen Sie in Raum 12 im zweiten Stock." } ],
        "items": [ { "type": "rf", "q": "Der Kurs von Frau Stein hat heute einen anderen Raum.", "answer": true, "why": "The course is „nicht in Raum 5“ but in „Raum 12“." } ] },
      { "texts": [ { "title": "Im Bürgerbüro", "body": "Montag und Dienstag: Sie können ohne Termin kommen. Mittwoch bis Freitag: nur mit Termin. Termine bekommen Sie am Telefon oder im Internet." } ],
        "items": [ { "type": "rf", "q": "Am Donnerstag brauchen Sie einen Termin.", "answer": true, "why": "From Wednesday to Friday it is „nur mit Termin“." } ] },
      { "texts": [ { "title": "An der Tür der Bank", "body": "Unser Geldautomat ist heute kaputt. Bitte kommen Sie in die Bank. Wir geben Ihnen Ihr Geld gern an der Kasse. Geöffnet bis 16 Uhr." } ],
        "items": [ { "type": "rf", "q": "In dieser Bank bekommt man heute kein Geld.", "answer": false, "why": "Only the machine is broken; you get money „an der Kasse“." } ] },
      { "texts": [ { "title": "In der Bibliothek", "body": "Sie möchten Bücher mit nach Hause nehmen? Dann brauchen Sie eine Karte. Kinder bezahlen nichts, Erwachsene bezahlen 15 Euro im Jahr." } ],
        "items": [ { "type": "rf", "q": "Die Karte ist für alle kostenlos.", "answer": false, "why": "It is free only for children: „Erwachsene bezahlen 15 Euro im Jahr“." } ] },
      { "texts": [ { "title": "Im Haus", "body": "Liebe Mieter, bitte stellen Sie keine Fahrräder in den Flur! Im Hof ist genug Platz. Vielen Dank! Ihr Hausmeister" } ],
        "items": [ { "type": "rf", "q": "Das Fahrrad kann im Flur stehen.", "answer": false, "why": "The sign says „keine Fahrräder in den Flur“; bikes belong in the yard." } ] }
    ] }
  ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Am Telefon mit der Sprachschule", "lines": [
          { "s": "Frau Keller", "v": "f1", "t": "Sprachschule am Markt, guten Tag." },
          { "s": "Herr Amiri", "v": "m1", "t": "Guten Tag. Ich möchte Deutsch lernen. Haben Sie noch einen Platz im Kurs A1?" },
          { "s": "Frau Keller", "v": "f1", "t": "Der Kurs am Montag ist leider voll. Aber am Mittwoch beginnt noch ein Kurs. Da ist ein Platz frei." },
          { "s": "Herr Amiri", "v": "m1", "t": "Sehr gut, den nehme ich." },
          { "s": "Frau Keller", "v": "f1", "t": "Dann kommen Sie bitte heute ins Büro. Am Freitag haben wir zu." } ] },
        "items": [ { "type": "mc", "q": "Wann fängt der Kurs von Herrn Amiri an?", "options": ["Am Montag", "Am Mittwoch", "Am Freitag"], "answer": 1, "why": "Monday is full; „am Mittwoch beginnt noch ein Kurs“ and he takes it." } ] },
      { "audio": { "scene": "Im Rathaus", "lines": [
          { "s": "Frau Costa", "v": "f2", "t": "Entschuldigung, ich bin neu hier und möchte meine Adresse anmelden. Ist das hier in Zimmer 4?" },
          { "s": "Mitarbeiter", "v": "m2", "t": "Nein, hier bezahlen Sie nur. Für die Anmeldung gehen Sie bitte in Zimmer 40." },
          { "s": "Frau Costa", "v": "f2", "t": "Zimmer 14?" },
          { "s": "Mitarbeiter", "v": "m2", "t": "Nein, 40. Das ist im vierten Stock. Der Aufzug ist dort links." },
          { "s": "Frau Costa", "v": "f2", "t": "Vielen Dank!" } ] },
        "items": [ { "type": "mc", "q": "Wohin muss Frau Costa gehen?", "options": ["In Zimmer 4", "In Zimmer 14", "In Zimmer 40"], "answer": 2, "why": "The clerk corrects her: „Nein, 40. Das ist im vierten Stock“." } ] },
      { "audio": { "scene": "Im Möbelgeschäft", "lines": [
          { "s": "Lin", "v": "f1", "t": "Schau mal, Karim, der Tisch ist schön. Den möchte ich für meine Küche." },
          { "s": "Karim", "v": "m1", "t": "Aber er kostet 200 Euro! Und du hast doch schon einen Tisch." },
          { "s": "Lin", "v": "f1", "t": "Ja, du hast recht. Stühle habe ich auch. Aber abends ist es in der Küche immer dunkel." },
          { "s": "Karim", "v": "m1", "t": "Dann nimm doch die Lampe hier. Sie kostet nur 25 Euro." },
          { "s": "Lin", "v": "f1", "t": "Gute Idee, die kaufe ich." } ] },
        "items": [ { "type": "mc", "q": "Was kauft Lin?", "options": ["Eine Lampe", "Einen Tisch", "Zwei Stühle"], "answer": 0, "why": "Karim suggests „die Lampe“ and Lin says „die kaufe ich“." } ] },
      { "audio": { "scene": "In der Firma", "lines": [
          { "s": "Frau Brandt", "v": "f2", "t": "Guten Morgen! Sie sind der neue Kollege, richtig? Ich bin Heike Brandt." },
          { "s": "Pavel", "v": "m2", "t": "Freut mich. Ich heiße Pavel Novotny." },
          { "s": "Frau Brandt", "v": "f2", "t": "Kommen Sie aus Polen?" },
          { "s": "Pavel", "v": "m2", "t": "Nein, meine Frau kommt aus Polen. Ich komme aus Tschechien." },
          { "s": "Frau Brandt", "v": "f2", "t": "Ach, schön! Mein Mann und ich fahren im Sommer immer nach Österreich. Tschechien kenne ich leider noch nicht." } ] },
        "items": [ { "type": "mc", "q": "Woher kommt Pavel?", "options": ["Aus Polen", "Aus Tschechien", "Aus Österreich"], "answer": 1, "why": "He says „Ich komme aus Tschechien“; his wife is from Poland." } ] },
      { "audio": { "scene": "Am Schalter", "lines": [
          { "s": "Kundin", "v": "f1", "t": "Guten Tag, ich brauche eine Monatskarte für den Bus." },
          { "s": "Verkäufer", "v": "m1", "t": "Für die ganze Stadt? Die kostet 58 Euro." },
          { "s": "Kundin", "v": "f1", "t": "Oh, das ist viel! Ich bin Schülerin an der Sprachschule." },
          { "s": "Verkäufer", "v": "m1", "t": "Schüler bezahlen 39 Euro und Kinder 19 Euro. Haben Sie einen Schülerausweis?" },
          { "s": "Kundin", "v": "f1", "t": "Nein, den bekomme ich erst nächste Woche." },
          { "s": "Verkäufer", "v": "m1", "t": "Dann bezahlen Sie heute leider den normalen Preis." },
          { "s": "Kundin", "v": "f1", "t": "Na gut." } ] },
        "items": [ { "type": "mc", "q": "Wie viel bezahlt die Frau heute?", "options": ["19 Euro", "39 Euro", "58 Euro"], "answer": 2, "why": "Without the pass she pays „den normalen Preis“, which is „58 Euro“." } ] },
      { "audio": { "scene": "Nach dem Deutschkurs", "lines": [
          { "s": "Samira", "v": "f2", "t": "Du, Diego, wir lernen heute zusammen, oder? Kannst du um 17 Uhr?" },
          { "s": "Diego", "v": "m2", "t": "Hm, ich muss noch einkaufen. Geht es auch um 18 Uhr?" },
          { "s": "Samira", "v": "f2", "t": "Nein, um 18 Uhr 30 gehe ich zum Sport. Das ist zu spät." },
          { "s": "Diego", "v": "m2", "t": "Okay, dann kaufe ich morgen ein. Also um fünf bei dir?" },
          { "s": "Samira", "v": "f2", "t": "Ja, super! Bis später!" } ] },
        "items": [ { "type": "mc", "q": "Wann treffen sich Samira und Diego?", "options": ["Um 17 Uhr", "Um 18 Uhr", "Um 18 Uhr 30"], "answer": 0, "why": "Diego agrees to „um fünf bei dir“, which is 17 Uhr." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Am Flughafen", "lines": [
          { "s": "Ansage", "v": "f1", "t": "Willkommen am Flughafen! Eine Information für alle Gäste aus Istanbul: Ihre Koffer kommen heute nicht auf Band 3 an. Bitte gehen Sie zu Band 7. Band 7 finden Sie rechts neben dem Ausgang." } ] },
        "items": [ { "type": "rf", "q": "Die Gäste aus Istanbul bekommen ihre Koffer an Band 3.", "answer": false, "why": "The cases are „nicht auf Band 3“; passengers must go „zu Band 7“." } ] },
      { "audio": { "scene": "In der Straßenbahn", "lines": [
          { "s": "Ansage", "v": "m1", "t": "Liebe Fahrgäste, diese Straßenbahn fährt heute nur bis zum Rathaus. Bitte steigen Sie dort alle aus. Sie möchten weiter zum Krankenhaus? Dann nehmen Sie bitte den Bus vor dem Rathaus." } ] },
        "items": [ { "type": "rf", "q": "Zum Krankenhaus fährt man heute mit dem Bus weiter.", "answer": true, "why": "For the hospital: „nehmen Sie bitte den Bus vor dem Rathaus“." } ] },
      { "audio": { "scene": "Im Bürgerbüro", "lines": [
          { "s": "Ansage", "v": "f2", "t": "Guten Tag, meine Damen und Herren. Unser Büro schließt heute schon um 13 Uhr. Haben Sie eine Nummer? Dann warten Sie bitte, wir helfen Ihnen noch. Neue Nummern gibt es erst morgen ab 8 Uhr." } ] },
        "items": [ { "type": "rf", "q": "Man kann heute noch eine Nummer bekommen.", "answer": false, "why": "New numbers are available only „morgen ab 8 Uhr“." } ] },
      { "audio": { "scene": "In der Sprachschule", "lines": [
          { "s": "Ansage", "v": "m2", "t": "Liebe Schülerinnen und Schüler, heute Abend machen wir ein kleines Fest für alle neuen Kurse. Wir beginnen um 19 Uhr im Garten. Essen haben wir genug. Bitte bringen Sie nur etwas zu trinken mit." } ] },
        "items": [ { "type": "rf", "q": "Die Schüler sollen Getränke mitbringen.", "answer": true, "why": "They should bring „etwas zu trinken“; there is enough food." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Am Telefon: Nachricht von der Sprachschule", "lines": [
          { "s": "Frau Keller", "v": "f1", "t": "Guten Tag, Herr Amiri, hier ist Keller von der Sprachschule. Sie haben gestern das Formular abgegeben und auch schon bezahlt, danke! Aber Ihr Foto fehlt noch. Bitte bringen Sie es morgen mit. Das Buch bekommen Sie dann von uns." } ] },
        "items": [ { "type": "mc", "q": "Was soll Herr Amiri mitbringen?", "options": ["Das Buch", "Ein Foto", "Das Formular"], "answer": 1, "why": "Frau Keller says „Ihr Foto fehlt noch. Bitte bringen Sie es morgen mit“." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einem Freund", "lines": [
          { "s": "Jonas", "v": "m1", "t": "Hallo Amina, hier ist Jonas. Ich helfe dir morgen gern beim Umzug. Mein Auto ist leider kaputt, aber mein Bruder kommt mit seinem Auto. Ich fahre mit dem Fahrrad zu dir. Wir sind um neun Uhr da. Bis morgen!" } ] },
        "items": [ { "type": "mc", "q": "Wie kommt Jonas zu Amina?", "options": ["Mit dem Auto", "Mit dem Bus", "Mit dem Fahrrad"], "answer": 2, "why": "Jonas says „Ich fahre mit dem Fahrrad zu dir“; only his brother takes the car." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einer Arztpraxis", "lines": [
          { "s": "Praxis", "v": "f2", "t": "Guten Tag, Frau Rossi, hier ist die Praxis Doktor Lang. Sie haben am Dienstag um 10 Uhr einen Termin. Da ist die Ärztin leider nicht da. Können Sie am Donnerstag um 10 Uhr kommen? Bitte rufen Sie uns heute noch an." } ] },
        "items": [ { "type": "mc", "q": "Warum ruft die Praxis an?", "options": ["Frau Rossi soll an einem anderen Tag kommen.", "Frau Rossi soll zu einer anderen Uhrzeit kommen.", "Frau Rossi soll in eine andere Praxis gehen."], "answer": 0, "why": "The day changes from „Dienstag“ to „Donnerstag“; the time stays 10 Uhr." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht vom Vermieter", "lines": [
          { "s": "Herr Pohl", "v": "m2", "t": "Hallo Frau Mensah, Pohl hier. Sie möchten ja die Wohnung in der Rosenstraße sehen. Wir treffen uns heute um 18 Uhr. Bitte kommen Sie nicht direkt zum Haus, dort kann man nicht parken. Ich warte vor der Apotheke. Die Schule ist gleich daneben." } ] },
        "items": [ { "type": "mc", "q": "Wo treffen sich Herr Pohl und Frau Mensah?", "options": ["Vor dem Haus", "Vor der Schule", "Vor der Apotheke"], "answer": 2, "why": "He says „Ich warte vor der Apotheke“ and not at the house." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einer Kollegin", "lines": [
          { "s": "Heike", "v": "f2", "t": "Hallo Pavel, hier ist Heike aus dem Büro. Am Freitag gehen wir nach der Arbeit zusammen essen. Kommst du auch? Das Restaurant heißt Zur Brücke. Ich möchte einen Tisch reservieren. Sag mir bitte bis Mittwoch Bescheid! Meine Nummer ist 4 4 1, 2 9 7." } ] },
        "items": [ { "type": "mc", "q": "Was möchte Heike wissen?", "options": ["Kommt Pavel mit?", "Wie heißt das Restaurant?", "Wie ist Pavels Nummer?"], "answer": 0, "why": "She asks „Kommst du auch?“ and gives the restaurant and her own number herself." } ] }
    ] }
  ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihre Freundin Mina Hosseini möchte einen Deutschkurs machen. Helfen Sie ihr und schreiben Sie die fünf fehlenden Informationen in das Formular.",
      "story": "Mina Hosseini kommt aus dem Iran und wohnt seit Mai in Göttingen, im Lerchenweg 17. Sie ist 29 Jahre alt und arbeitet als Köchin. Sie spricht Persisch und Englisch. Sie arbeitet immer am Vormittag und möchte deshalb am Abend Deutsch lernen. Mina bezahlt den Kurs mit Karte.",
      "fields": [
        { "label": "Familienname", "value": "Hosseini" },
        { "label": "Vorname", "answer": ["Mina"] },
        { "label": "Straße, Hausnummer", "value": "Lerchenweg 17" },
        { "label": "Wohnort", "answer": ["Göttingen", "Goettingen"] },
        { "label": "Beruf", "answer": ["Köchin", "Koechin"] },
        { "label": "Kurszeit (Vormittag / Nachmittag / Abend)", "answer": ["Abend", "am Abend", "abends"] },
        { "label": "Zahlung (bar / Karte)", "answer": ["Karte", "mit Karte", "mit der Karte"] }
      ] },
    { "prompt": "Sie sind neu in Bremen und möchten einen Deutschkurs machen. Schreiben Sie eine E-Mail an die Sprachschule.",
      "points": ["Warum schreiben Sie?", "Wann haben Sie Zeit?", "Preis?"],
      "model": "Sehr geehrte Damen und Herren,\n\nich wohne jetzt in Bremen und möchte einen Deutschkurs machen. Ich arbeite bis 16 Uhr und habe nur am Abend Zeit. Wie viel kostet der Kurs?\n\nMit freundlichen Grüßen\nMaria Santos" }
  ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Danach: Buchstabieren Sie bitte Ihren Familiennamen. Sagen Sie bitte Ihre Telefonnummer.",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Ich heiße …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich wohne in …", "Ich spreche … und ein bisschen Deutsch.", "Ich bin … von Beruf.", "In meiner Freizeit … ich gern."],
      "model": "Guten Tag! Ich heiße Maria Santos. Ich bin 31 Jahre alt. Ich komme aus Brasilien und wohne jetzt in Bremen. Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch. Ich bin Krankenschwester von Beruf. In meiner Freizeit tanze ich gern.\nMein Familienname ist Santos: S – A – N – T – O – S.\nMeine Telefonnummer ist 0171 39200 18." },
    { "prompt": "Nehmen Sie eine Karte. Stellen Sie eine Frage mit dem Wort. Ihr Partner oder Ihre Partnerin antwortet. Dann tauschen Sie.",
      "themes": [
        { "title": "Thema: Deutsch lernen", "points": ["Kurs", "Lehrerin", "Buch", "Hausaufgaben", "Wörter", "Pause"] },
        { "title": "Thema: Familie", "points": ["Geschwister", "Kinder", "Eltern", "Wochenende", "Geburtstag", "wohnen"] }
      ],
      "phrases": ["Wann beginnt …?", "Wie heißt …?", "Hast du …? / Haben Sie …?", "Wo wohnen …?", "Ja, ich habe …", "Nein, ich habe kein(e) …"],
      "model": "A: Wann beginnt dein Kurs?\nB: Mein Kurs beginnt um neun Uhr.\nB: Machst du jeden Tag Hausaufgaben?\nA: Ja, ich mache sie immer am Abend.\nA: Hast du Geschwister?\nB: Ja, ich habe zwei Schwestern.\nB: Wo wohnen deine Eltern?\nA: Meine Eltern wohnen in Portugal." },
    { "prompt": "Nehmen Sie eine Karte. Formulieren Sie eine Bitte. Ihr Partner oder Ihre Partnerin reagiert. Dann tauschen Sie.",
      "cards": ["Stift", "Wörterbuch", "Fenster", "Formular", "langsam sprechen", "Stadtplan"],
      "phrases": ["Kannst du mir bitte … geben?", "Können Sie bitte …?", "Ja, gern. Hier, bitte.", "Natürlich, kein Problem.", "Tut mir leid, das geht nicht."],
      "model": "A: Kannst du mir bitte einen Stift geben?\nB: Ja, gern. Hier, bitte.\nB: Können Sie bitte das Fenster zumachen? Mir ist kalt.\nA: Natürlich, kein Problem.\nA: Sprechen Sie bitte langsam! Ich verstehe Sie nicht gut.\nB: Oh, Entschuldigung! Ich spreche jetzt langsam.\nB: Haben Sie einen Stadtplan für mich?\nA: Tut mir leid, ich habe keinen Stadtplan." }
  ] }
});
