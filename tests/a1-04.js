registerTest({
  "id": "a1-04", "level": "A1", "format": "A1",
  "title": "Reisen mit Bus und Bahn",
  "summary": "Stations, tickets, delays, hotels, day trips, weekend plans and the way to work",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Liebe Tante Ulla,\n\nam Freitag komme ich zu dir nach Rostock. Ich fahre nicht mit dem Zug, denn der Bus ist billiger. Er kommt um 17.40 Uhr am Hauptbahnhof an. Du musst mich nicht abholen, ich nehme die Straßenbahn. Am Samstag möchte ich gern ans Meer fahren. Hast du Zeit und Lust? Am Sonntagabend muss ich leider schon zurück.\n\nBis bald!\nDein Finn" } ],
        "items": [
          { "type": "rf", "q": "Finn fährt mit dem Bus nach Rostock.", "answer": true, "why": "He does not take the train „denn der Bus ist billiger“." },
          { "type": "rf", "q": "Tante Ulla soll Finn am Hauptbahnhof abholen.", "answer": false, "why": "He writes „Du musst mich nicht abholen, ich nehme die Straßenbahn“." }
        ] },
      { "texts": [ { "body": "Liebe Kolleginnen und Kollegen,\n\nam 9. September machen wir unseren Ausflug nach Bamberg. Wir treffen uns um 8.15 Uhr am Bahnhof vor der Information. Der Zug fährt um 8.32 Uhr. Die Fahrkarten habe ich schon gekauft. In Bamberg machen wir zuerst eine Stadtführung, danach gehen wir essen. Das Essen bezahlt bitte jeder selbst. Um 19 Uhr sind wir wieder hier.\n\nViele Grüße\nAnke Scholz" } ],
        "items": [
          { "type": "rf", "q": "Die Kollegen treffen sich um 8.32 Uhr.", "answer": false, "why": "They meet „um 8.15 Uhr“; the train leaves at 8.32." },
          { "type": "rf", "q": "Die Kollegen müssen noch Fahrkarten kaufen.", "answer": false, "why": "Anke writes „Die Fahrkarten habe ich schon gekauft“." },
          { "type": "rf", "q": "Vor dem Essen besichtigen die Kollegen die Stadt.", "answer": true, "why": "First there is „eine Stadtführung, danach gehen wir essen“." }
        ] }
    ] },
    { "blocks": [
      { "texts": [
          { "title": "Hotel Am Gleis", "body": "Direkt am Bahnhof. Einzelzimmer ab 59 Euro mit Frühstück. Unsere Rezeption ist Tag und Nacht für Sie offen." },
          { "title": "Pension Waldblick", "body": "Ruhige Zimmer im Wald, 10 Kilometer vom Bahnhof. Einzelzimmer 45 Euro. Bitte kommen Sie zwischen 14 und 20 Uhr an." } ],
        "items": [ { "type": "mc", "q": "Ihr Zug kommt um 23.30 Uhr an. Sie brauchen ein Zimmer.", "options": ["Hotel Am Gleis", "Pension Waldblick"], "answer": 0, "why": "The hotel reception is open „Tag und Nacht“; at the Pension you must arrive by 20 Uhr." } ] },
      { "texts": [
          { "title": "Radverleih Speiche", "body": "Fahrräder für Erwachsene und Kinder: 12 Euro am Tag. Von April bis Oktober, direkt am See. Helme sind kostenlos." },
          { "title": "Werkstatt Radprofi", "body": "Ihr Fahrrad ist kaputt? Wir reparieren es in 24 Stunden. Wir verkaufen auch neue Räder ab 300 Euro." } ],
        "items": [ { "type": "mc", "q": "Sie sind im Mai im Urlaub und möchten einen Tag Fahrrad fahren.", "options": ["Radverleih Speiche", "Werkstatt Radprofi"], "answer": 0, "why": "Speiche rents bikes for „12 Euro am Tag“ from April; Radprofi only repairs and sells." } ] },
      { "texts": [
          { "title": "Stadtrundfahrt Panorama", "body": "Sehen Sie die Stadt aus dem Bus! Zwei Stunden, 18 Euro. Informationen auf Englisch und Französisch. Abfahrt täglich um 14 Uhr." },
          { "title": "Stadtführung zu Fuß", "body": "Mit Frau Adler durch die Altstadt. Drei Stunden, 10 Euro, auf Deutsch oder Englisch. Bitte tragen Sie gute Schuhe." } ],
        "items": [ { "type": "mc", "q": "Ihr Vater möchte die Stadt sehen, aber er kann nicht lange laufen.", "options": ["Stadtrundfahrt Panorama", "Stadtführung zu Fuß"], "answer": 0, "why": "On the Panorama tour you see the city „aus dem Bus“; the other is a three-hour walk." } ] },
      { "texts": [
          { "title": "Ticket Solo", "body": "Eine Person fährt einen Tag mit allen Bussen und Bahnen in der Stadt. Preis: 8 Euro. Gültig ab 9 Uhr." },
          { "title": "Ticket Plus", "body": "Bis zu fünf Personen fahren zusammen einen Tag mit Bus und Bahn. Preis: 19 Euro. Gültig den ganzen Tag." } ],
        "items": [ { "type": "mc", "q": "Sie und drei Freunde möchten einen Tag zusammen durch die Stadt fahren. Es soll billig sein.", "options": ["Ticket Solo", "Ticket Plus"], "answer": 1, "why": "Ticket Plus covers „bis zu fünf Personen“ for 19 Euro; four Solo tickets cost 32 Euro." } ] },
      { "texts": [
          { "title": "Reisebüro Südwind", "body": "Flüge und Hotels in Spanien, Italien und Griechenland. Eine Woche am Meer schon ab 399 Euro. Wir beraten Sie gern." },
          { "title": "Busreisen Vogel", "body": "Jeden Samstag Ausflüge in die Berge und an den See. Um 7 Uhr los, um 20 Uhr zurück. Ab 25 Euro." } ],
        "items": [ { "type": "mc", "q": "Sie möchten nur einen Tag wegfahren.", "options": ["Reisebüro Südwind", "Busreisen Vogel"], "answer": 1, "why": "Vogel offers day trips, „um 7 Uhr los, um 20 Uhr zurück“; Südwind sells one-week holidays." } ] }
    ] },
    { "blocks": [
      { "texts": [ { "title": "An der Haltestelle", "body": "Achtung! Vom 2. bis 6. Mai hält der Bus 14 hier nicht. Bitte gehen Sie zur Haltestelle Stadtpark (200 Meter)." } ],
        "items": [ { "type": "rf", "q": "Am 4. Mai können Sie hier in den Bus 14 einsteigen.", "answer": false, "why": "„Vom 2. bis 6. Mai“ bus 14 does not stop here." } ] },
      { "texts": [ { "title": "Am Fahrkartenautomaten", "body": "Dieser Automat nimmt nur Münzen und Karten. Sie möchten mit Scheinen bezahlen? Dann gehen Sie bitte zum Schalter in der Halle." } ],
        "items": [ { "type": "rf", "q": "Sie haben nur einen 20-Euro-Schein. Sie müssen zum Schalter gehen.", "answer": true, "why": "The machine takes no notes; for „Scheine“ you go „zum Schalter“." } ] },
      { "texts": [ { "title": "Im Zug", "body": "In diesem Wagen ist Ruhe. Bitte telefonieren Sie hier nicht und hören Sie keine laute Musik. Telefonieren können Sie in Wagen 6." } ],
        "items": [ { "type": "rf", "q": "Hier darf man mit dem Handy telefonieren.", "answer": false, "why": "The sign says „telefonieren Sie hier nicht“; that is allowed in carriage 6." } ] },
      { "texts": [ { "title": "Im Hotel", "body": "Liebe Gäste, Frühstück gibt es von 6.30 bis 10 Uhr. Sie müssen früher los? Sagen Sie es uns am Abend, wir machen Ihnen Brote." } ],
        "items": [ { "type": "rf", "q": "Gäste können auch vor 6.30 Uhr etwas zu essen bekommen.", "answer": true, "why": "For guests who leave earlier: „wir machen Ihnen Brote“." } ] },
      { "texts": [ { "title": "Am Bahnhof", "body": "Koffer zu schwer? In Halle B finden Sie Schließfächer. Ein kleines Fach kostet 4 Euro, ein großes Fach 6 Euro am Tag." } ],
        "items": [ { "type": "rf", "q": "Für vier Euro bekommt man einen Tag lang ein kleines Fach.", "answer": true, "why": "„Ein kleines Fach kostet 4 Euro“ per day." } ] }
    ] }
  ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Am Bahnhof", "lines": [
          { "s": "Reisende", "v": "f1", "t": "Entschuldigung, fährt der Zug nach Ulm hier von Gleis 3?" },
          { "s": "Bahnmitarbeiter", "v": "m1", "t": "Normalerweise ja, aber heute fährt er von Gleis 8." },
          { "s": "Reisende", "v": "f1", "t": "Oh! Und wo ist das?" },
          { "s": "Bahnmitarbeiter", "v": "m1", "t": "Gehen Sie hier die Treppe runter und dann links, an Gleis 5 vorbei. Sie haben noch zehn Minuten." },
          { "s": "Reisende", "v": "f1", "t": "Vielen Dank!" } ] },
        "items": [ { "type": "mc", "q": "Wo fährt der Zug nach Ulm heute ab?", "options": ["Von Gleis 8", "Von Gleis 5", "Von Gleis 3"], "answer": 0, "why": "Normally platform 3, „aber heute fährt er von Gleis 8“." } ] },
      { "audio": { "scene": "Im Büro", "lines": [
          { "s": "Theo", "v": "m2", "t": "Guten Morgen, Carla! Ist dein Auto wieder da?" },
          { "s": "Carla", "v": "f2", "t": "Nein, es ist noch in der Werkstatt." },
          { "s": "Theo", "v": "m2", "t": "Und wie kommst du jetzt zur Arbeit? Mit dem Bus?" },
          { "s": "Carla", "v": "f2", "t": "Nein, der ist immer so voll. Ich nehme jetzt das Fahrrad. Das dauert nur zwanzig Minuten und ist gesund." },
          { "s": "Theo", "v": "m2", "t": "Super! Das mache ich auch bald." } ] },
        "items": [ { "type": "mc", "q": "Wie kommt Carla jetzt zur Arbeit?", "options": ["Mit dem Auto", "Mit dem Bus", "Mit dem Fahrrad"], "answer": 2, "why": "Her car is in the garage and the bus is full: „Ich nehme jetzt das Fahrrad“." } ] },
      { "audio": { "scene": "Am Telefon", "lines": [
          { "s": "Bruno", "v": "m1", "t": "Hallo Mia, ich sitze im Zug. Wir haben leider Verspätung." },
          { "s": "Mia", "v": "f1", "t": "Oh nein! Du kommst also nicht um 15 Uhr 10 an?" },
          { "s": "Bruno", "v": "m1", "t": "Nein, erst um 15 Uhr 40. Holst du mich trotzdem ab?" },
          { "s": "Mia", "v": "f1", "t": "Ja, klar. Ich muss aber um 16 Uhr 30 wieder arbeiten." },
          { "s": "Bruno", "v": "m1", "t": "Kein Problem, das schaffen wir." } ] },
        "items": [ { "type": "mc", "q": "Wann kommt Bruno an?", "options": ["Um 15.10 Uhr", "Um 15.40 Uhr", "Um 16.30 Uhr"], "answer": 1, "why": "The train is late; he arrives „erst um 15 Uhr 40“." } ] },
      { "audio": { "scene": "Im Fundbüro", "lines": [
          { "s": "Frau Engel", "v": "f2", "t": "Guten Tag, ich war gestern in der U-Bahn und habe dort etwas vergessen." },
          { "s": "Mitarbeiter", "v": "m2", "t": "Was denn? Hier sind heute zwei Taschen und ein Handy angekommen." },
          { "s": "Frau Engel", "v": "f2", "t": "Nein, meine Tasche und mein Handy habe ich hier. Ich suche meinen Schirm. Er ist gelb." },
          { "s": "Mitarbeiter", "v": "m2", "t": "Einen Moment, ich sehe mal nach. Ist das Ihrer?" },
          { "s": "Frau Engel", "v": "f2", "t": "Ja, super, danke!" } ] },
        "items": [ { "type": "mc", "q": "Was hat Frau Engel vergessen?", "options": ["Ihre Tasche", "Ihren Schirm", "Ihr Handy"], "answer": 1, "why": "She has bag and phone with her and says „Ich suche meinen Schirm“." } ] },
      { "audio": { "scene": "In der Mittagspause", "lines": [
          { "s": "Frau Reuter", "v": "f1", "t": "Bald haben Sie Urlaub, Herr Nowak! Fahren Sie wieder ans Meer?" },
          { "s": "Herr Nowak", "v": "m1", "t": "Nein, da waren wir letztes Jahr. Meine Kinder möchten eine große Stadt sehen, aber ich brauche Ruhe." },
          { "s": "Frau Reuter", "v": "f1", "t": "Und jetzt?" },
          { "s": "Herr Nowak", "v": "m1", "t": "Wir fahren in die Berge. Da können wir wandern und die Kinder können im See schwimmen." },
          { "s": "Frau Reuter", "v": "f1", "t": "Das klingt schön!" } ] },
        "items": [ { "type": "mc", "q": "Wohin fährt Herr Nowak in Urlaub?", "options": ["Ans Meer", "In eine große Stadt", "In die Berge"], "answer": 2, "why": "He says „Wir fahren in die Berge“; the sea was last year." } ] },
      { "audio": { "scene": "An der Hotelrezeption", "lines": [
          { "s": "Rezeption", "v": "f2", "t": "Guten Abend, Herr Silva. Sie haben ein Einzelzimmer für drei Nächte, richtig?" },
          { "s": "Herr Silva", "v": "m2", "t": "Ja, aber ich muss leider schon übermorgen wieder nach Hause. Kann ich auch nur zwei Nächte bleiben?" },
          { "s": "Rezeption", "v": "f2", "t": "Ja, das ist kein Problem. Das Zimmer kostet 65 Euro pro Nacht. Hier ist Ihr Schlüssel, Zimmer 4." },
          { "s": "Herr Silva", "v": "m2", "t": "Danke, sehr nett." } ] },
        "items": [ { "type": "mc", "q": "Wie lange bleibt Herr Silva im Hotel?", "options": ["Zwei Nächte", "Drei Nächte", "Vier Nächte"], "answer": 0, "why": "He asks to stay „nur zwei Nächte“ and the hotel agrees; 4 is the room number." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Am Bahnhof", "lines": [
          { "s": "Ansage", "v": "f1", "t": "Information zum Zug nach Leipzig, Abfahrt 12 Uhr 20. Dieser Zug kommt heute etwa 25 Minuten später. Möchten Sie schnell nach Halle? Dann nehmen Sie bitte den Zug auf Gleis 2. Er fährt in fünf Minuten ab." } ] },
        "items": [ { "type": "rf", "q": "Der Zug nach Leipzig fährt pünktlich ab.", "answer": false, "why": "The Leipzig train comes „25 Minuten später“." } ] },
      { "audio": { "scene": "Im Zug", "lines": [
          { "s": "Zugbegleiter", "v": "m1", "t": "Guten Tag, meine Damen und Herren, willkommen im Zug nach Hannover. Unser Restaurant ist heute leider geschlossen. Aber ein Kollege kommt mit Kaffee, Wasser und kleinen Broten zu Ihrem Platz. Wir wünschen Ihnen eine gute Reise." } ] },
        "items": [ { "type": "rf", "q": "Die Fahrgäste können im Zug etwas zu trinken bekommen.", "answer": true, "why": "The restaurant is closed, but someone brings „Kaffee, Wasser“ to the seats." } ] },
      { "audio": { "scene": "Am Flughafen", "lines": [
          { "s": "Ansage", "v": "f2", "t": "Achtung, eine Information für alle Fluggäste nach Lissabon: Bitte gehen Sie nicht zu Ausgang 12. Ihr Flugzeug steht heute an Ausgang 21. Sie können in zehn Minuten einsteigen. Halten Sie bitte Ihren Pass bereit." } ] },
        "items": [ { "type": "rf", "q": "Die Fluggäste nach Lissabon sollen zu Ausgang 21 gehen.", "answer": true, "why": "The plane is „heute an Ausgang 21“, not at 12." } ] },
      { "audio": { "scene": "Im Reisebus", "lines": [
          { "s": "Busfahrer", "v": "m2", "t": "So, meine Damen und Herren, wir machen jetzt eine halbe Stunde Pause. Toiletten und ein Café finden Sie dort links. Um 11 Uhr fahren wir weiter. Ihre Koffer können im Bus bleiben, ich bin die ganze Zeit hier." } ] },
        "items": [ { "type": "rf", "q": "Die Leute müssen ihre Koffer mitnehmen.", "answer": false, "why": "The driver says „Ihre Koffer können im Bus bleiben“." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Am Telefon: Nachricht vom Hotel", "lines": [
          { "s": "Hotel", "v": "f1", "t": "Guten Tag, Frau Kowalski, hier ist das Hotel Seestern. Sie haben für das Wochenende ein Zimmer mit Balkon reserviert. Leider ist die Dusche dort kaputt. Wir geben Ihnen gern ein anderes Zimmer, auch mit Balkon. Der Preis bleibt gleich. Ist das in Ordnung?" } ] },
        "items": [ { "type": "mc", "q": "Was ist im Hotel jetzt anders?", "options": ["Der Preis", "Das Zimmer", "Der Tag"], "answer": 1, "why": "The shower is broken, so she gets „ein anderes Zimmer“; „der Preis bleibt gleich“." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einem Freund", "lines": [
          { "s": "Oskar", "v": "m1", "t": "Hallo Leyla, hier ist Oskar. Wir fahren doch morgen zusammen nach Bonn. Ich stehe gerade in der Bahnhofshalle, aber dort ist es morgens sehr voll. Komm bitte direkt zum Gleis. Vorher hole ich uns noch Kaffee in der Bäckerei. Bis morgen!" } ] },
        "items": [ { "type": "mc", "q": "Wo treffen sich Leyla und Oskar morgen?", "options": ["Am Gleis", "In der Bäckerei", "In der Bahnhofshalle"], "answer": 0, "why": "Oskar says „Komm bitte direkt zum Gleis“; the hall is too full." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht aus dem Reisebüro", "lines": [
          { "s": "Frau Arndt", "v": "f2", "t": "Guten Tag, Herr Yildiz, Arndt vom Reisebüro. Ihre Fahrkarten nach Prag sind fertig. Sie können sie ab morgen bei uns abholen. Das Hotel ist auch schon reserviert. Bitte bringen Sie Ihren Ausweis mit. Bezahlt haben Sie ja schon. Schönen Tag noch!" } ] },
        "items": [ { "type": "mc", "q": "Was soll Herr Yildiz machen?", "options": ["Die Reise bezahlen", "Ein Hotel reservieren", "Die Fahrkarten holen"], "answer": 2, "why": "The tickets are ready to „abholen“; hotel and payment are already done." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von der Schwester", "lines": [
          { "s": "Greta", "v": "f1", "t": "Hallo Paul, hier ist Greta. Ich bin gut in Hamburg angekommen. Es ist kalt hier, aber die Sonne scheint. Jetzt habe ich ein Problem: Mein Ladegerät liegt noch bei dir in der Küche. Kannst du es mir bitte mit der Post schicken? Danke!" } ] },
        "items": [ { "type": "mc", "q": "Welches Problem hat Greta?", "options": ["Der Zug hatte Verspätung.", "Sie hat etwas vergessen.", "Das Wetter ist schlecht."], "answer": 1, "why": "Her charger is still at Paul's: „liegt noch bei dir in der Küche“." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einer Freundin", "lines": [
          { "s": "Zoe", "v": "f2", "t": "Hi Max, Zoe hier. Unser Ausflug zum See am Samstag geht leider nicht, da muss ich arbeiten. Am Freitag hast du ja keine Zeit. Fahren wir am Sonntag? Der Bus fährt um 10 Uhr. Ruf mich bitte heute Abend an!" } ] },
        "items": [ { "type": "mc", "q": "Wann möchte Zoe zum See fahren?", "options": ["Am Freitag", "Am Samstag", "Am Sonntag"], "answer": 2, "why": "Saturday and Friday do not work, so she asks „Fahren wir am Sonntag?“." } ] }
    ] }
  ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihre Kollegin Elena Popescu hat im Bus etwas verloren. Helfen Sie ihr und schreiben Sie die fünf fehlenden Informationen in das Formular der Busfirma.",
      "story": "Elena Popescu wohnt in Chemnitz. Am 12. November ist sie mit dem Bus 26 vom Bahnhof zum Zoo gefahren. Dort hat sie ihren Rucksack im Bus vergessen. Der Rucksack ist grün und nicht sehr groß. In dem Rucksack ist eine Brille. Geld und Handy hat Elena zum Glück noch. Sie arbeitet den ganzen Tag und kann nicht telefonieren. Die Firma soll ihr bitte eine E-Mail schreiben.",
      "fields": [
        { "label": "Familienname", "value": "Popescu" },
        { "label": "Vorname", "value": "Elena" },
        { "label": "Datum", "value": "12. November" },
        { "label": "Nummer vom Bus", "answer": ["26", "Bus 26", "Nummer 26", "Linie 26"] },
        { "label": "Was haben Sie verloren?", "answer": ["Rucksack", "einen Rucksack", "ein Rucksack", "den Rucksack", "meinen Rucksack"] },
        { "label": "Farbe", "answer": ["grün", "gruen"] },
        { "label": "Was ist darin?", "answer": ["Brille", "eine Brille", "meine Brille"] },
        { "label": "Kontakt (Telefon / E-Mail)", "answer": ["E-Mail", "Email", "E-mail", "Mail", "per E-Mail"] }
      ] },
    { "prompt": "Sie haben für Freitag ein Zimmer im Hotel Lindenhof in Dresden reserviert. Sie kommen später an. Schreiben Sie eine E-Mail an das Hotel.",
      "points": ["Warum kommen Sie später?", "Wann sind Sie im Hotel?", "Fragen Sie nach dem Weg vom Bahnhof zum Hotel."],
      "model": "Sehr geehrte Damen und Herren,\n\nich habe für Freitag ein Zimmer reserviert. Leider arbeite ich lange. Ich bin erst um 22 Uhr im Hotel. Wie komme ich vom Bahnhof zu Ihnen?\n\nMit freundlichen Grüßen\nAhmed Farouk" }
  ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Danach: Buchstabieren Sie bitte Ihren Vornamen. Sagen Sie bitte Ihre Handynummer.",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Ich bin …", "Ich bin … Jahre alt.", "Ich komme aus …", "Ich lebe in …", "Ich kann … und … sprechen.", "Ich arbeite bei … als …", "Am Wochenende … ich gern."],
      "model": "Guten Tag, ich bin Ahmed Farouk. Ich bin 45 Jahre alt. Ich komme aus Ägypten und lebe jetzt in Jena. Ich kann Arabisch, Englisch und ein wenig Deutsch sprechen. Ich arbeite als Taxifahrer. Am Wochenende spiele ich gern Fußball und mache Ausflüge.\nMein Vorname ist Ahmed: A – H – M – E – D.\nMeine Handynummer ist 0171 39200 82." },
    { "prompt": "Nehmen Sie eine Karte. Stellen Sie eine Frage mit dem Wort. Ihr Partner oder Ihre Partnerin antwortet. Dann tauschen Sie.",
      "themes": [
        { "title": "Thema: Reisen", "points": ["Urlaub", "Zug", "Hotel", "Koffer", "Meer", "Fahrkarte"] },
        { "title": "Thema: Freizeit", "points": ["Sport", "Musik", "Freunde", "Sonntag", "Kino", "Fahrrad"] }
      ],
      "phrases": ["Wohin fährst du …?", "Fährst du gern mit …?", "Was machst du am …?", "Wie oft …?", "Im Sommer fahre ich …", "Am Sonntag … ich meistens …"],
      "model": "A: Wohin fährst du gern in Urlaub?\nB: Ich fahre gern nach Italien.\nB: Fährst du oft mit dem Zug?\nA: Ja, ich fahre jeden Tag mit dem Zug zur Arbeit.\nA: Machst du gern Sport?\nB: Ja, ich spiele am Dienstag immer Tennis.\nB: Was machst du am Sonntag?\nA: Am Sonntag treffe ich meistens meine Freunde." },
    { "prompt": "Nehmen Sie eine Karte. Formulieren Sie eine Bitte. Ihr Partner oder Ihre Partnerin reagiert. Dann tauschen Sie.",
      "cards": ["Fahrkarte", "Koffer", "Sitzplatz", "Fahrplan", "Taxi rufen", "Foto machen"],
      "phrases": ["Können Sie mir bitte helfen?", "Kann ich bitte … haben?", "Machen Sie bitte …!", "Aber gern!", "Selbstverständlich.", "Nein, tut mir leid, …"],
      "model": "A: Entschuldigung, mein Koffer ist so schwer. Können Sie mir bitte helfen?\nB: Aber gern! Ich trage ihn für Sie.\nB: Rufen Sie mir bitte ein Taxi!\nA: Selbstverständlich. Es kommt in fünf Minuten.\nA: Können Sie bitte ein Foto von uns machen?\nB: Ja, gern. Bitte lächeln!\nB: Ist der Sitzplatz hier noch frei?\nA: Nein, tut mir leid, hier sitzt mein Mann." }
  ] }
});
