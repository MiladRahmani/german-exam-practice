registerTest({
  "id": "a2-01",
  "level": "A2",
  "format": "A2",
  "title": "Eine neue Stadt",
  "summary": "Moving to a new town: neighbours, a department store, leisure ads, city transport, appointments",
  "lesen": {
    "parts": [
      {
        "context": "Sie lesen in der Zeitung einen Artikel über eine Frau und ihre Sonntagsspaziergänge.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Spaziergang mit Fremden",
                "body": "Vor drei Jahren ist Ilka Sommerfeld aus einem kleinen Dorf an der Nordsee nach Lindenfurt gezogen. Die 34-jährige Köchin hat hier eine Stelle in einem Krankenhaus bekommen. „Die Arbeit hat mir sofort gefallen“, erzählt sie. „Aber am Wochenende war ich immer allein. Ich habe hier niemanden gekannt.“\n\nDann hatte sie eine Idee: Sie hat im Supermarkt einen Zettel aufgehängt: „Wer geht mit mir am Sonntag spazieren?“ Zum ersten Treffen sind nur zwei Personen gekommen, ein Student aus Peru und eine Rentnerin. Heute sind es jeden Sonntag etwa 25 Leute. Sie treffen sich um elf Uhr am alten Stadttor und gehen zwei Stunden durch die Stadt.\n\nJede Woche plant eine andere Person den Weg. So lernt man Plätze kennen, die in keinem Reiseführer stehen. „Letzten Monat hat uns eine Frau den Garten auf dem Dach von ihrem Haus gezeigt“, sagt Sommerfeld. Die Spaziergänge kosten nichts. Nur wer danach mit ins Café geht, bezahlt dort sein Getränk selbst.\n\nIm Herbst möchte Sommerfeld auch einen Spaziergang für Familien mit kleinen Kindern anbieten. Er ist dann kürzer und endet auf einem Spielplatz. Dafür sucht sie noch Helfer, denn allein schafft sie das nicht. Zurück in ihr Dorf will sie nicht mehr: „Dort besuche ich gern meine Eltern. Aber meine Freunde sind jetzt hier.“"
              }
            ],
            "items": [
              {
                "type": "mc",
                "q": "Ilka Sommerfeld ist nach Lindenfurt gezogen, weil sie …",
                "options": ["dort Arbeit gefunden hat.", "dort Freunde hatte.", "näher bei ihren Eltern sein wollte."],
                "answer": 0,
                "why": "She 'hat hier eine Stelle in einem Krankenhaus bekommen'; she knew nobody and her parents live in the village."
              },
              {
                "type": "mc",
                "q": "Beim ersten Spaziergang …",
                "options": ["ist Ilka allein gegangen.", "waren nur wenige Leute dabei.", "waren etwa 25 Leute dabei."],
                "answer": 1,
                "why": "'Zum ersten Treffen sind nur zwei Personen gekommen'; 25 is the number today."
              },
              {
                "type": "mc",
                "q": "Den Weg für den Spaziergang …",
                "options": ["findet man in einem Reiseführer.", "plant immer Ilka.", "wählt jedes Mal jemand anders aus."],
                "answer": 2,
                "why": "'Jede Woche plant eine andere Person den Weg.'"
              },
              {
                "type": "mc",
                "q": "Die Teilnehmer …",
                "options": ["bekommen im Café ein Getränk umsonst.", "bezahlen etwas für den Spaziergang.", "können kostenlos mitgehen."],
                "answer": 2,
                "why": "'Die Spaziergänge kosten nichts', but the drink in the café is paid by each person."
              },
              {
                "type": "mc",
                "q": "Für die neuen Spaziergänge mit Familien …",
                "options": ["braucht Ilka noch Hilfe.", "braucht man mehr als zwei Stunden.", "sucht Ilka noch einen Spielplatz."],
                "answer": 0,
                "why": "'Dafür sucht sie noch Helfer'; the family walk is 'kürzer'."
              }
            ]
          }
        ]
      },
      {
        "context": "Sie sind im Kaufhaus Steinbach und lesen die Informationstafel. In welchen Stock gehen Sie?",
        "blocks": [
          {
            "texts": [
              {
                "title": "Kaufhaus Steinbach – Ihr Wegweiser",
                "body": "4. Stock: Restaurant „Dachgarten“ – Kinderbetreuung ab 3 Jahren – Reisebüro – Kundentoiletten\n3. Stock: Möbel – Lampen – Teppiche – Bettwäsche – Handtücher – Bilder und Spiegel\n2. Stock: Herrenmode – Herrenschuhe – Sportkleidung – Fahrräder – Koffer und Taschen\n1. Stock: Damenmode – Damenschuhe – Kinderkleidung – Spielwaren – Schneiderei: Wir ändern Ihre Kleidung\nErdgeschoss: Information – Geldautomat – Schmuck und Uhren – Parfüm und Kosmetik – Zeitschriften – Papier und Stifte – Blumen\nUntergeschoss: Lebensmittel – Bäckerei – Geschirr und Töpfe – Elektrogeräte für Küche und Bad – Telefone – Schlüsseldienst\n\nWir sind von Montag bis Samstag von 9.30 bis 20 Uhr für Sie da. Der Aufzug ist neben dem Eingang."
              }
            ],
            "items": [
              {
                "type": "mc",
                "q": "Ihre neue Hose ist zu lang. Jemand soll sie kürzer machen.",
                "options": ["1. Stock", "2. Stock", "anderer Stock"],
                "answer": 0,
                "why": "The 'Schneiderei: Wir ändern Ihre Kleidung' is on the first floor."
              },
              {
                "type": "mc",
                "q": "Sie brauchen für Ihre neue Wohnung eine Kaffeemaschine.",
                "options": ["3. Stock", "4. Stock", "anderer Stock"],
                "answer": 2,
                "why": "'Elektrogeräte für Küche und Bad' are in the Untergeschoss."
              },
              {
                "type": "mc",
                "q": "Ihr Neffe wird fünf. Sie möchten ihm ein Puzzle schenken.",
                "options": ["4. Stock", "1. Stock", "anderer Stock"],
                "answer": 1,
                "why": "'Spielwaren' are on the first floor; the fourth floor only has 'Kinderbetreuung'."
              },
              {
                "type": "mc",
                "q": "Sie möchten eine Woche nach Spanien fliegen und brauchen eine Beratung.",
                "options": ["2. Stock", "4. Stock", "anderer Stock"],
                "answer": 1,
                "why": "The 'Reisebüro' is on the fourth floor; the second floor only sells suitcases."
              },
              {
                "type": "mc",
                "q": "Sie haben kein Bargeld mehr und möchten Geld holen.",
                "options": ["Erdgeschoss", "Untergeschoss", "anderer Stock"],
                "answer": 0,
                "why": "The 'Geldautomat' is on the ground floor (Erdgeschoss)."
              }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen eine E-Mail von Florian an seine Freundin Marta.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Grüße aus Hallbrück",
                "body": "Liebe Marta,\n\nvielen Dank für deine Karte! Sie hängt schon in meiner neuen Küche. Seit drei Wochen wohne ich jetzt in Hallbrück, und langsam sind alle Kisten leer. Die Wohnung liegt im fünften Stock. Es gibt leider keinen Aufzug und keinen Balkon, aber der Blick über den Fluss ist toll.\n\nBeim Umzug hatte ich Pech. Der Fahrer hat mit meinen Möbeln im Stau gestanden und ist erst um neun Uhr abends angekommen. Zum Glück haben mir zwei Nachbarn beim Tragen geholfen. Danach haben wir zusammen Pizza bestellt, und so kenne ich jetzt schon ein paar Leute im Haus.\n\nZur Arbeit fahre ich mit der Straßenbahn. Eigentlich wollte ich mein Rad nehmen, aber auf dem Weg gibt es viele Baustellen, und das ist mir zu gefährlich. Meine Kollegen sind nett, nur das Essen in der Kantine schmeckt mir nicht. Deshalb nehme ich mir jetzt jeden Tag etwas von zu Hause mit.\n\nMir fehlt noch ein Schreibtisch. Im Internet habe ich einen gebrauchten gefunden, aber er ist zu schwer für mich allein. Du hast doch ein großes Auto! Kannst du am ersten Wochenende im Mai kommen und ihn mit mir abholen? Dann zeige ich dir auch die Stadt. Du kannst natürlich bei mir schlafen, das Sofa ist sehr bequem.\n\nViele Grüße\nFlorian"
              }
            ],
            "items": [
              {
                "type": "mc",
                "q": "Was gefällt Florian an seiner Wohnung?",
                "options": ["Der Aufzug.", "Die Aussicht.", "Der Balkon."],
                "answer": 1,
                "why": "'der Blick über den Fluss ist toll'; there is neither a lift nor a balcony."
              },
              {
                "type": "mc",
                "q": "Am Tag des Umzugs …",
                "options": ["sind die Möbel sehr spät gekommen.", "sind Möbel kaputtgegangen.", "musste Florian alles allein tragen."],
                "answer": 0,
                "why": "The driver 'ist erst um neun Uhr abends angekommen'; two neighbours helped to carry."
              },
              {
                "type": "mc",
                "q": "Florian fährt nicht mit dem Fahrrad zur Arbeit, weil …",
                "options": ["der Weg zu lang ist.", "er kein Fahrrad hat.", "er den Weg nicht sicher findet."],
                "answer": 2,
                "why": "Because of building sites 'das ist mir zu gefährlich'."
              },
              {
                "type": "mc",
                "q": "Mittags isst Florian …",
                "options": ["das Essen in der Kantine.", "sein eigenes Essen.", "mit Kollegen im Restaurant."],
                "answer": 1,
                "why": "'nehme ich mir jetzt jeden Tag etwas von zu Hause mit'."
              },
              {
                "type": "mc",
                "q": "Marta soll …",
                "options": ["Florian ihren Schreibtisch geben.", "ein Sofa mitbringen.", "Florian beim Transport helfen."],
                "answer": 2,
                "why": "He asks her to come with her car and collect the desk: 'ihn mit mir abholen'."
              }
            ]
          }
        ]
      },
      {
        "context": "Sechs Personen sind neu in Hallbrück und suchen im Internet nach Angeboten in der Stadt.",
        "options": [
          { "key": "a", "title": "Tanzhaus Rhythmus", "text": "Salsa und Tango für Anfänger, immer montags und mittwochs ab 20 Uhr. Sie haben keinen Partner? Kein Problem, kommen Sie allein! Die erste Stunde ist gratis." },
          { "key": "b", "title": "Kletterhalle Gipfel", "text": "Klettern für Jung und Alt, täglich von 10 bis 22 Uhr. Kinder ab sechs Jahren trainieren samstags in einer eigenen Gruppe mit Trainerin. Schuhe kann man leihen." },
          { "key": "c", "title": "Stadtchor Hallbrück", "text": "Wir singen Pop und Jazz und suchen neue Stimmen. Proben jeden Donnerstag um 19 Uhr in der Schillerschule. Noten müssen Sie nicht lesen können." },
          { "key": "d", "title": "Sprachcafé Globus", "text": "Bei uns treffen sich Menschen aus aller Welt und üben zusammen Spanisch, Arabisch oder Polnisch. Jeden Samstag um 15 Uhr, kostenlos und ohne Anmeldung." },
          { "key": "e", "title": "Rad und Tour", "text": "Radtouren mit Führung, jeden Sonntag um 9 Uhr, circa 50 Kilometer, nur für Erwachsene. Kein Rad? Für die Tour können Sie bei uns eins leihen. Kein Verkauf!" },
          { "key": "f", "title": "Reparatur-Treff", "text": "Toaster oder Radio kaputt? Unsere Helfer reparieren Ihre Geräte mit Ihnen zusammen. Jeden ersten Freitag im Monat ab 16 Uhr. Sie zahlen nur das Material." }
        ],
        "example": { "q": "Sina möchte abends tanzen lernen, aber sie hat keinen Tanzpartner.", "answer": "a" },
        "blocks": [
          {
            "items": [
              { "type": "match", "q": "Elena möchte am Wochenende ihr Spanisch verbessern und nichts dafür bezahlen.", "answer": "d", "why": "The Sprachcafé offers Spanish on Saturdays, 'kostenlos'." },
              { "type": "match", "q": "Familie Voss sucht für ihre achtjährige Tochter einen Sport am Wochenende.", "answer": "b", "why": "'Kinder ab sechs Jahren trainieren samstags'; the bike tours are only for adults." },
              { "type": "match", "q": "Timo möchte ein gebrauchtes Fahrrad kaufen.", "answer": "x", "why": "Rad und Tour only lends bikes ('Kein Verkauf!') and the Reparatur-Treff only repairs devices." },
              { "type": "match", "q": "Karim macht gern Musik, aber er kann keine Noten lesen.", "answer": "c", "why": "The choir says 'Noten müssen Sie nicht lesen können'." },
              { "type": "match", "q": "Die Lampe von Frau Albers funktioniert nicht mehr. Sie möchte keine neue kaufen.", "answer": "f", "why": "At the Reparatur-Treff helpers 'reparieren Ihre Geräte mit Ihnen zusammen'." }
            ]
          }
        ]
      }
    ]
  },
  "hoeren": {
    "parts": [
      {
        "context": "Sie hören Durchsagen, Nachrichten am Telefon und einen Text aus dem Radio.",
        "blocks": [
          {
            "audio": {
              "scene": "In der Straßenbahn",
              "lines": [
                { "s": "Durchsage", "v": "f1", "t": "Liebe Fahrgäste, wegen Bauarbeiten am Rathaus fährt die Linie sieben heute nicht bis zum Hauptbahnhof. Bitte steigen Sie an der Haltestelle Museum aus und nehmen Sie dort den Bus. Der Bus fährt alle zehn Minuten und hält direkt vor dem Bahnhof. Zu Fuß ist es leider sehr weit. Ab morgen früh fährt die Linie sieben wieder normal." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was sollen die Fahrgäste zum Hauptbahnhof heute tun?", "options": ["Am Rathaus aussteigen.", "Am Museum umsteigen.", "Zu Fuß gehen."], "answer": 1, "why": "'steigen Sie an der Haltestelle Museum aus und nehmen Sie dort den Bus'." }
            ]
          },
          {
            "audio": {
              "scene": "Nachricht am Telefon",
              "lines": [
                { "s": "Praxis", "v": "f2", "t": "Guten Tag, Frau Yilmaz, hier ist die Zahnarztpraxis Keller. Sie haben am Dienstag um halb neun einen Termin bei uns. Leider ist die Ärztin am Dienstag nicht da. Können Sie auch am Mittwoch kommen, zur gleichen Zeit? Am Donnerstag haben wir leider keinen Termin mehr frei. Bitte rufen Sie uns bis morgen Mittag zurück. Vielen Dank und auf Wiederhören." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wann kann Frau Yilmaz zur Zahnärztin kommen?", "options": ["Am Mittwoch um 8.30 Uhr.", "Am Mittwoch um 9.30 Uhr.", "Am Donnerstag um 8.30 Uhr."], "answer": 0, "why": "'am Mittwoch … zur gleichen Zeit' as the old appointment, 'um halb neun'." }
            ]
          },
          {
            "audio": {
              "scene": "Im Radio",
              "lines": [
                { "s": "Sprecher", "v": "m1", "t": "Und jetzt das Wetter für unsere Region. Heute Vormittag scheint noch die Sonne, bei angenehmen achtzehn Grad. Wenn Sie nach der Arbeit noch unterwegs sind, nehmen Sie aber einen Schirm mit, denn ab sechzehn Uhr regnet es. In der Nacht wird es kühl, nur noch sechs Grad. Am Wochenende kommt dann starker Wind aus dem Norden, aber es bleibt trocken." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wie ist das Wetter heute am späten Nachmittag?", "options": ["Sonnig.", "Windig.", "Nass."], "answer": 2, "why": "'ab sechzehn Uhr regnet es'; sun is in the morning and wind at the weekend." }
            ]
          },
          {
            "audio": {
              "scene": "In der Stadtbibliothek",
              "lines": [
                { "s": "Durchsage", "v": "f1", "t": "Liebe Besucherinnen und Besucher, es ist jetzt Viertel vor sieben. In fünfzehn Minuten schließen wir. Wenn Sie Bücher ausleihen möchten, kommen Sie bitte jetzt nach unten zur Information. Zurückgeben können Sie Bücher auch nachts am Automaten neben dem Eingang. Und noch ein Hinweis: Morgen ist Stadtfest. Deshalb öffnen wir erst um zwölf Uhr und nicht wie sonst um zehn." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wann macht die Bibliothek morgen auf?", "options": ["Um 7 Uhr.", "Um 12 Uhr.", "Um 10 Uhr."], "answer": 1, "why": "Tomorrow 'öffnen wir erst um zwölf Uhr und nicht wie sonst um zehn'." }
            ]
          },
          {
            "audio": {
              "scene": "Nachricht von einem Freund",
              "lines": [
                { "s": "Jakob", "v": "m2", "t": "Hallo Nele, hier ist Jakob. Ich stehe schon vor dem Kino, aber für unseren Film gibt es keine Karten mehr. Ins Theater möchte ich heute nicht, das ist mir zu teuer. Aber auf dem Marktplatz spielt um acht Uhr eine Band, und das kostet nichts. Hast du Lust? Dann treffen wir uns um halb acht am Brunnen. Ruf mich bitte schnell an!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was möchte Jakob heute Abend machen?", "options": ["Einen Film sehen.", "Ins Theater gehen.", "Musik hören."], "answer": 2, "why": "He suggests the marketplace, where 'um acht Uhr eine Band' plays." }
            ]
          }
        ]
      },
      {
        "context": "Leonie ist neu in der Stadt und spricht mit ihrem Freund Ole. Was macht Leonie an welchem Tag?",
        "options": [
          { "key": "a", "icon": "🏊", "title": "schwimmen" },
          { "key": "b", "icon": "🖼️", "title": "ins Museum" },
          { "key": "c", "icon": "🛋️", "title": "Möbel kaufen" },
          { "key": "d", "icon": "🏛️", "title": "ins Rathaus" },
          { "key": "e", "icon": "🍲", "title": "kochen" },
          { "key": "f", "icon": "💃", "title": "tanzen" },
          { "key": "g", "icon": "🩺", "title": "zum Arzt" },
          { "key": "h", "icon": "🚲", "title": "Rad fahren" },
          { "key": "i", "icon": "🎬", "title": "ins Kino" }
        ],
        "blocks": [
          {
            "audio": {
              "scene": "Leonie und Ole planen die Woche",
              "lines": [
                { "s": "Ole", "v": "m1", "t": "Hallo Leonie! Na, wie geht es dir in der neuen Stadt? Hast du am Montag Zeit? Wir können ins Kino gehen." },
                { "s": "Leonie", "v": "f1", "t": "Am Montag geht es leider nicht. Da habe ich einen Termin im Rathaus. Ich muss mich doch hier anmelden, und das dauert bestimmt lange." },
                { "s": "Ole", "v": "m1", "t": "Ja, das kenne ich. Und am Dienstag? Da fahre ich mit dem Rad an den See." },
                { "s": "Leonie", "v": "f1", "t": "Das klingt gut, aber mein Fahrrad ist noch bei meinen Eltern. Und am Dienstag kommt meine Schwester mit dem Auto. Wir kaufen einen Schrank und ein Regal. Meine Kleider liegen immer noch in Kisten!" },
                { "s": "Ole", "v": "m1", "t": "Oh je. Am Mittwoch gehe ich schwimmen. Kommst du mit?" },
                { "s": "Leonie", "v": "f1", "t": "Eigentlich gern, aber seit dem Umzug tut mir der Rücken weh. Am Mittwoch habe ich deshalb einen Termin beim Arzt, und danach bleibe ich lieber zu Hause." },
                { "s": "Ole", "v": "m1", "t": "Dann gute Besserung! Am Donnerstag ist der Eintritt im Stadtmuseum frei. Hast du das gewusst?" },
                { "s": "Leonie", "v": "f1", "t": "Ja, aber am Donnerstag haben mich meine Nachbarn eingeladen. Wir kochen zusammen in ihrer Küche, und jeder bringt etwas mit. Ich bringe das Gemüse." },
                { "s": "Ole", "v": "m1", "t": "Schön! Dann bleibt nur noch der Freitag. Im Kulturhaus gibt es einen Salsa-Abend." },
                { "s": "Leonie", "v": "f1", "t": "Tanzen? Mit meinem Rücken? Nein, danke! Aber deine erste Idee war gut. Den neuen Film möchte ich wirklich gern sehen." },
                { "s": "Ole", "v": "m1", "t": "Super, dann machen wir das am Freitag. Ich kaufe die Karten." }
              ]
            },
            "items": [
              { "type": "match", "q": "Montag", "answer": "d", "why": "On Monday she has 'einen Termin im Rathaus'." },
              { "type": "match", "q": "Dienstag", "answer": "c", "why": "'Wir kaufen einen Schrank und ein Regal'; Ole is the one who cycles." },
              { "type": "match", "q": "Mittwoch", "answer": "g", "why": "On Wednesday she has 'einen Termin beim Arzt'; only Ole goes swimming." },
              { "type": "match", "q": "Donnerstag", "answer": "e", "why": "With her neighbours: 'Wir kochen zusammen in ihrer Küche'." },
              { "type": "match", "q": "Freitag", "answer": "i", "why": "She wants to see 'den neuen Film' and refuses to dance; Ole buys the tickets." }
            ]
          }
        ]
      },
      {
        "context": "Sie hören Gespräche aus dem Alltag.",
        "blocks": [
          {
            "audio": {
              "scene": "Auf der Straße",
              "lines": [
                { "s": "Mann", "v": "m1", "t": "Entschuldigung, ich suche die Post. Sie war doch immer am Markt." },
                { "s": "Frau", "v": "f1", "t": "Ja, früher. Jetzt gibt es dort ein Café. Die Post ist im Supermarkt in der Gartenstraße." },
                { "s": "Mann", "v": "m1", "t": "Ist das weit?" },
                { "s": "Frau", "v": "f1", "t": "Nein. Gehen Sie geradeaus bis zur Apotheke und dann links. Nach fünfzig Metern sehen Sie den Supermarkt schon." },
                { "s": "Mann", "v": "m1", "t": "Vielen Dank!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wo ist die Post jetzt?", "options": ["In der Apotheke.", "Am Markt.", "Im Supermarkt."], "answer": 2, "why": "'Die Post ist im Supermarkt in der Gartenstraße'; it was at the market before." }
            ]
          },
          {
            "audio": {
              "scene": "Im Büro",
              "lines": [
                { "s": "Kollegin", "v": "f2", "t": "Herr Pohl, sind Sie mit Ihrer neuen Wohnung zufrieden?" },
                { "s": "Herr Pohl", "v": "m2", "t": "Ja, sie ist hell, und die Miete ist nicht zu hoch." },
                { "s": "Kollegin", "v": "f2", "t": "Und die Nachbarn? Früher hatten Sie da doch Probleme." },
                { "s": "Herr Pohl", "v": "m2", "t": "Jetzt nicht mehr, hier sind alle sehr ruhig. Aber abends suche ich immer lange einen Parkplatz. Gestern bin ich eine halbe Stunde herumgefahren!" },
                { "s": "Kollegin", "v": "f2", "t": "Oh, das ist ärgerlich." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Welches Problem hat Herr Pohl jetzt?", "options": ["Die Wohnung ist teuer.", "Er findet schwer einen Parkplatz.", "Die Nachbarn sind laut."], "answer": 1, "why": "'abends suche ich immer lange einen Parkplatz'; rent and neighbours are fine." }
            ]
          },
          {
            "audio": {
              "scene": "Zwei Freunde sprechen über eine Party",
              "lines": [
                { "s": "Britta", "v": "f1", "t": "Was bringst du am Samstag zur Party mit, Moritz?" },
                { "s": "Moritz", "v": "m1", "t": "Ich wollte eigentlich einen Kuchen backen, aber mein Ofen ist kaputt." },
                { "s": "Britta", "v": "f1", "t": "Dann bring doch Getränke mit." },
                { "s": "Moritz", "v": "m1", "t": "Die hat Karla schon gekauft. Ich mache lieber eine große Schüssel Obstsalat. Das mögen alle." },
                { "s": "Britta", "v": "f1", "t": "Gute Idee! Und ich kaufe noch Brot und Käse." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was bringt Moritz mit?", "options": ["Obst.", "Kuchen.", "Getränke."], "answer": 0, "why": "He makes 'eine große Schüssel Obstsalat'; his oven is broken and Karla has the drinks." }
            ]
          },
          {
            "audio": {
              "scene": "Am Schalter",
              "lines": [
                { "s": "Kundin", "v": "f2", "t": "Guten Tag, ich möchte eine Monatskarte für den Bus." },
                { "s": "Verkäufer", "v": "m2", "t": "Für die ganze Stadt? Die kostet zweiundsechzig Euro." },
                { "s": "Kundin", "v": "f2", "t": "Nein, ich fahre nur im Zentrum." },
                { "s": "Verkäufer", "v": "m2", "t": "Dann ist die kleine Karte richtig, für achtundvierzig Euro. Oder sind Sie Studentin? Dann bezahlen Sie nur fünfunddreißig." },
                { "s": "Kundin", "v": "f2", "t": "Nein, ich arbeite schon. Dann nehme ich die kleine Karte." },
                { "s": "Verkäufer", "v": "m2", "t": "Gern. Bitte schön." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wie viel bezahlt die Frau?", "options": ["35 Euro.", "48 Euro.", "62 Euro."], "answer": 1, "why": "She takes 'die kleine Karte', which costs 'achtundvierzig Euro'; she is not a student." }
            ]
          },
          {
            "audio": {
              "scene": "Zu Hause am Abend",
              "lines": [
                { "s": "Mann", "v": "m1", "t": "Dein Auto ist noch in der Werkstatt. Fährst du morgen mit dem Bus zur Arbeit?" },
                { "s": "Frau", "v": "f1", "t": "Nein, der braucht über eine Stunde." },
                { "s": "Mann", "v": "m1", "t": "Dann nimm doch mein Fahrrad." },
                { "s": "Frau", "v": "f1", "t": "Bei dem Regen? Nein, danke. Ich habe schon mit Sabine telefoniert. Sie hat den gleichen Weg und holt mich um halb acht mit dem Auto ab." },
                { "s": "Mann", "v": "m1", "t": "Das ist aber nett von ihr." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wie kommt die Frau morgen zur Arbeit?", "options": ["Mit dem Bus.", "Mit dem Fahrrad.", "Mit einer Bekannten im Auto."], "answer": 2, "why": "Sabine 'holt mich um halb acht mit dem Auto ab'." }
            ]
          }
        ]
      },
      {
        "context": "Sie hören im Radio ein Interview mit der Straßenbahnfahrerin Dilek Arslan.",
        "blocks": [
          {
            "audio": {
              "scene": "Im Radiostudio",
              "lines": [
                { "s": "Moderator", "v": "m1", "t": "Guten Morgen, liebe Hörerinnen und Hörer! Bei uns im Studio ist heute Dilek Arslan. Sie ist Straßenbahnfahrerin in unserer Stadt. Frau Arslan, war das schon als Kind Ihr Traum?" },
                { "s": "Dilek Arslan", "v": "f1", "t": "Nein, gar nicht. Als Kind wollte ich Tierärztin werden. Später habe ich in einem Hotel an der Rezeption gearbeitet. Die Gäste waren nett, aber ich war den ganzen Tag in einem Raum, und das hat mir nicht gefallen." },
                { "s": "Moderator", "v": "m1", "t": "Und wie sind Sie dann zur Straßenbahn gekommen?" },
                { "s": "Dilek Arslan", "v": "f1", "t": "Durch meinen Bruder. Er fährt hier seit vielen Jahren Bus. Er hat mir erzählt, dass die Stadt neue Fahrerinnen sucht. Da habe ich sofort eine Bewerbung geschrieben." },
                { "s": "Moderator", "v": "m1", "t": "War die Ausbildung schwer?" },
                { "s": "Dilek Arslan", "v": "f1", "t": "Die Technik war kein Problem für mich. Schwierig war nur das Lernen am Abend, weil meine Kinder damals noch klein waren. Nach vier Monaten habe ich die Prüfung gemacht und gleich beim ersten Mal bestanden." },
                { "s": "Moderator", "v": "m1", "t": "Herzlichen Glückwunsch! Wann beginnt denn Ihr Arbeitstag?" },
                { "s": "Dilek Arslan", "v": "f1", "t": "Das ist jede Woche anders. Wenn ich früh fahre, klingelt mein Wecker um drei Uhr. Aber das finde ich herrlich, denn morgens ist die Stadt ganz still. Den Dienst am Abend mag ich weniger. Dann sehe ich meine Familie kaum." },
                { "s": "Moderator", "v": "m1", "t": "Sprechen Sie auch mit den Fahrgästen?" },
                { "s": "Dilek Arslan", "v": "f1", "t": "Während der Fahrt darf ich das nicht. Aber an der letzten Haltestelle habe ich ein paar Minuten Pause. Dann fragen mich oft Touristen nach dem Weg, und ich helfe gern." },
                { "s": "Moderator", "v": "m1", "t": "Ist schon einmal etwas Lustiges passiert?" },
                { "s": "Dilek Arslan", "v": "f1", "t": "Oh ja! Einmal ist ein kleiner Hund ganz allein eingestiegen. Nach drei Haltestellen ist er wieder ausgestiegen. Er wollte zu seiner Besitzerin ins Büro!" },
                { "s": "Moderator", "v": "m1", "t": "Wunderbar! Und was sind Ihre Pläne?" },
                { "s": "Dilek Arslan", "v": "f1", "t": "Ab dem Sommer arbeite ich auch als Lehrerin für neue Fahrer. Aber zwei Tage in der Woche fahre ich weiter selbst. Das möchte ich nicht aufgeben." },
                { "s": "Moderator", "v": "m1", "t": "Vielen Dank für das Gespräch und gute Fahrt!" }
              ]
            },
            "items": [
              { "type": "rf", "q": "Frau Arslan war mit der Arbeit im Hotel nicht ganz zufrieden.", "answer": true, "why": "She was in one room all day, 'und das hat mir nicht gefallen'." },
              { "type": "rf", "q": "Ein Verwandter hat ihr von der Arbeit bei der Straßenbahn erzählt.", "answer": true, "why": "'Durch meinen Bruder … Er hat mir erzählt, dass die Stadt neue Fahrerinnen sucht.'" },
              { "type": "rf", "q": "Sie musste die Prüfung zweimal machen.", "answer": false, "why": "She passed 'gleich beim ersten Mal'." },
              { "type": "rf", "q": "Sie arbeitet lieber abends als morgens.", "answer": false, "why": "She finds mornings 'herrlich' and says 'Den Dienst am Abend mag ich weniger'." },
              { "type": "rf", "q": "Ab Sommer fährt sie nicht mehr selbst Straßenbahn.", "answer": false, "why": "'zwei Tage in der Woche fahre ich weiter selbst'." }
            ]
          }
        ]
      }
    ]
  },
  "schreiben": {
    "tasks": [
      {
        "prompt": "Sie ziehen am Samstag in eine neue Wohnung. Schreiben Sie eine Nachricht an Ihren Freund Emil.",
        "points": ["Bitten Sie Emil um Hilfe.", "Schreiben Sie, wann und wo Sie anfangen.", "Schreiben Sie, was Emil mitbringen soll."],
        "model": "Hallo Emil, am Samstag ziehe ich um. Kannst du mir bitte helfen? Wir fangen um neun Uhr in der Bachstraße 5 an. Bring bitte Handschuhe mit. Danke! Viele Grüße, Lea"
      },
      {
        "prompt": "In Ihrer neuen Wohnung ist es kalt, weil die Heizung nicht funktioniert. Schreiben Sie eine E-Mail an Ihre Vermieterin, Frau Reinhardt.",
        "points": ["Schreiben Sie, warum Sie schreiben.", "Schreiben Sie, seit wann es das Problem gibt.", "Schreiben Sie, wann Sie zu Hause sind."],
        "model": "Sehr geehrte Frau Reinhardt, leider funktioniert meine Heizung nicht. Seit Montag ist es in der Wohnung sehr kalt. Können Sie bitte einen Handwerker schicken? Ich bin jeden Tag ab 16 Uhr zu Hause. Vielen Dank! Mit freundlichen Grüßen, Lea Marin"
      }
    ]
  },
  "sprechen": {
    "tasks": [
      {
        "prompt": "Sie möchten Ihre Partnerin oder Ihren Partner kennenlernen. Stellen Sie zu jeder Karte eine Frage und antworten Sie auch selbst.",
        "cards": ["Wohnort?", "Wohnung?", "Nachbarn?", "Hobby?"],
        "phrases": ["Wo wohnen Sie?", "Wie groß ist …?", "Kennen Sie …?", "Was machen Sie gern in der Freizeit?", "Und Sie?"],
        "model": "A: Wo wohnen Sie?\nB: Ich wohne in Kassel, in der Nähe vom Bahnhof. Und Sie?\nA: Ich wohne in einem Dorf bei Kassel. Wie groß ist Ihre Wohnung?\nB: Sie hat zwei Zimmer und einen kleinen Balkon.\nA: Kennen Sie Ihre Nachbarn gut?\nB: Ja, wir trinken manchmal zusammen Kaffee. Was machen Sie gern in der Freizeit?\nA: Ich spiele Volleyball und höre gern Musik."
      },
      {
        "prompt": "Erzählen Sie: Wie leben Sie in Ihrer Stadt oder in Ihrem Dorf?",
        "points": ["Lieblingsplatz?", "Einkaufen?", "Bus, Bahn, Auto?", "Was fehlt?"],
        "phrases": ["Mein Lieblingsplatz ist …, weil …", "Ich kaufe meistens … ein.", "Zur Arbeit fahre ich mit …", "Leider gibt es kein …"],
        "model": "Ich lebe seit zwei Jahren in Kassel. Mein Lieblingsplatz ist der große Park, weil es dort ruhig ist. Im Sommer lese ich dort oft. Ich kaufe meistens im Supermarkt ein, aber samstags gehe ich auf den Markt. Das Gemüse ist dort sehr frisch. Ein Auto habe ich nicht. Zur Arbeit fahre ich mit der Straßenbahn, das dauert nur zehn Minuten. Leider gibt es in meinem Viertel kein Schwimmbad. Das finde ich schade, weil ich gern schwimme. Aber sonst gefällt mir die Stadt gut."
      },
      {
        "prompt": "Ihre Freundin Carla ist neu in der Stadt. Sie möchten ihr am Samstag zusammen die Stadt zeigen. Sie brauchen dafür zwei Stunden. Finden Sie einen Termin zwischen 9 und 19 Uhr. A sieht nur Kalender A, B sieht nur Kalender B.",
        "points": [
          "Kalender A: 9–11 Uhr frei | 11–14 Uhr Deutschkurs | 14–17 Uhr frei | 17–19 Uhr Tante besuchen",
          "Kalender B: 9–12 Uhr arbeiten | 12–14 Uhr frei | 14–15 Uhr Wohnung putzen | 15–19 Uhr frei"
        ],
        "phrases": ["Hast du um … Uhr Zeit?", "Da kann ich leider nicht, weil …", "Geht es bei dir auch später?", "Ja, das passt mir gut.", "Wo treffen wir uns?"],
        "model": "A: Wir wollen Carla am Samstag die Stadt zeigen. Hast du um neun Uhr Zeit?\nB: Nein, da kann ich leider nicht, weil ich bis zwölf Uhr arbeite. Geht es um zwölf?\nA: Leider nicht. Von elf bis zwei bin ich im Deutschkurs. Und um zwei Uhr?\nB: Da muss ich meine Wohnung putzen. Aber ab drei Uhr bin ich frei.\nA: Das passt mir gut. Ich habe bis fünf Uhr Zeit.\nB: Super, dann von drei bis fünf. Wo treffen wir uns?\nA: Vielleicht am Rathaus. Zuerst zeigen wir Carla die Altstadt.\nB: Gute Idee! Und danach essen wir ein Eis. Ich rufe Carla an."
      }
    ]
  }
});
