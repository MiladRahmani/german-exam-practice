registerTest({
  "id": "a1-08", "level": "A1", "format": "A1",
  "title": "Arbeit und Sprachkurs",
  "summary": "The office, job ads and the German course, plus the canteen, a flat, public transport and messages from colleagues",
  "lesen": { "parts": [
    { "blocks": [
      { "texts": [ { "body": "Liebe Kolleginnen und Kollegen,\n\nmein Name ist Ngozi Adeyemi. Seit gestern arbeite ich hier in der Firma. Mein Büro ist im dritten Stock, Zimmer 308. Ich komme aus Nigeria und lebe schon sechs Jahre in Deutschland.\n\nAm Mittwoch möchte ich Sie gern kennenlernen. Kommen Sie um 10 Uhr in die Küche! Ich bringe Kuchen mit, Kaffee gibt es dort ja immer.\n\nIch freue mich!\nNgozi Adeyemi" } ],
        "items": [
          { "type": "rf", "q": "Frau Adeyemi ist neu in der Firma.", "answer": true, "why": "She writes „Seit gestern arbeite ich hier in der Firma“." },
          { "type": "rf", "q": "Die Kollegen sollen am Mittwoch in Zimmer 308 kommen.", "answer": false, "why": "They should come „in die Küche“; 308 is her own office." },
          { "type": "rf", "q": "Frau Adeyemi bringt etwas zu essen mit.", "answer": true, "why": "She says „Ich bringe Kuchen mit“." } ] },
      { "texts": [ { "body": "Lieber Herr Bui,\n\nIhr Deutschkurs A1 ist am Freitag zu Ende. Möchten Sie weiterlernen? Der nächste Kurs, A2, beginnt am 2. November. Er ist nicht am Vormittag, sondern am Abend von 18 bis 20.30 Uhr. Ihre Lehrerin ist wieder Frau Pohl.\n\nDas neue Kursbuch bekommen Sie bei uns im Büro. Es kostet 24 Euro. Bitte melden Sie sich bis zum 20. Oktober an.\n\nMit freundlichen Grüßen\nSprachschule Wortwelt" } ],
        "items": [
          { "type": "rf", "q": "Der A2-Kurs ist am Vormittag.", "answer": false, "why": "It is „nicht am Vormittag, sondern am Abend“." },
          { "type": "rf", "q": "Herr Bui kennt die Lehrerin schon.", "answer": true, "why": "The teacher is „wieder Frau Pohl“, so he has had her before." } ] } ] },
    { "blocks": [
      { "texts": [
          { "title": "Hotel Adlerhof", "body": "Wir suchen Hilfe für unsere Küche.\nArbeitszeit: Montag bis Freitag, 7 bis 12 Uhr.\n14 Euro pro Stunde." },
          { "title": "Restaurant Olivengarten", "body": "Wir suchen einen Kellner oder eine Kellnerin.\nArbeitszeit: Freitag bis Sonntag, 17 bis 23 Uhr.\nGute Bezahlung!" } ],
        "items": [ { "type": "mc", "q": "Sie suchen Arbeit. Am Wochenende haben Sie keine Zeit, Sie können aber jeden Vormittag arbeiten. Welche Stelle passt?", "options": ["Hotel Adlerhof", "Restaurant Olivengarten"], "answer": 0, "why": "Adlerhof needs help „Montag bis Freitag, 7 bis 12 Uhr“; the restaurant needs weekend evenings." } ] },
      { "texts": [
          { "title": "Sprachstudio Alpha", "body": "Deutsch lernen in kleinen Gruppen.\nKurse am Vormittag, direkt im Zentrum.\nKinder können leider nicht mitkommen." },
          { "title": "Treffpunkt Sprache", "body": "Deutschkurse für Mütter und Väter.\nJeden Vormittag.\nWir spielen mit Ihren Kindern, und Sie lernen!" } ],
        "items": [ { "type": "mc", "q": "Sie möchten Deutsch lernen. Ihre Tochter ist zwei Jahre alt, und Sie möchten sie zum Kurs mitbringen. Wohin gehen Sie?", "options": ["Sprachstudio Alpha", "Treffpunkt Sprache"], "answer": 1, "why": "Treffpunkt looks after the children: „Wir spielen mit Ihren Kindern“; Alpha does not allow them." } ] },
      { "texts": [
          { "title": "Büro-Welt Kranz", "body": "Neue Schreibtische ab 199 Euro.\nNur hier im Geschäft: Holen Sie Ihren Tisch selbst ab.\nMontag bis Samstag geöffnet." },
          { "title": "Möbel Tischlein", "body": "Schreibtische, Stühle und Lampen.\nWir bringen alles kostenlos zu Ihnen nach Hause.\nAuch gebrauchte Möbel!" } ],
        "items": [ { "type": "mc", "q": "Sie brauchen einen Schreibtisch. Sie haben kein Auto und können den Tisch nicht selbst transportieren. Welches Geschäft passt?", "options": ["Büro-Welt Kranz", "Möbel Tischlein"], "answer": 1, "why": "Tischlein delivers: „Wir bringen alles kostenlos zu Ihnen“; at Kranz you collect it yourself." } ] },
      { "texts": [
          { "title": "Zimmer am Südpark", "body": "18 Quadratmeter, mit Bett, Schrank und Tisch.\n340 Euro im Monat, frei ab sofort.\nFür Nichtraucher." },
          { "title": "Wohnung am Hafen", "body": "2 Zimmer, 48 Quadratmeter, ohne Möbel.\n690 Euro im Monat, frei ab 1. Juli." } ],
        "items": [ { "type": "mc", "q": "Sie haben in der Stadt eine neue Arbeit und möchten sofort dort wohnen. Sie haben keine Möbel. Was passt?", "options": ["Zimmer am Südpark", "Wohnung am Hafen"], "answer": 0, "why": "The room has „Bett, Schrank und Tisch“ and is free „ab sofort“; the flat has no furniture." } ] },
      { "texts": [
          { "title": "Computerkurs im Rathaus", "body": "Briefe und Tabellen am Computer schreiben.\nEin Abend pro Woche, acht Wochen.\nBeginn: 9. Mai" },
          { "title": "PC-Doktor Behrens", "body": "Computer kaputt? Ich repariere ihn!\nSchnell und billig, auch am Abend.\nTelefon: 77 30 41" } ],
        "items": [ { "type": "mc", "q": "Ihr Computer funktioniert nicht mehr, aber Sie brauchen ihn für die Arbeit. Wo bekommen Sie Hilfe?", "options": ["Computerkurs im Rathaus", "PC-Doktor Behrens"], "answer": 1, "why": "Behrens repairs computers („Ich repariere ihn“); the town hall only teaches." } ] } ] },
    { "blocks": [
      { "texts": [ { "title": "In der Sprachschule", "body": "Der Kurs von Herrn Lenz ist heute nicht in Raum 5, sondern in Raum 11.\nBeginn wie immer um 9 Uhr." } ],
        "items": [ { "type": "rf", "q": "Der Kurs beginnt heute später als sonst.", "answer": false, "why": "Only the room changes; it starts „wie immer um 9 Uhr“." } ] },
      { "texts": [ { "title": "In der Kantine", "body": "Liebe Mitarbeiter, bitte bringen Sie Teller und Gläser nach dem Essen in die Küche zurück.\nVielen Dank!" } ],
        "items": [ { "type": "rf", "q": "Man soll das Geschirr auf dem Tisch stehen lassen.", "answer": false, "why": "Staff should take plates and glasses „in die Küche zurück“." } ] },
      { "texts": [ { "title": "An der Bürotür", "body": "Ich bin gerade in einer Besprechung und ab 14 Uhr wieder hier.\nEs ist wichtig? Dann gehen Sie bitte zu Frau Jung, Zimmer 6." } ],
        "items": [ { "type": "rf", "q": "Es ist 11 Uhr und Sie brauchen schnell Hilfe. Sie können zu Frau Jung gehen.", "answer": true, "why": "For important things: „gehen Sie bitte zu Frau Jung, Zimmer 6“." } ] },
      { "texts": [ { "title": "Am Parkplatz der Firma", "body": "Dieser Parkplatz ist nur für unsere Kunden!\nMitarbeiter parken bitte hinter dem Haus." } ],
        "items": [ { "type": "rf", "q": "Sie arbeiten in der Firma. Sie dürfen hier parken.", "answer": false, "why": "This car park is „nur für unsere Kunden“; staff park behind the building." } ] },
      { "texts": [ { "title": "In der Bibliothek", "body": "Neu: Deutschbücher und Hörbücher für Anfänger!\nSie können die Bücher vier Wochen kostenlos mit nach Hause nehmen." } ],
        "items": [ { "type": "rf", "q": "Man darf die Bücher zu Hause lesen und muss nichts bezahlen.", "answer": true, "why": "Books can go home for four weeks: „kostenlos mit nach Hause nehmen“." } ] } ] } ] },
  "hoeren": { "parts": [
    { "blocks": [
      { "audio": { "scene": "Am Empfang einer Firma", "lines": [
          { "s": "Besucher", "v": "m1", "t": "Guten Tag, mein Name ist Lindqvist. Ich habe um zehn Uhr eine Besprechung mit Frau Sommer. Ist ihr Büro Zimmer 12?" },
          { "s": "Mitarbeiterin", "v": "f1", "t": "Ja, aber die Besprechung ist nicht im Büro. Sie ist in Zimmer 21." },
          { "s": "Besucher", "v": "m1", "t": "Zimmer 21. Ist das hier unten?" },
          { "s": "Mitarbeiterin", "v": "f1", "t": "Nein, im zweiten Stock, gleich neben Zimmer 20." },
          { "s": "Besucher", "v": "m1", "t": "Vielen Dank!" } ] },
        "items": [ { "type": "mc", "q": "Wo ist die Besprechung?", "options": ["In Zimmer 12.", "In Zimmer 21.", "In Zimmer 20."], "answer": 1, "why": "The receptionist says „Sie ist in Zimmer 21“; 12 is only the office." } ] },
      { "audio": { "scene": "In der Sprachschule", "lines": [
          { "s": "Frau", "v": "f2", "t": "Guten Tag, ich möchte einen Deutschkurs machen, am liebsten am Abend." },
          { "s": "Mitarbeiter", "v": "m2", "t": "Die Abendkurse sind leider voll. Aber am Vormittag haben wir noch Plätze." },
          { "s": "Frau", "v": "f2", "t": "Am Vormittag arbeite ich. Gibt es nichts am Nachmittag?" },
          { "s": "Mitarbeiter", "v": "m2", "t": "Doch, hier ist noch ein Platz frei, von 15 bis 17 Uhr." },
          { "s": "Frau", "v": "f2", "t": "Das ist gut. Den Kurs nehme ich." } ] },
        "items": [ { "type": "mc", "q": "Wann lernt die Frau Deutsch?", "options": ["Am Nachmittag.", "Am Vormittag.", "Am Abend."], "answer": 0, "why": "She takes the place „von 15 bis 17 Uhr“, which is in the afternoon." } ] },
      { "audio": { "scene": "In der Kantine", "lines": [
          { "s": "Herr Falk", "v": "m1", "t": "Mahlzeit, Frau Ito! Was gibt es heute? Wieder Fisch?" },
          { "s": "Frau Ito", "v": "f1", "t": "Ja, Fisch mit Reis. Den nehme ich. Und Sie?" },
          { "s": "Herr Falk", "v": "m1", "t": "Ich mag keinen Fisch. Und die Gemüsesuppe ist mir zu wenig." },
          { "s": "Frau Ito", "v": "f1", "t": "Es gibt auch noch Hähnchen mit Pommes." },
          { "s": "Herr Falk", "v": "m1", "t": "Lecker, das esse ich! Setzen wir uns ans Fenster?" } ] },
        "items": [ { "type": "mc", "q": "Was isst Herr Falk?", "options": ["Fisch.", "Suppe.", "Hähnchen."], "answer": 2, "why": "About „Hähnchen mit Pommes“ he says „das esse ich“; the fish is for Frau Ito." } ] },
      { "audio": { "scene": "Vor dem Deutschkurs", "lines": [
          { "s": "Amira", "v": "f2", "t": "Oh nein, ich glaube, mein Kursbuch liegt zu Hause!" },
          { "s": "Davit", "v": "m2", "t": "Schau mal, da in deiner Tasche ist es doch. Neben dem Heft." },
          { "s": "Amira", "v": "f2", "t": "Ach ja, zum Glück! Aber wo ist meine Brille? Die ist nicht da." },
          { "s": "Davit", "v": "m2", "t": "Vielleicht hast du sie im Auto vergessen." },
          { "s": "Amira", "v": "f2", "t": "Nein, die liegt noch zu Hause auf dem Küchentisch." } ] },
        "items": [ { "type": "mc", "q": "Was hat Amira zu Hause vergessen?", "options": ["Das Buch.", "Die Brille.", "Das Heft."], "answer": 1, "why": "The glasses are missing: „die liegt noch zu Hause auf dem Küchentisch“." } ] },
      { "audio": { "scene": "Auf einer Feier", "lines": [
          { "s": "Frau Wendt", "v": "f1", "t": "Und was machen Sie beruflich, Herr Barros? Sind Sie auch Lehrer, wie Ihre Frau?" },
          { "s": "Herr Barros", "v": "m1", "t": "Nein, nein. In Chile war ich Verkäufer in einem Schuhgeschäft. Aber jetzt fahre ich Bus, hier in der Stadt." },
          { "s": "Frau Wendt", "v": "f1", "t": "Ach, wie interessant! Macht das Spaß?" },
          { "s": "Herr Barros", "v": "m1", "t": "Ja, sehr. Nur das frühe Aufstehen ist schwer." } ] },
        "items": [ { "type": "mc", "q": "Was ist Herr Barros jetzt von Beruf?", "options": ["Busfahrer.", "Lehrer.", "Verkäufer."], "answer": 0, "why": "He says „jetzt fahre ich Bus“; he was a shop assistant in Chile." } ] },
      { "audio": { "scene": "Im Büro", "lines": [
          { "s": "Chef", "v": "m2", "t": "Frau Radu, Sie möchten im August Urlaub machen. Drei Wochen, richtig?" },
          { "s": "Frau Radu", "v": "f2", "t": "Ja, Herr Engel. Ich möchte meine Eltern in Rumänien besuchen." },
          { "s": "Chef", "v": "m2", "t": "Drei Wochen sind leider zu lang, im August haben wir viel Arbeit. Gehen auch zwei?" },
          { "s": "Frau Radu", "v": "f2", "t": "Ja, das ist in Ordnung. Dann nehme ich im Oktober noch eine Woche." },
          { "s": "Chef", "v": "m2", "t": "Sehr gut." } ] },
        "items": [ { "type": "mc", "q": "Wie lange hat Frau Radu im August Urlaub?", "options": ["Eine Woche.", "Drei Wochen.", "Zwei Wochen."], "answer": 2, "why": "The boss asks „Gehen auch zwei?“ and she agrees; the third week is in October." } ] } ] },
    { "blocks": [
      { "audio": { "scene": "Durchsage in der Sprachschule", "lines": [ { "s": "Sprecherin", "v": "f1", "t": "Guten Morgen, liebe Kursteilnehmer! Heute ist die Prüfung für die Kurse A1 und A2. Bitte machen Sie jetzt Ihre Handys aus und legen Sie sie vorne auf den Tisch. Die Prüfung beginnt in zehn Minuten. Viel Erfolg!" } ] },
        "items": [ { "type": "rf", "q": "Die Prüfung hat schon begonnen.", "answer": false, "why": "It starts later: „Die Prüfung beginnt in zehn Minuten“." } ] },
      { "audio": { "scene": "Durchsage in der U-Bahn", "lines": [ { "s": "Sprecher", "v": "m1", "t": "Liebe Fahrgäste, wegen Bauarbeiten hält diese U-Bahn heute nicht am Marktplatz. Sie möchten zum Marktplatz? Dann steigen Sie bitte an der nächsten Station aus und nehmen Sie den Bus Nummer 30. Vielen Dank." } ] },
        "items": [ { "type": "rf", "q": "Zum Marktplatz fährt heute ein Bus.", "answer": true, "why": "Passengers for Marktplatz should „nehmen Sie den Bus Nummer 30“." } ] },
      { "audio": { "scene": "Durchsage in einer Firma", "lines": [ { "s": "Sprecherin", "v": "f2", "t": "Liebe Mitarbeiterinnen und Mitarbeiter, vor dem Eingang steht ein weißes Auto mit offenen Fenstern. Es regnet! Gehört das Auto Ihnen? Dann gehen Sie bitte schnell nach draußen und machen Sie die Fenster zu." } ] },
        "items": [ { "type": "rf", "q": "Das Auto soll an einem anderen Ort parken.", "answer": false, "why": "The owner should only close the windows: „machen Sie die Fenster zu“." } ] },
      { "audio": { "scene": "Durchsage im Supermarkt", "lines": [ { "s": "Sprecher", "v": "m2", "t": "Liebe Kundinnen und Kunden, wir suchen neue Kolleginnen und Kollegen! Möchten Sie bei uns an der Kasse arbeiten? Sie müssen keinen Brief schreiben. Sprechen Sie einfach heute mit Frau Harms an der Information. Wir freuen uns auf Sie!" } ] },
        "items": [ { "type": "rf", "q": "Sie möchten im Supermarkt arbeiten. Sie können heute zur Information gehen.", "answer": true, "why": "Interested people should talk „heute mit Frau Harms an der Information“." } ] } ] },
    { "blocks": [
      { "audio": { "scene": "Nachricht von einem Kollegen", "lines": [ { "s": "Herr Stein", "v": "m1", "t": "Guten Morgen, Frau Celik, hier ist Stein. Ich sitze noch im Zug und komme erst um elf ins Büro. Um zehn kommt aber ein Kunde, Herr Wolter. Können Sie ihm bitte einen Kaffee geben? Den Vertrag habe ich bei mir, den müssen Sie nicht suchen. Danke!" } ] },
        "items": [ { "type": "mc", "q": "Was soll Frau Celik machen?", "options": ["Den Vertrag suchen.", "Herrn Stein abholen.", "Dem Kunden Kaffee geben."], "answer": 2, "why": "He asks about the customer: „Können Sie ihm bitte einen Kaffee geben?“." } ] },
      { "audio": { "scene": "Nachricht von einer Kursteilnehmerin", "lines": [ { "s": "Noor", "v": "f2", "t": "Hallo Tomasz, hier ist Noor aus dem Deutschkurs. Am Freitag ist der Test, und ich verstehe die Grammatik nicht. Lernen wir zusammen? Heute muss ich arbeiten, aber morgen, am Mittwoch, habe ich Zeit. Am Donnerstag kommt meine Mutter zu Besuch. Ruf mich bitte an!" } ] },
        "items": [ { "type": "mc", "q": "Wann möchte Noor mit Tomasz lernen?", "options": ["Am Mittwoch.", "Am Donnerstag.", "Am Freitag."], "answer": 0, "why": "She has time „morgen, am Mittwoch“; Friday is the test itself." } ] },
      { "audio": { "scene": "Nachricht von einer Firma", "lines": [ { "s": "Frau Rieger", "v": "f1", "t": "Guten Tag, Herr Omar, hier ist die Gärtnerei Rieger. Ihre Bewerbung gefällt uns sehr gut. Wir möchten Sie gern kennenlernen. Kommen Sie bitte am 8. April um neun Uhr zu uns. Ihr Zeugnis haben wir schon bekommen, aber bringen Sie bitte Ihren Führerschein mit. Auf Wiederhören!" } ] },
        "items": [ { "type": "mc", "q": "Was soll Herr Omar mitbringen?", "options": ["Sein Zeugnis.", "Seinen Führerschein.", "Seine Bewerbung."], "answer": 1, "why": "She says „bringen Sie bitte Ihren Führerschein mit“; the other papers have arrived." } ] },
      { "audio": { "scene": "Nachricht von einem Freund", "lines": [ { "s": "Kamil", "v": "m2", "t": "Hallo Katka, hier ist Kamil. Ich habe endlich eine neue Arbeit! Ich fange am ersten März in einer Bank an. Die Bank ist gleich neben meiner Wohnung, ich kann also zu Fuß gehen. Bus und Fahrrad brauche ich nicht mehr. Heute Abend feiern wir, kommst du?" } ] },
        "items": [ { "type": "mc", "q": "Wie kommt Kamil zu seiner neuen Arbeit?", "options": ["Zu Fuß.", "Mit dem Bus.", "Mit dem Fahrrad."], "answer": 0, "why": "The bank is next to his flat: „ich kann also zu Fuß gehen“." } ] },
      { "audio": { "scene": "Nachricht von der Sprachschule", "lines": [ { "s": "Frau Albrecht", "v": "f1", "t": "Guten Tag, Frau Santos, hier ist die Sprachschule Wellenweg. Unser Ausflug nach Lübeck ist am Samstag. Der Bus fährt um acht Uhr ab. Bitte seien Sie schon um Viertel vor acht an der Schule. Um neun Uhr sind wir dann in Lübeck. Bis Samstag!" } ] },
        "items": [ { "type": "mc", "q": "Wann soll Frau Santos an der Schule sein?", "options": ["Um 8.00 Uhr.", "Um 7.45 Uhr.", "Um 9.00 Uhr."], "answer": 1, "why": "She should be there „schon um Viertel vor acht“; the bus leaves at eight." } ] } ] } ] },
  "schreiben": { "tasks": [
    { "prompt": "Ihre Freundin Thuy Pham möchte einen Deutschkurs in der Sprachschule „Horizont“ machen. Helfen Sie ihr und schreiben Sie die fünf fehlenden Informationen in das Formular.",
      "story": "Thuy Pham ist 29 Jahre alt und in Hanoi in Vietnam geboren. Seit März lebt sie in Rostock. Sie ist Verkäuferin und arbeitet jeden Tag von 8 bis 14 Uhr in einem Blumengeschäft. Deshalb kann sie nur am Abend lernen. Mit ihren Eltern spricht Thuy Vietnamesisch, in der Schule hat sie Englisch gelernt. Den Kurs A1 hat sie schon gemacht, jetzt möchte sie den Kurs A2 besuchen. Ihre Telefonnummer ist 0171 39200 68.",
      "fields": [
        { "label": "Familienname", "value": "Pham" },
        { "label": "Vorname", "value": "Thuy" },
        { "label": "Geburtsort", "answer": ["Hanoi", "Hanoi, Vietnam", "Hanoi (Vietnam)", "Hanoi in Vietnam"] },
        { "label": "Wohnort", "value": "Rostock" },
        { "label": "Beruf", "answer": ["Verkäuferin", "Verkäuferin in einem Blumengeschäft", "Verkaeuferin"] },
        { "label": "Muttersprache", "answer": ["Vietnamesisch"] },
        { "label": "Telefon", "value": "0171 39200 68" },
        { "label": "Kurs (A1, A2 oder B1)", "answer": ["A2", "A 2", "Kurs A2"] },
        { "label": "Kurszeit (Vormittag oder Abend)", "answer": ["Abend", "am Abend", "abends"] } ] },
    { "prompt": "Sie haben morgen einen Termin beim Amt und kommen später zur Arbeit. Schreiben Sie an Ihre Chefin, Frau Reuter.",
      "points": ["Warum schreiben Sie?", "Wann kommen Sie morgen zur Arbeit?", "Bis wann arbeiten Sie morgen?"],
      "model": "Sehr geehrte Frau Reuter,\n\nich habe morgen um neun Uhr einen Termin beim Amt. Deshalb komme ich leider später, um elf Uhr, zur Arbeit. Ich arbeite dann bis 19 Uhr. Ist das in Ordnung?\n\nMit freundlichen Grüßen\nIbrahim Keita" } ] },
  "sprechen": { "tasks": [
    { "prompt": "Stellen Sie sich vor. Sprechen Sie zu jeder Karte ein bis zwei Sätze. Danach: Buchstabieren Sie bitte Ihren Wohnort. Wie ist Ihre Telefonnummer?",
      "cards": ["Name?", "Alter?", "Land?", "Wohnort?", "Sprachen?", "Beruf?", "Hobby?"],
      "phrases": ["Mein Name ist …", "Ich bin … Jahre alt.", "Ich komme aus …", "Seit … wohne ich in …", "Ich spreche …", "Ich arbeite bei … / als …", "Ich suche Arbeit als …", "Am Wochenende … ich gern."],
      "model": "Guten Tag! Mein Name ist Amadou Diallo. Ich bin 31 Jahre alt und komme aus dem Senegal. Seit einem Jahr wohne ich in Rostock. Ich spreche Französisch, Wolof und Deutsch. In meinem Land war ich Elektriker. Hier suche ich Arbeit. Am Wochenende spiele ich gern Gitarre.\nMein Wohnort ist Rostock: R – O – S – T – O – C – K. Meine Telefonnummer ist drei – eins – sieben – null – fünf – acht." },
    { "prompt": "Fragen Sie und antworten Sie. Stellen Sie zu jeder Karte eine Frage zum Thema und geben Sie auch eine Antwort.",
      "themes": [
        { "title": "Arbeit", "points": ["Beruf", "Pause", "Kollegen", "Büro", "Urlaub", "anfangen"] },
        { "title": "Deutsch lernen", "points": ["Lehrerin", "Hausaufgaben", "Wörterbuch", "Kurs", "sprechen", "Prüfung"] } ],
      "phrases": ["Was sind Sie von Beruf?", "Wann beginnt …?", "Wie lange dauert …?", "Wie heißt …?", "Ich fange um … an.", "Die Pause dauert …", "Das ist nicht so leicht."],
      "model": "A: Wann fangen Sie morgens an? \n B: Ich fange um sieben Uhr an. \n A: Wie lange dauert Ihre Pause? \n B: Die Pause dauert 30 Minuten. \n A: Sind Ihre Kollegen nett? \n B: Ja, sehr nett. \n A: Wie heißt Ihre Lehrerin? \n B: Sie heißt Frau Pohl. \n A: Wann machen Sie Ihre Hausaufgaben? \n B: Am Abend, nach dem Essen." },
    { "prompt": "Formulieren Sie zu jeder Karte eine Bitte und reagieren Sie auf die Bitte.",
      "cards": ["ein Wort (buchstabieren)", "langsam (sprechen)", "der Computer (helfen)", "ein Blatt Papier", "das Licht (anmachen)", "der Schlüssel"],
      "phrases": ["Können Sie das bitte buchstabieren?", "Sprechen Sie bitte …", "Können Sie mir bitte helfen?", "Machen Sie bitte … an.", "Ja, gern.", "Einen Moment, ich komme gleich."],
      "model": "A: Können Sie das Wort bitte buchstabieren? \n B: Ja, gern: T – I – S – C – H. \n A: Sprechen Sie bitte langsam. \n B: Oh, Entschuldigung. Natürlich. \n A: Mein Computer geht nicht. Können Sie mir bitte helfen? \n B: Einen Moment, ich komme gleich. \n A: Geben Sie mir bitte den Schlüssel für das Büro. \n B: Hier, bitte." } ] }
});
