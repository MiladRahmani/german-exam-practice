registerTest({
  "id": "a1-02", "level": "A1", "format": "A1",
  "title": "Einkaufen und Essen",
  "summary": "Supermarket, market, restaurant, clothes shopping, a birthday party and cooking with friends",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Hallo Tobias,\n\nich koche heute Abend Gemüsesuppe für uns. Kannst du bitte noch einkaufen? Wir brauchen Kartoffeln, Karotten und ein Brot. Zwiebeln haben wir noch. Kauf bitte keinen Saft, ich habe gestern schon drei Flaschen gekauft. Ich arbeite heute bis sechs und bin um halb sieben zu Hause. Anna kommt auch zum Essen, aber erst um sieben.\n\nBis später!\nMiriam" } ],
        "items": [
          { "type": "rf", "q": "Tobias soll Getränke kaufen.", "answer": false, "why": "Miriam writes „Kauf bitte keinen Saft“ because she already bought three bottles." },
          { "type": "rf", "q": "Heute Abend essen drei Personen zusammen.", "answer": true, "why": "Miriam cooks „für uns“ (herself and Tobias) and „Anna kommt auch zum Essen“." }
        ] },
      { "texts": [ { "body": "Liebe Frau Neumann,\n\nam 14. Juni werde ich 40 Jahre alt und möchte mit Ihnen und den anderen Kollegen feiern. Das Fest ist nicht am 14. Juni, denn das ist ein Montag. Wir feiern am Samstag danach ab 15 Uhr in meinem Garten. Es gibt Kuchen und am Abend Pizza. Sie müssen nichts mitbringen. Ihre Kinder können gern mitkommen!\n\nHerzliche Grüße\nRobert Falk" } ],
        "items": [
          { "type": "rf", "q": "Herr Falk feiert am 14. Juni.", "answer": false, "why": "The party is „nicht am 14. Juni“ but „am Samstag danach“." },
          { "type": "rf", "q": "Frau Neumann soll einen Kuchen mitbringen.", "answer": false, "why": "There is cake already and „Sie müssen nichts mitbringen“." },
          { "type": "rf", "q": "Zum Fest dürfen auch Kinder kommen.", "answer": true, "why": "He writes „Ihre Kinder können gern mitkommen“." }
        ] }
    ] },
    { "blocks": [
      { "texts": [
          { "title": "Café Morgenrot", "body": "Frühstück mit Brötchen, Ei und Obst für 8 Euro. Täglich von 7 bis 11 Uhr. Mittags geschlossen." },
          { "title": "Gasthaus Zur Mühle", "body": "Deutsche Küche: Suppen, Fleisch und Fisch. Warmes Essen täglich von 11.30 bis 14 Uhr und ab 18 Uhr." } ],
        "items": [ { "type": "mc", "q": "Sie haben um 13 Uhr Pause und möchten etwas essen.", "options": ["Café Morgenrot", "Gasthaus Zur Mühle"], "answer": 1, "why": "The Gasthaus serves food „von 11.30 bis 14 Uhr“; the café is „mittags geschlossen“." } ] },
      { "texts": [
          { "title": "Bäckerei Hansen", "body": "Backen Sie gern? Lernen Sie bei uns Brot backen! Kurs jeden ersten Samstag im Monat, 35 Euro pro Person." },
          { "title": "Tortenhaus Blum", "body": "Wir backen Torten für Geburtstag und Hochzeit. Heute bestellen, in drei Tagen abholen. Auch ohne Zucker." } ],
        "items": [ { "type": "mc", "q": "Ihr Sohn hat nächste Woche Geburtstag. Sie möchten eine Torte bestellen.", "options": ["Bäckerei Hansen", "Tortenhaus Blum"], "answer": 1, "why": "Blum makes cakes „für Geburtstag“ to order; Hansen only offers a bread-baking course." } ] },
      { "texts": [
          { "title": "Frische-Kiste", "body": "Obst und Gemüse vom Land. Sie bestellen im Internet und wir bringen alles zu Ihnen nach Hause. Montag bis Samstag." },
          { "title": "Wochenmarkt am Dom", "body": "Obst, Gemüse, Käse und Blumen. Jeden Mittwoch und Samstag von 8 bis 13 Uhr. Parken kostenlos." } ],
        "items": [ { "type": "mc", "q": "Sie sind krank und können nicht aus dem Haus gehen. Sie brauchen Obst.", "options": ["Frische-Kiste", "Wochenmarkt am Dom"], "answer": 0, "why": "Frische-Kiste delivers: „wir bringen alles zu Ihnen nach Hause“; at the market you must go yourself." } ] },
      { "texts": [
          { "title": "Modehaus Elster", "body": "Kleider, Röcke und Blusen für Damen. Diese Woche: Sommerkleider ab 29 Euro. Wir haben auch große Größen." },
          { "title": "Laden Kunterbunt", "body": "Jacken, Hosen und Schuhe für Kinder von 0 bis 12 Jahren. Neu und gebraucht. Alles unter 20 Euro." } ],
        "items": [ { "type": "mc", "q": "Sie suchen eine billige Jacke für Ihre Tochter (6 Jahre).", "options": ["Modehaus Elster", "Laden Kunterbunt"], "answer": 1, "why": "Kunterbunt has „Jacken … für Kinder“ under 20 Euro; Elster sells only women's clothes." } ] },
      { "texts": [
          { "title": "Kochstudio Pfeffer", "body": "Kochen ohne Fleisch: Kurs für Anfänger am Sonntag, 11 bis 15 Uhr. Wir kochen vier Gerichte mit viel Gemüse." },
          { "title": "Kochschule Am See", "body": "Fisch, Steak und mehr! Kurs für Anfänger am Sonntag, 10 bis 14 Uhr. Getränke sind im Preis inklusive." } ],
        "items": [ { "type": "mc", "q": "Sie essen kein Fleisch und keinen Fisch. Sie möchten kochen lernen.", "options": ["Kochstudio Pfeffer", "Kochschule Am See"], "answer": 0, "why": "Pfeffer teaches „Kochen ohne Fleisch“ with vegetables; Am See cooks fish and steak." } ] }
    ] },
    { "blocks": [
      { "texts": [ { "title": "Im Supermarkt", "body": "Liebe Kunden, an Kasse 1 und 2 können Sie nur mit Karte bezahlen. Sie möchten bar bezahlen? Dann gehen Sie bitte zu Kasse 3." } ],
        "items": [ { "type": "rf", "q": "Sie haben nur Bargeld. Sie können an Kasse 3 bezahlen.", "answer": true, "why": "For „bar bezahlen“ the sign sends you to „Kasse 3“." } ] },
      { "texts": [ { "title": "An der Bäckerei", "body": "Wir machen Urlaub! Vom 3. bis 17. August ist unser Geschäft geschlossen. Ab dem 18. August backen wir wieder für Sie." } ],
        "items": [ { "type": "rf", "q": "Am 10. August können Sie hier Brot kaufen.", "answer": false, "why": "The shop is closed „vom 3. bis 17. August“." } ] },
      { "texts": [ { "title": "Im Restaurant", "body": "Tagesmenü für 11,50 Euro: Suppe, Hähnchen mit Reis und ein Eis. Getränke kosten extra. Das Menü gibt es nur mittags." } ],
        "items": [ { "type": "rf", "q": "Das Wasser zum Menü ist kostenlos.", "answer": false, "why": "The sign says „Getränke kosten extra“." } ] },
      { "texts": [ { "title": "Im Schuhgeschäft", "body": "Die Schuhe passen nicht? Kein Problem! Sie können sie bis zu 14 Tage nach dem Kauf zurückbringen. Bitte vergessen Sie den Kassenzettel nicht." } ],
        "items": [ { "type": "rf", "q": "Sie können die Schuhe nach einer Woche zurückbringen.", "answer": true, "why": "Returns are possible „bis zu 14 Tage nach dem Kauf“, so one week is fine." } ] },
      { "texts": [ { "title": "In der Kantine", "body": "Bitte bringen Sie Teller und Gläser nach dem Essen zum Wagen neben der Tür. Lassen Sie nichts auf dem Tisch stehen. Danke!" } ],
        "items": [ { "type": "rf", "q": "Die Teller bleiben nach dem Essen auf dem Tisch.", "answer": false, "why": "You must take them „zum Wagen“ and leave „nichts auf dem Tisch“." } ] }
    ] }
  ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Im Supermarkt", "lines": [
          { "s": "Kundin", "v": "f1", "t": "Entschuldigung, ich suche die Eier. Sind sie hier vorne beim Brot?" },
          { "s": "Verkäufer", "v": "m1", "t": "Nein, beim Brot finden Sie nur Marmelade und Honig." },
          { "s": "Kundin", "v": "f1", "t": "Und wo sind die Eier? Vielleicht beim Gemüse?" },
          { "s": "Verkäufer", "v": "m1", "t": "Auch nicht. Gehen Sie hier geradeaus zur Milch. Die Eier stehen direkt daneben." },
          { "s": "Kundin", "v": "f1", "t": "Ah, danke schön!" } ] },
        "items": [ { "type": "mc", "q": "Wo sind die Eier?", "options": ["Beim Brot", "Beim Gemüse", "Bei der Milch"], "answer": 2, "why": "He sends her „zur Milch“ and says the eggs are „direkt daneben“." } ] },
      { "audio": { "scene": "Im Restaurant", "lines": [
          { "s": "Kellnerin", "v": "f2", "t": "Guten Abend, was möchten Sie essen?" },
          { "s": "Herr Lorenz", "v": "m2", "t": "Ich nehme bitte den Fisch mit Kartoffeln." },
          { "s": "Kellnerin", "v": "f2", "t": "Tut mir leid, Fisch haben wir heute nicht mehr. Die Tomatensuppe ist sehr gut." },
          { "s": "Herr Lorenz", "v": "m2", "t": "Nein, Suppe mag ich nicht. Dann bringen Sie mir bitte den großen Salat und ein Wasser." },
          { "s": "Kellnerin", "v": "f2", "t": "Sehr gern." } ] },
        "items": [ { "type": "mc", "q": "Was isst Herr Lorenz?", "options": ["Fisch", "Salat", "Suppe"], "answer": 1, "why": "Fish is sold out and he dislikes soup, so he orders „den großen Salat“." } ] },
      { "audio": { "scene": "Auf dem Markt", "lines": [
          { "s": "Verkäuferin", "v": "f1", "t": "Guten Morgen! Was möchten Sie?" },
          { "s": "Kunde", "v": "m1", "t": "Was kosten die Äpfel?" },
          { "s": "Verkäuferin", "v": "f1", "t": "Ein Kilo kostet 3 Euro, zwei Kilo kosten 5 Euro." },
          { "s": "Kunde", "v": "m1", "t": "Zwei Kilo sind zu viel für mich. Ich nehme ein Kilo. Und eine Gurke, bitte." },
          { "s": "Verkäuferin", "v": "f1", "t": "Die Gurke kostet einen Euro. Das macht zusammen 4 Euro." },
          { "s": "Kunde", "v": "m1", "t": "Hier, bitte." } ] },
        "items": [ { "type": "mc", "q": "Was bezahlt der Kunde?", "options": ["3 Euro", "4 Euro", "5 Euro"], "answer": 1, "why": "One kilo of apples and a cucumber: „Das macht zusammen 4 Euro“." } ] },
      { "audio": { "scene": "Zwei Freunde telefonieren", "lines": [
          { "s": "Nina", "v": "f2", "t": "Hallo Emre! Ich komme gern zu deiner Party. Soll ich einen Kuchen mitbringen?" },
          { "s": "Emre", "v": "m2", "t": "Danke, aber meine Mutter backt schon zwei Kuchen." },
          { "s": "Nina", "v": "f2", "t": "Dann vielleicht Getränke?" },
          { "s": "Emre", "v": "m2", "t": "Die habe ich gestern gekauft. Aber kannst du Brot mitbringen? Wir grillen nämlich." },
          { "s": "Nina", "v": "f2", "t": "Klar, das mache ich. Bis Samstag!" } ] },
        "items": [ { "type": "mc", "q": "Was bringt Nina mit?", "options": ["Brot", "Getränke", "Kuchen"], "answer": 0, "why": "Emre asks „kannst du Brot mitbringen?“ and Nina says „Klar“." } ] },
      { "audio": { "scene": "Im Kaufhaus", "lines": [
          { "s": "Verkäuferin", "v": "f1", "t": "Kann ich Ihnen helfen?" },
          { "s": "Herr Baumann", "v": "m1", "t": "Ja, ich suche einen Pullover in Größe L. Den hier in Blau finde ich schön." },
          { "s": "Verkäuferin", "v": "f1", "t": "Blau haben wir leider nur noch in S. In Größe L habe ich Grün und Grau." },
          { "s": "Herr Baumann", "v": "m1", "t": "Grün mag ich nicht. Dann nehme ich den anderen." },
          { "s": "Verkäuferin", "v": "f1", "t": "Gern. Die Kasse ist dort hinten." } ] },
        "items": [ { "type": "mc", "q": "Welche Farbe hat der neue Pullover von Herrn Baumann?", "options": ["Blau", "Grün", "Grau"], "answer": 2, "why": "In size L there are only green and grey; „Grün mag ich nicht“, so he takes the grey one." } ] },
      { "audio": { "scene": "An der Kasse", "lines": [
          { "s": "Kassierer", "v": "m2", "t": "Das macht 23 Euro 80, bitte." },
          { "s": "Frau Aydin", "v": "f2", "t": "Ich bezahle mit Karte. Moment … oh nein, meine Karte ist zu Hause!" },
          { "s": "Kassierer", "v": "m2", "t": "Sie können auch mit dem Handy bezahlen." },
          { "s": "Frau Aydin", "v": "f2", "t": "Das funktioniert bei mir leider nicht. Warten Sie, hier habe ich noch 30 Euro in der Tasche." },
          { "s": "Kassierer", "v": "m2", "t": "Danke. Und 6 Euro 20 zurück." } ] },
        "items": [ { "type": "mc", "q": "Wie bezahlt Frau Aydin?", "options": ["Bar", "Mit Karte", "Mit dem Handy"], "answer": 0, "why": "Her card is at home and the phone does not work; she pays with „30 Euro in der Tasche“ and gets change." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Im Supermarkt", "lines": [
          { "s": "Ansage", "v": "f1", "t": "Liebe Kundinnen und Kunden, heute haben wir ein tolles Angebot für Sie: Eine Packung Kaffee kostet nur 4 Euro 50. Und morgen sind alle Säfte billiger. Wir wünschen Ihnen einen schönen Einkauf!" } ] },
        "items": [ { "type": "rf", "q": "Heute ist der Kaffee billig.", "answer": true, "why": "Today's offer is coffee for „nur 4 Euro 50“; the juices are tomorrow." } ] },
      { "audio": { "scene": "Im Kaufhaus", "lines": [
          { "s": "Ansage", "v": "m1", "t": "Verehrte Kunden, es ist 19 Uhr 45. In 15 Minuten schließt unser Haus. Bitte gehen Sie jetzt zur Kasse. Morgen, am Samstag, sind wir ab 10 Uhr wieder für Sie da. Auf Wiedersehen!" } ] },
        "items": [ { "type": "rf", "q": "Das Kaufhaus ist am Samstag geschlossen.", "answer": false, "why": "On Saturday they are open again: „ab 10 Uhr wieder für Sie da“." } ] },
      { "audio": { "scene": "Auf dem Stadtfest", "lines": [
          { "s": "Ansage", "v": "f2", "t": "Achtung, bitte! Der kleine Ben sucht seine Eltern. Er ist vier Jahre alt und trägt eine rote Mütze. Ben wartet bei uns im Informationszelt neben dem Eisstand. Bitte kommen Sie schnell zu uns!" } ] },
        "items": [ { "type": "rf", "q": "Die Eltern sollen zum Informationszelt kommen.", "answer": true, "why": "Ben waits „im Informationszelt“ and the parents are asked: „kommen Sie schnell zu uns“." } ] },
      { "audio": { "scene": "Im Einkaufszentrum", "lines": [
          { "s": "Ansage", "v": "m2", "t": "Guten Tag! Haben Sie Hunger? Im zweiten Stock ist heute unser neues Restaurant Olive geöffnet. Bis 15 Uhr bekommt jeder Gast eine Tasse Kaffee kostenlos. Das Essen kostet ab 7 Euro. Guten Appetit!" } ] },
        "items": [ { "type": "rf", "q": "Heute ist im Restaurant das Essen kostenlos.", "answer": false, "why": "Only a cup of coffee is free; „Das Essen kostet ab 7 Euro“." } ] }
    ] },
    { "blocks": [
      { "audio": { "scene": "Am Telefon: Nachricht vom Restaurant", "lines": [
          { "s": "Restaurant", "v": "f1", "t": "Guten Tag, Herr Schuster, hier ist das Restaurant Goldener Hirsch. Sie haben für Freitag um 20 Uhr einen Tisch reserviert. Wir haben noch eine Frage: Kommen Sie mit vier oder mit sechs Personen? Bitte rufen Sie uns zurück. Vielen Dank!" } ] },
        "items": [ { "type": "mc", "q": "Was möchte das Restaurant wissen?", "options": ["Wann kommen die Gäste?", "Wie viele Gäste kommen?", "Was essen die Gäste?"], "answer": 1, "why": "The question is „mit vier oder mit sechs Personen?“; day and time are clear." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von der Mutter", "lines": [
          { "s": "Mutter", "v": "f2", "t": "Hallo Leon, hier ist Mama. Ich bin noch bei der Arbeit. Die Nudeln stehen im Kühlschrank, mach sie bitte warm. Und geh bitte noch mit dem Hund raus, er wartet schon. Einkaufen gehe ich dann selbst. Bis heute Abend!" } ] },
        "items": [ { "type": "mc", "q": "Was macht die Mutter selbst?", "options": ["Mit dem Hund rausgehen", "Das Essen warm machen", "Einkaufen gehen"], "answer": 2, "why": "She says „Einkaufen gehe ich dann selbst“; Leon does the rest." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht aus einem Geschäft", "lines": [
          { "s": "Schuhhaus", "v": "m1", "t": "Guten Tag, Frau Peters, hier ist das Schuhhaus Lange. Ihre Schuhe sind jetzt da. Sie können sie ab morgen abholen. Wir haben jeden Tag bis 19 Uhr geöffnet, am Samstag aber nur bis 14 Uhr. Auf Wiederhören!" } ] },
        "items": [ { "type": "mc", "q": "Bis wann ist das Geschäft am Samstag offen?", "options": ["Bis 14 Uhr", "Bis 16 Uhr", "Bis 19 Uhr"], "answer": 0, "why": "On Saturday it is open „nur bis 14 Uhr“; 19 Uhr is for the other days." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einem Freund", "lines": [
          { "s": "Mehdi", "v": "m2", "t": "Hi Clara, hier ist Mehdi. Wir wollen doch morgen zusammen kochen. Ich möchte Reis mit Huhn machen. Isst du Huhn? Tomaten und Reis habe ich zu Hause. Kannst du bitte Zwiebeln mitbringen? Komm so um sechs. Ich freue mich!" } ] },
        "items": [ { "type": "mc", "q": "Was soll Clara mitbringen?", "options": ["Zwiebeln", "Reis", "Tomaten"], "answer": 0, "why": "Mehdi asks „Kannst du bitte Zwiebeln mitbringen?“; rice and tomatoes he has." } ] },
      { "audio": { "scene": "Am Telefon: Nachricht von einer Kollegin", "lines": [
          { "s": "Sabine", "v": "f1", "t": "Hallo Igor, Sabine hier. Heute Mittag gehe ich nicht in die Kantine, dort gibt es nur Fisch. Und im Café ist es immer so voll. Das Wetter ist schön. Wir können im Park essen, ich habe Brote dabei. Kommst du mit?" } ] },
        "items": [ { "type": "mc", "q": "Wo möchte Sabine essen?", "options": ["In der Kantine", "Im Café", "Im Park"], "answer": 2, "why": "She suggests „Wir können im Park essen“ and rules out the other two." } ] }
    ] }
  ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihr Freund Tomasz Wolski möchte bei einem Supermarkt eine Kundenkarte haben. Helfen Sie ihm und schreiben Sie die fünf fehlenden Informationen in das Formular.",
      "story": "Tomasz Wolski wohnt mit seiner Frau und seinen drei Kindern in 23552 Lübeck, Hafenstraße 5. Er ist am 8. März 1988 geboren. Tomasz hat kein Telefon zu Hause, nur ein Handy: 0171 39200 14. Er kauft meistens am Samstag ein. Informationen über neue Angebote möchte er per E-Mail bekommen, nicht per Post.",
      "fields": [
        { "label": "Name", "value": "Tomasz Wolski" },
        { "label": "Geburtsdatum", "answer": ["8. März 1988", "8.3.1988", "08.03.1988", "8. 3. 1988", "08. März 1988", "8.3.88", "08.03.88"] },
        { "label": "Straße, Hausnummer", "answer": ["Hafenstraße 5", "Hafenstrasse 5", "Hafenstr. 5"] },
        { "label": "Postleitzahl", "answer": ["23552"] },
        { "label": "Wohnort", "value": "Lübeck" },
        { "label": "Handy", "value": "0171 39200 14" },
        { "label": "Zahl der Kinder", "answer": ["3", "drei"] },
        { "label": "Informationen per (Post / E-Mail)", "answer": ["E-Mail", "Email", "per E-Mail", "E-mail", "Mail"] }
      ] },
    { "prompt": "Ihre Freundin Julia hat am Samstag Geburtstag und macht eine Party. Sie hat Sie eingeladen. Schreiben Sie Julia eine E-Mail.",
      "points": ["Danken Sie: Sie kommen gern.", "Sie möchten etwas zu essen mitbringen: Was?", "Fragen Sie: Wann beginnt die Party?"],
      "model": "Liebe Julia,\n\nvielen Dank für die Einladung! Ich komme sehr gern zu deiner Party. Ich möchte einen Kartoffelsalat mitbringen. Ist das okay? Wann beginnt die Party am Samstag?\n\nLiebe Grüße\nSamuel" }
  ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Danach: Buchstabieren Sie bitte Ihren Wohnort. Sagen Sie bitte Ihre Postleitzahl.",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Mein Name ist …", "Ich bin … Jahre alt.", "Ich bin aus …", "Jetzt wohne ich in …", "Meine Muttersprache ist …", "Ich arbeite als …", "Mein Hobby ist …"],
      "model": "Hallo! Mein Name ist Samuel Okoro. Ich bin 26 Jahre alt. Ich bin aus Nigeria. Jetzt wohne ich in Mainz. Meine Muttersprache ist Igbo und ich spreche auch Englisch und Deutsch. Ich arbeite als Verkäufer. Mein Hobby ist Kochen.\nMein Wohnort ist Mainz: M – A – I – N – Z.\nMeine Postleitzahl ist 55116." },
    { "prompt": "Nehmen Sie eine Karte. Stellen Sie eine Frage mit dem Wort. Ihr Partner oder Ihre Partnerin antwortet. Dann tauschen Sie.",
      "themes": [
        { "title": "Thema: Essen und Trinken", "points": ["Frühstück", "Kaffee", "Fleisch", "Obst", "Restaurant", "kochen"] },
        { "title": "Thema: Einkaufen", "points": ["Supermarkt", "Kleidung", "Preis", "Samstag", "Schuhe", "Brot"] }
      ],
      "phrases": ["Was isst du zum …?", "Trinkst du gern …?", "Wo kaufst du …?", "Wie viel kostet …?", "Am liebsten esse ich …", "Meistens kaufe ich …"],
      "model": "A: Was isst du zum Frühstück?\nB: Zum Frühstück esse ich Brot mit Käse.\nB: Isst du gern Fleisch?\nA: Nein, ich esse kein Fleisch.\nA: Wo kaufst du deine Kleidung?\nB: Meistens kaufe ich sie in der Stadt.\nB: Gehst du am Samstag einkaufen?\nA: Ja, am Samstag gehe ich auf den Markt." },
    { "prompt": "Nehmen Sie eine Karte. Formulieren Sie eine Bitte. Ihr Partner oder Ihre Partnerin reagiert. Dann tauschen Sie.",
      "cards": ["Salz", "Glas Wasser", "Speisekarte", "Rechnung", "Tüte", "Tisch reservieren"],
      "phrases": ["Ich möchte bitte …", "Gibst du mir bitte …?", "Bringen Sie mir bitte …!", "Ja, sofort.", "Gern, einen Moment bitte.", "Leider haben wir kein(e) … mehr."],
      "model": "A: Gibst du mir bitte das Salz?\nB: Ja, hier, bitte.\nB: Bringen Sie mir bitte ein Glas Wasser!\nA: Gern, einen Moment bitte.\nA: Ich möchte bitte die Rechnung.\nB: Ja, sofort. Bezahlen Sie bar oder mit Karte?\nB: Haben Sie eine Tüte für mich?\nA: Leider haben wir keine Tüten mehr." }
  ] }
});
