registerTest({
  "id": "b1-02",
  "level": "B1",
  "format": "B1",
  "title": "Leben im Verein",
  "summary": "Joining a rowing club, a roof garden, evening courses, 30 km/h in towns, helping at an animal shelter and working from home",
  "lesen": {
    "parts": [
      {
        "context": "Sie lesen eine E-Mail von Paulina an ihre Freundin Greta.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Betreff: Ich sitze jetzt im Boot!",
                "body": "Liebe Greta,\n\nentschuldige, dass ich mich so lange nicht gemeldet habe! Seit dem Umzug nach Wallstadt sind schon fünf Monate vergangen. Die neue Arbeit hat mir von Anfang an Spaß gemacht, aber abends saß ich meistens allein in meiner Wohnung. Meine Kollegen sind nett, doch fast alle haben kleine Kinder und fahren nach der Arbeit sofort nach Hause.\n\nIrgendwann hat meine Vermieterin gesagt: „Gehen Sie doch in einen Verein, so lernt man hier Leute kennen!“ Ich habe zuerst gelacht. Vereine, das war für mich etwas für Rentner. Ein paar Tage später bin ich aber am Fluss spazieren gegangen und habe eine Gruppe beim Rudern gesehen. Eine Frau hat mir vom Boot aus zugerufen, ob ich mitmachen will. In der nächsten Woche war ich beim Probetraining.\n\nDas war vielleicht peinlich! Beim Einsteigen bin ich gleich ins Wasser gefallen. Alle haben gelacht, aber sehr freundlich, und jemand hat mir trockene Sachen geliehen. Danach haben wir zusammen Kartoffelsalat gegessen, und ich habe mich gefühlt, als ob ich schon immer dabei gewesen wäre. Noch am selben Abend habe ich mich angemeldet.\n\nJetzt trainiere ich zweimal pro Woche. Mein Rücken, der mir vom vielen Sitzen immer wehgetan hat, macht keine Probleme mehr. Billig ist der Verein zwar nicht, aber im ersten Jahr zahlen neue Mitglieder nur die Hälfte. Dafür muss jeder an zehn Stunden im Jahr mithelfen. Ich habe schon das Bootshaus gestrichen, zusammen mit einem pensionierten Richter und einer Schülerin. So verschiedene Leute würde ich sonst nie treffen!\n\nAm 14. Juni feiern wir unser großes Sommerfest am Fluss. An Rennen nehme ich noch nicht teil, dafür bin ich nicht gut genug. Aber ich verkaufe Kuchen. Hast du nicht Lust zu kommen? Du kannst natürlich bei mir übernachten. Sag mir einfach bis Ende Mai Bescheid.\n\nGanz liebe Grüße\nPaulina"
              }
            ],
            "items": [
              { "type": "rf", "q": "Paulina war nach dem Umzug mit ihrer neuen Stelle unzufrieden.", "answer": false, "why": "The new job „hat mir von Anfang an Spaß gemacht“." },
              { "type": "rf", "q": "Paulina hatte früher keine gute Meinung von Vereinen.", "answer": true, "why": "She laughed at first: „Vereine, das war für mich etwas für Rentner“." },
              { "type": "rf", "q": "Paulina wurde schon nach dem ersten Training Mitglied.", "answer": true, "why": "After the trial training: „Noch am selben Abend habe ich mich angemeldet“." },
              { "type": "rf", "q": "Seit Paulina rudert, hat sie Schmerzen im Rücken.", "answer": false, "why": "The opposite: her back „macht keine Probleme mehr“." },
              { "type": "rf", "q": "Die Mitglieder müssen auch für den Verein arbeiten.", "answer": true, "why": "Everyone has to help „zehn Stunden im Jahr“." },
              { "type": "rf", "q": "Paulina rudert beim Sommerfest in einem Rennen mit.", "answer": false, "why": "„An Rennen nehme ich noch nicht teil“; she sells cake." }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen zwei Texte aus der Presse: über einen Garten in der Stadt und über eine Köchin im Internet.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Tomaten statt Autos",
                "body": "Früher parkten hier Autos, heute wachsen hier Tomaten, Bohnen und Erdbeeren. Auf dem obersten Deck des Parkhauses am Breslauer Ring hat ein Verein von Anwohnern einen Garten angelegt. Die Idee hatte die Architektin Yasemin Polat. Von ihrem Fenster aus sah sie jeden Tag, dass das Deck fast immer leer war. In den Straßen rundherum gibt es dagegen kaum Grün.\n\nPolat schrieb an die Besitzer des Parkhauses und rechnete mit einer Absage. Doch schon nach einer Woche kam die Antwort: Der Verein darf die Fläche fünf Jahre lang kostenlos nutzen. Er muss nur das Wasser bezahlen. Schwieriger war es, die Erde nach oben zu bringen. Weil der Aufzug zu klein war, trugen siebzig Helfer an einem einzigen Wochenende mehr als tausend Säcke die Treppen hinauf.\n\nEigene Beete gibt es auf dem Dach nicht. Alle arbeiten zusammen, und die Ernte wird sonntags unter denen verteilt, die gerade da sind. „Am Anfang gab es darüber Diskussionen“, erzählt Polat. „Manche wollten lieber ein eigenes Stück haben. Heute sind alle froh, denn so kümmert sich immer jemand um die Pflanzen, auch in den Ferien.“\n\nMitmachen kann jeder, Vorkenntnisse sind nicht nötig. Im Herbst will der Verein außerdem Bienen auf das Dach holen. Ein Imker aus der Nachbarschaft hat schon seine Hilfe angeboten."
              }
            ],
            "items": [
              { "type": "mc", "q": "In diesem Text geht es darum, …", "options": ["wie Nachbarn einen ungenutzten Platz verändert haben.", "warum in der Stadt Parkplätze fehlen.", "wie man auf dem Balkon Gemüse anbaut."], "answer": 0, "why": "Residents turned the parking deck that was „fast immer leer“ into a garden." },
              { "type": "mc", "q": "Die Besitzer des Parkhauses …", "options": ["haben den Vorschlag zuerst abgelehnt.", "bezahlen das Wasser für die Pflanzen.", "verlangen von dem Verein keine Miete."], "answer": 2, "why": "The club may use the area „fünf Jahre lang kostenlos“; it pays for the water itself." },
              { "type": "mc", "q": "Was sagt Yasemin Polat über die Arbeit im Garten?", "options": ["Jeder kümmert sich um sein eigenes Beet.", "Es ist von Vorteil, dass alles allen gehört.", "In den Ferien fehlen oft Helfer."], "answer": 1, "why": "There are no private beds, and „so kümmert sich immer jemand um die Pflanzen, auch in den Ferien“." }
            ]
          },
          {
            "texts": [
              {
                "title": "Oma Trudes Küche",
                "body": "Gertrud Hollmann ist 79 Jahre alt, trägt eine geblümte Schürze und hat mehr Fans als mancher Fußballspieler. Jeden Freitag zeigt sie im Internet, wie man alte Gerichte kocht: Linsensuppe, Apfelkuchen oder Fleisch, das vier Stunden im Ofen bleibt. Über 300 000 Menschen schauen ihr dabei zu.\n\nAngefangen hat alles mit ihrem Enkel Malte. Als er zum Studium auszog, rief er ständig an, weil er ein Rezept brauchte. Hollmann hatte aber nie etwas aufgeschrieben. Deshalb filmte Malte sie einfach beim Kochen. Die Videos waren nur für ihn gedacht. Ein Freund fand sie so lustig, dass er Malte überredete, sie öffentlich zu zeigen.\n\nVor der Kamera macht die alte Dame alles so wie immer. Wenn etwas anbrennt, wird das nicht herausgeschnitten. „Das passiert doch jedem“, sagt sie. Genau das mögen ihre Zuschauer, die meisten sind jünger als dreißig. Viele schreiben ihr, dass sie sich vorher nie an den Herd getraut haben.\n\nMehrere Firmen wollten schon mit ihr Werbung für Fertigsuppen machen. Hollmann hat immer abgelehnt, obwohl man ihr viel Geld geboten hat. „Ich esse so etwas nicht, also empfehle ich es auch nicht“, sagt sie. Ein Kochbuch wird es dagegen bald geben. Im Moment schreibt Malte dafür die Rezepte auf, und seine Großmutter probiert, ob die Mengen stimmen."
              }
            ],
            "items": [
              { "type": "mc", "q": "In diesem Text geht es um …", "options": ["einen Studenten, der Koch werden möchte.", "eine alte Frau, die mit einfachen Kochvideos Erfolg hat.", "gesunde Ernährung für ältere Menschen."], "answer": 1, "why": "The 79-year-old shows old dishes online and „Über 300 000 Menschen schauen ihr dabei zu“." },
              { "type": "mc", "q": "Die ersten Videos wurden gemacht, weil …", "options": ["Gertrud Hollmann bekannt werden wollte.", "ein Freund für ein Projekt darum gebeten hatte.", "der Enkel die Rezepte seiner Großmutter brauchte."], "answer": 2, "why": "Malte needed recipes, she had never written any down, and the videos were „nur für ihn gedacht“." },
              { "type": "mc", "q": "Gertrud Hollmann …", "options": ["macht keine Werbung für Produkte, die sie selbst nicht isst.", "verkauft seit Kurzem ein eigenes Kochbuch.", "zeigt in ihren Videos nie, wenn etwas nicht gelingt."], "answer": 0, "why": "She refused soup adverts: „Ich esse so etwas nicht, also empfehle ich es auch nicht“." }
            ]
          }
        ]
      },
      {
        "context": "Sieben Personen suchen im Programm der Vereine und Kursanbieter in ihrer Stadt einen passenden Kurs.",
        "options": [
          { "key": "a", "title": "Rückenschule am Mittag", "text": "In nur 30 Minuten trainieren Sie Ihren Rücken, ideal für die Mittagspause. Montag bis Donnerstag um 12.30 Uhr. Sportkleidung ist nicht nötig." },
          { "key": "b", "title": "Chor Klangfarben", "text": "Wir singen Pop und Filmmusik und suchen neue Stimmen. Noten müssen Sie nicht lesen können. Proben mittwochs 19.30 Uhr, zweimal im Jahr geben wir ein Konzert." },
          { "key": "c", "title": "Gitarre für Anfänger", "text": "Lernen Sie in einer kleinen Gruppe Ihre ersten Lieder. Zehn Abende, dienstags 18 Uhr. Ein eigenes Instrument ist Voraussetzung, wir verleihen keine Gitarren." },
          { "key": "d", "title": "Nähen am Wochenende", "text": "An einem Samstag und Sonntag nähen Sie Ihre erste Tasche. Für Teilnehmer ohne Erfahrung. Nähmaschinen stehen bereit, der Stoff ist im Preis enthalten." },
          { "key": "e", "title": "Kochen ohne Fleisch", "text": "Schnelle Gerichte mit Gemüse aus der Region. Vier Abende, donnerstags 18 bis 21 Uhr, anschließend essen wir gemeinsam. Nur für Erwachsene." },
          { "key": "f", "title": "Schwimmen lernen mit 50 plus", "text": "Es ist nie zu spät! In warmem Wasser und ohne Stress lernen Sie bei uns schwimmen. Kleine Gruppen, freitags 9 Uhr, nur für Nichtschwimmer." },
          { "key": "g", "title": "Töpfern für Groß und Klein", "text": "Eltern und Kinder ab 5 Jahren machen zusammen Tassen, Schalen und Tiere aus Ton. Samstags 10 bis 12 Uhr. Die fertigen Stücke dürfen Sie mitnehmen." },
          { "key": "h", "title": "Tanzen für Paare", "text": "Walzer, Tango und mehr für Tänzer mit Grundkenntnissen. Sonntags um 17 Uhr. Bitte melden Sie sich nur zu zweit an." },
          { "key": "i", "title": "Fahrrad selbst reparieren", "text": "Bremsen einstellen, Reifen wechseln, Licht prüfen: Bringen Sie Ihr Rad mit, wir zeigen Ihnen, wie es geht. Samstag, 13 bis 17 Uhr. Werkzeug vorhanden." },
          { "key": "j", "title": "Theatergruppe Rampenlicht", "text": "Für unser neues Stück suchen wir Spieler zwischen 16 und 25 Jahren. Proben montags und donnerstags ab 18 Uhr. Erfahrung brauchst du nicht." }
        ],
        "blocks": [
          {
            "items": [
              { "type": "match", "q": "Frau Bertram ist 63. Als Kind hat sie nicht schwimmen gelernt, und vor tiefem Wasser hat sie Angst. Das möchte sie endlich ändern.", "answer": "f", "why": "The course is „nur für Nichtschwimmer“ over 50, „ohne Stress“." },
              { "type": "match", "q": "Kilian möchte ein Instrument lernen. Weil er nicht weiß, ob es ihm gefällt, will er vorher keines kaufen, sondern eins leihen.", "answer": "0", "why": "The guitar course requires an own instrument: „wir verleihen keine Gitarren“; the choir teaches no instrument." },
              { "type": "match", "q": "Herr Osei sitzt den ganzen Tag im Büro. Er möchte etwas für seine Gesundheit tun, hat aber nach der Arbeit keine Zeit.", "answer": "a", "why": "The back training is „ideal für die Mittagspause“." },
              { "type": "match", "q": "Dilara ist 19 und möchte auf der Bühne eine Rolle spielen. Das hat sie noch nie gemacht. Singen mag sie nicht.", "answer": "j", "why": "The theatre group looks for players „zwischen 16 und 25 Jahren“ without experience." },
              { "type": "match", "q": "Robert möchte am Samstag gemeinsam mit seiner sechsjährigen Tochter etwas Kreatives machen.", "answer": "g", "why": "The pottery course is for „Eltern und Kinder ab 5 Jahren“ on Saturdays." },
              { "type": "match", "q": "Magdalena möchte nähen lernen. Unter der Woche hat sie keine Zeit, und Geräte hat sie nicht.", "answer": "d", "why": "The weekend course is for beginners and „Nähmaschinen stehen bereit“." },
              { "type": "match", "q": "Das Ehepaar Lindner sucht ein gemeinsames Hobby für einen Abend unter der Woche. Beide lieben Musik und treten gern vor Publikum auf.", "answer": "b", "why": "The choir meets „mittwochs 19.30 Uhr“ and gives concerts; the dance course is on Sundays." }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen in einer Zeitschrift Kommentare zu der Frage, ob Autos in der ganzen Stadt höchstens 30 Kilometer pro Stunde fahren sollen. Ist die Person für Tempo 30 in der ganzen Stadt?",
        "blocks": [
          {
            "texts": [{ "title": "Björn, 44, Kiel", "body": "Ich fahre seit zwanzig Jahren Taxi. Vor Schulen und Kindergärten finde ich es völlig richtig, langsam zu fahren. Aber auf den großen Straßen, auf denen kaum jemand zu Fuß geht? Dort würden meine Fahrgäste nur mehr Zeit verlieren und mehr bezahlen. Man sollte genau hinschauen, wo es nötig ist, und nicht überall dieselbe Regel einführen." }],
            "items": [{ "type": "rf", "q": "Björn", "answer": false, "why": "He accepts it near schools but does not want „überall dieselbe Regel“." }]
          },
          {
            "texts": [{ "title": "Annika, 33, Erfurt", "body": "Unsere Wohnung liegt an einer Hauptstraße. Bei offenem Fenster kann mein Baby nicht schlafen. Im letzten Sommer gab es hier eine Baustelle, und alle mussten langsam fahren. Das waren die schönsten Wochen des Jahres! Warum nur die Leute in den Nebenstraßen Ruhe haben dürfen, verstehe ich nicht. Alle Bewohner einer Stadt haben das gleiche Recht darauf." }],
            "items": [{ "type": "rf", "q": "Annika", "answer": true, "why": "She loved the slow weeks and says all residents „haben das gleiche Recht darauf“." }]
          },
          {
            "texts": [{ "title": "Vincent, 52, Trier", "body": "Als Arzt in der Notaufnahme sehe ich jede Woche Menschen, die angefahren wurden. Wer mit fünfzig unterwegs ist, kann oft nicht mehr rechtzeitig bremsen. Man sagt, dass man durch langsames Fahren Zeit verliert. Das mag sein, aber es sind meistens nur zwei oder drei Minuten. Ein Menschenleben sollte uns das wert sein, und zwar auf jeder Straße." }],
            "items": [{ "type": "rf", "q": "Vincent", "answer": true, "why": "Saving lives is worth a few minutes, „und zwar auf jeder Straße“." }]
          },
          {
            "texts": [{ "title": "Jolanta, 39, Hannover", "body": "Viele glauben, dass die Luft besser wird, wenn alle langsamer fahren. Ich bin da nicht so sicher. Bei uns im Viertel wurde das ein Jahr lang getestet: Es gab mehr Stau, und sogar der Bus kam ständig zu spät. Wer den Verkehr verbessern will, sollte lieber mehr Radwege bauen. Den Test muss man wirklich nicht auf alle Straßen ausweiten." }],
            "items": [{ "type": "rf", "q": "Jolanta", "answer": false, "why": "After more traffic jams she says the test should „nicht auf alle Straßen“ be extended." }]
          },
          {
            "texts": [{ "title": "Heinz, 71, Halle", "body": "Ich gebe zu, dass ich früher selbst gern schnell gefahren bin. Und als mein Sohn mir von der Idee erzählte, habe ich nur den Kopf geschüttelt. Jetzt bin ich aber meistens zu Fuß unterwegs, und meine Augen sind nicht mehr die besten. An großen Straßen habe ich oft Angst. Seitdem denke ich: Mein Sohn hat recht, das muss kommen." }],
            "items": [{ "type": "rf", "q": "Heinz", "answer": true, "why": "He changed his mind: „Mein Sohn hat recht, das muss kommen“." }]
          },
          {
            "texts": [{ "title": "Fatou, 27, Köln", "body": "Ich fahre jeden Tag mit dem Rad zur Arbeit, und Autos, die mich mit fünfzig überholen, machen mir keinen Spaß. Trotzdem halte ich nichts davon, die ganze Stadt zu bremsen. Dann suchen sich die Fahrer nämlich Wege durch die kleinen Wohnstraßen, weil sie dort genauso schnell sind. Und genau da spielen die Kinder. Damit hätte niemand etwas gewonnen." }],
            "items": [{ "type": "rf", "q": "Fatou", "answer": false, "why": "„Trotzdem halte ich nichts davon, die ganze Stadt zu bremsen“." }]
          },
          {
            "texts": [{ "title": "Ruben, 30, Passau", "body": "Bei uns weiß doch kein Mensch mehr, wie schnell er fahren darf. Hier dreißig, hundert Meter weiter fünfzig, nachts wieder etwas anderes. Neulich habe ich deshalb ein Schild übersehen und musste Strafe zahlen. Ich fahre wirklich gern Auto, aber dieses Durcheinander nervt mich. Eine einzige niedrige Grenze vom ersten bis zum letzten Haus, das wäre endlich klar und fair." }],
            "items": [{ "type": "rf", "q": "Ruben", "answer": true, "why": "He wants „Eine einzige niedrige Grenze vom ersten bis zum letzten Haus“." }]
          }
        ]
      },
      {
        "context": "Sie sind Mitglied in einem Sportverein und möchten im Vereinshaus eine Geburtstagsfeier machen. Sie lesen die Regeln.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Regeln für private Feiern im Vereinshaus",
                "body": "Wer kann den Saal mieten?\nDer Saal steht allen Mitgliedern zur Verfügung, die seit mindestens einem Jahr im Verein sind. Andere Personen können ihn nicht mieten, auch nicht gegen einen höheren Preis. Das Mitglied muss während der ganzen Feier selbst anwesend sein.\n\nReservierung und Bezahlung\nReservieren Sie bitte mindestens vier Wochen vorher im Vereinsbüro. Die Miete beträgt 80 Euro pro Tag. Zusätzlich zahlen Sie 150 Euro Kaution. Diese bekommen Sie zurück, wenn bei der Kontrolle nach der Feier alles in Ordnung ist. Bei einer Absage bis sieben Tage vor dem Termin kostet Sie das nichts, danach müssen Sie die halbe Miete bezahlen.\n\nEssen und Getränke\nSpeisen dürfen Sie selbst mitbringen oder liefern lassen. Getränke kaufen Sie dagegen bitte über den Verein. Eine Preisliste liegt im Büro. Was Sie nicht öffnen, nehmen wir zurück. Die Küche dürfen Sie nur zum Aufwärmen benutzen, nicht zum Kochen.\n\nLärm\nAb 22 Uhr müssen Fenster und Türen geschlossen bleiben, und die Musik muss leiser sein. Um 1 Uhr endet jede Feier. Rauchen ist nur im Hof erlaubt.\n\nNach der Feier\nBringen Sie Tische und Stühle an ihren Platz zurück, und fegen Sie den Boden. Das Putzen der Toiletten übernimmt unsere Reinigungsfirma. Ihren Müll nehmen Sie bitte mit nach Hause. Den Schlüssel geben Sie am nächsten Tag bis 12 Uhr im Büro ab."
              }
            ],
            "items": [
              { "type": "mc", "q": "Den Saal mieten können …", "options": ["alle Personen, die eine höhere Miete zahlen.", "Mitglieder, die schon länger im Verein sind.", "auch Freunde von Mitgliedern."], "answer": 1, "why": "Only members „die seit mindestens einem Jahr im Verein sind“ can rent it." },
              { "type": "mc", "q": "Wer drei Tage vor der Feier absagt, …", "options": ["bekommt die Kaution nicht zurück.", "muss nichts bezahlen.", "zahlt einen Teil der Miete."], "answer": 2, "why": "Later than seven days before, „müssen Sie die halbe Miete bezahlen“." },
              { "type": "mc", "q": "Bei privaten Feiern …", "options": ["muss man die Getränke beim Verein kaufen.", "darf man in der Küche ein Essen kochen.", "darf man kein eigenes Essen mitbringen."], "answer": 0, "why": "„Getränke kaufen Sie dagegen bitte über den Verein“; own food is allowed." },
              { "type": "mc", "q": "Nach der Feier muss man …", "options": ["die Toiletten putzen.", "den Müll selbst mitnehmen.", "noch in der Nacht den Schlüssel abgeben."], "answer": 1, "why": "„Ihren Müll nehmen Sie bitte mit nach Hause“." }
            ]
          }
        ]
      }
    ]
  },
  "hoeren": {
    "parts": [
      {
        "context": "Sie hören Nachrichten auf dem Telefon, Durchsagen und Informationen im Radio.",
        "blocks": [
          {
            "audio": {
              "scene": "Nachricht vom Trainer",
              "lines": [{ "s": "Trainer", "v": "m1", "t": "Hallo, hier ist Matthias vom Volleyballverein. Unser Training am Donnerstag findet statt, aber nicht in der Halle, denn dort wird gerade der Boden erneuert. Wir treffen uns deshalb auf dem Sportplatz hinter der Schule. Die Uhrzeit bleibt gleich, also halb sieben. Bälle und Netz habe ich im Auto. Denkt bitte an etwas zu trinken, der Kiosk dort ist nämlich zu. Falls es regnet, schreibe ich euch am Donnerstag bis 16 Uhr eine Nachricht. Bis dann!" }]
            },
            "items": [
              { "type": "rf", "q": "Das Training am Donnerstag beginnt später als sonst.", "answer": false, "why": "„Die Uhrzeit bleibt gleich, also halb sieben“; only the place changes." },
              { "type": "mc", "q": "Was sollen die Spieler mitbringen?", "options": ["Bälle.", "Getränke.", "Regenkleidung."], "answer": 1, "why": "„Denkt bitte an etwas zu trinken“ because the kiosk is closed." }
            ]
          },
          {
            "audio": {
              "scene": "Durchsage im Kaufhaus",
              "lines": [{ "s": "Sprecherin", "v": "f1", "t": "Liebe Kundinnen und Kunden, wir haben eine Bitte an die Besitzer eines silbernen Kombis mit Berliner Kennzeichen. Ihr Wagen steht vor der Einfahrt für unsere Lieferanten. Bitte fahren Sie ihn sofort weg. Und noch ein Hinweis für alle: Heute schließen wir ausnahmsweise schon um 18 Uhr, weil wir mit allen Mitarbeitern unser Jubiläum feiern. Morgen sind wir wieder bis 20 Uhr für Sie da. Dann bekommen Sie auf alle Schuhe zwanzig Prozent Rabatt. Wir wünschen Ihnen noch einen angenehmen Einkauf." }]
            },
            "items": [
              { "type": "rf", "q": "Das Kaufhaus schließt heute früher als normalerweise.", "answer": true, "why": "„Heute schließen wir ausnahmsweise schon um 18 Uhr“." },
              { "type": "mc", "q": "Was ist morgen im Kaufhaus anders?", "options": ["Schuhe sind billiger.", "Es gibt eine Feier für alle Kunden.", "Die Einfahrt ist gesperrt."], "answer": 0, "why": "Tomorrow there is „auf alle Schuhe zwanzig Prozent Rabatt“; the party is today and for staff." }
            ]
          },
          {
            "audio": {
              "scene": "Wetterbericht im Radio",
              "lines": [{ "s": "Radiosprecherin", "v": "f2", "t": "Und nun das Wetter für die nächsten Tage. Heute Nachmittag bleibt es im ganzen Land trocken, und die Sonne scheint bei 24 Grad. In der Nacht ziehen dann von Westen her Gewitter auf, und es kann starken Wind geben. Stellen Sie also am besten Ihre Gartenmöbel ins Haus. Morgen regnet es den ganzen Tag, und mit 15 Grad wird es deutlich kühler. Zum Wochenende hin wird es langsam wieder freundlicher, aber richtig warm wird es erst in der nächsten Woche." }]
            },
            "items": [
              { "type": "rf", "q": "Schon heute Nachmittag gibt es Gewitter.", "answer": false, "why": "The afternoon stays dry; storms arrive „In der Nacht“." },
              { "type": "mc", "q": "Wie wird das Wetter morgen?", "options": ["Warm und windig.", "Trocken, aber kühl.", "Nass und kälter als heute."], "answer": 2, "why": "Tomorrow „regnet es den ganzen Tag“ and it gets „deutlich kühler“." }
            ]
          },
          {
            "audio": {
              "scene": "Nachricht aus der Musikschule",
              "lines": [{ "s": "Frau Jansen", "v": "f1", "t": "Guten Tag, Herr Petrov, hier spricht Jansen von der Musikschule. Es geht um den Klavierunterricht für Ihre Tochter. Sie stand ja auf der Warteliste, und jetzt ist ein Platz frei geworden, und zwar mittwochs um 16 Uhr. Die Lehrerin ist Frau Albers. Das Mädchen kann am nächsten Mittwoch kommen und eine Stunde ausprobieren, das kostet nichts. Erst danach müssen Sie sich entscheiden. Ein Klavier zu Hause ist übrigens am Anfang nicht nötig. Geben Sie mir bitte nur kurz Bescheid, ob Ihre Tochter am Mittwoch kommt." }]
            },
            "items": [
              { "type": "rf", "q": "Die Tochter von Herrn Petrov kann jetzt Unterricht bekommen.", "answer": true, "why": "She was on the waiting list and now „ist ein Platz frei geworden“." },
              { "type": "mc", "q": "Die erste Stunde …", "options": ["findet ohne die Lehrerin statt.", "muss man nicht bezahlen.", "ist nur möglich, wenn man ein Klavier hat."], "answer": 1, "why": "She can try one lesson, „das kostet nichts“." }
            ]
          },
          {
            "audio": {
              "scene": "Veranstaltungstipp im Radio",
              "lines": [{ "s": "Radiosprecher", "v": "m2", "t": "Unser Tipp für Sonntag: Im Stadtpark findet wieder das große Fest der Vereine statt. Mehr als vierzig Gruppen stellen sich vor, von der Feuerwehr bis zum Schachclub. Kinder können Judo ausprobieren oder auf einem Pony reiten. Neu ist in diesem Jahr das Konzert am Abend mit drei Bands aus der Region. Der Eintritt zum Fest ist frei, nur für das Konzert brauchen Sie eine Karte. Die bekommen Sie in der Touristeninformation, aber nicht mehr am Sonntag vor Ort. Und lassen Sie das Auto lieber stehen, denn rund um den Park sind die Straßen gesperrt." }]
            },
            "items": [
              { "type": "rf", "q": "Auf dem Fest gibt es zum ersten Mal ein Abendkonzert.", "answer": true, "why": "„Neu ist in diesem Jahr das Konzert am Abend“." },
              { "type": "mc", "q": "Wer das Konzert hören möchte, …", "options": ["bezahlt dafür keinen Eintritt.", "kann am Sonntag im Park eine Karte kaufen.", "muss sich vor dem Fest eine Karte besorgen."], "answer": 2, "why": "Tickets are sold in the tourist office, „aber nicht mehr am Sonntag vor Ort“." }
            ]
          }
        ]
      },
      {
        "context": "Sie möchten in Ihrer Freizeit in einem Tierheim helfen und nehmen an einem Informationsabend teil.",
        "blocks": [
          {
            "audio": {
              "scene": "Informationsabend im Tierheim",
              "lines": [
                { "s": "Herr Wieland", "v": "m1", "t": "Guten Abend und herzlich willkommen im Tierheim Sonnenhof! Ich heiße Georg Wieland und leite das Haus seit sechs Jahren. Schön, dass so viele gekommen sind. Letztes Jahr saßen hier nur acht Leute, heute mussten wir noch Stühle aus dem Keller holen." },
                { "s": "Herr Wieland", "v": "m1", "t": "Kurz zu uns: Das Tierheim gehört nicht der Stadt, wie viele denken, sondern einem Verein. Die Stadt gibt uns zwar einen kleinen Betrag, aber das meiste Geld kommt von Menschen, die uns etwas spenden. Zurzeit leben hier vierzig Hunde, sechzig Katzen und einige Kaninchen. Viele Hunde wurden in den letzten Jahren sehr schnell angeschafft, oft einfach übers Internet. Dann merkten die Besitzer, wie viel Zeit so ein Tier braucht. Das ist inzwischen der häufigste Grund, warum Hunde zu uns kommen." },
                { "s": "Herr Wieland", "v": "m1", "t": "Nun zu Ihrer Hilfe. Die meisten von Ihnen möchten wahrscheinlich mit den Hunden spazieren gehen. Das freut uns, aber dafür müssen Sie zuerst einen kurzen Kurs besuchen. Er dauert einen Samstag, und meine Kollegin zeigt Ihnen dort, wie man einen Hund sicher führt. Bezahlen müssen Sie dafür nichts. Und bitte seien Sie nicht enttäuscht: Die ersten Male gehen Sie immer mit einem erfahrenen Helfer zusammen." },
                { "s": "Herr Wieland", "v": "m1", "t": "Es gibt aber auch andere Aufgaben. Am dringendsten suchen wir im Moment Menschen mit Führerschein, die Tiere zum Arzt bringen. Für das Büro und den Garten haben wir dagegen genug Leute." },
                { "s": "Herr Wieland", "v": "m1", "t": "Wie oft Sie kommen, entscheiden Sie selbst. Einmal im Monat ist genauso willkommen wie dreimal pro Woche. Eines ist mir aber sehr wichtig: Wenn Sie einen Termin zugesagt haben, dann kommen Sie auch. Die Tiere warten auf Sie, und unser Team ist klein. Wenn Sie krank sind, rufen Sie einfach an." },
                { "s": "Herr Wieland", "v": "m1", "t": "So, jetzt habe ich genug geredet. Normalerweise würde ich Ihnen nun die Tiere zeigen. Um diese Uhrzeit schlafen aber die meisten schon, und sie sollen ihre Ruhe haben. Kommen Sie doch am Sonntag zwischen zehn und zwölf Uhr vorbei, dann führe ich Sie herum. Heute liegt am Ausgang eine Liste. Tragen Sie dort bitte Ihren Namen ein und schreiben Sie dazu, welche Aufgabe Sie interessiert. Vielen Dank!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Das Tierheim bekommt sein Geld vor allem …", "options": ["von der Stadt.", "durch den Verkauf von Tieren.", "durch Spenden."], "answer": 2, "why": "„das meiste Geld kommt von Menschen, die uns etwas spenden“." },
              { "type": "mc", "q": "Warum kommen die meisten Hunde ins Tierheim?", "options": ["Die Besitzer hatten sich vorher nicht genug Gedanken gemacht.", "Die Besitzer sind umgezogen.", "Die Tiere sind alt oder krank."], "answer": 0, "why": "Dogs were bought „sehr schnell“ and then owners noticed how much time they need." },
              { "type": "mc", "q": "Wer mit den Hunden spazieren gehen möchte, …", "options": ["muss schon Erfahrung mit Hunden haben.", "muss vorher einen kostenlosen Kurs machen.", "darf von Anfang an allein gehen."], "answer": 1, "why": "„dafür müssen Sie zuerst einen kurzen Kurs besuchen“, which costs nothing." },
              { "type": "mc", "q": "Was sagt Herr Wieland über die Termine?", "options": ["Man soll mindestens einmal pro Woche kommen.", "Man soll zu vereinbarten Terminen auch wirklich kommen.", "Man kann ohne Termin kommen, wann man möchte."], "answer": 1, "why": "Important to him: „Wenn Sie einen Termin zugesagt haben, dann kommen Sie auch“." },
              { "type": "mc", "q": "Was sollen die Gäste heute noch tun?", "options": ["Sich in eine Liste eintragen.", "Die Tiere besuchen.", "Einen Termin für den Kurs auswählen."], "answer": 0, "why": "At the exit there is a list: „Tragen Sie dort bitte Ihren Namen ein“; animals only on Sunday." }
            ]
          }
        ]
      },
      {
        "context": "Sie warten beim Friseur und hören, wie sich zwei Nachbarn unterhalten: Meike und Tobias.",
        "blocks": [
          {
            "audio": {
              "scene": "Beim Friseur",
              "lines": [
                { "s": "Tobias", "v": "m2", "t": "Hallo Meike! Dich habe ich ja lange nicht gesehen. Warst du im Urlaub?" },
                { "s": "Meike", "v": "f2", "t": "Hallo Tobias! Nein, schön wäre es. Ich bin fast jeden Abend im Gemeindehaus. Unsere Theatergruppe hat doch am Freitag Premiere." },
                { "s": "Tobias", "v": "m2", "t": "Ach ja, die Plakate habe ich gesehen. Es ist eine Komödie, stimmt's?" },
                { "s": "Meike", "v": "f2", "t": "Ja, sie spielt in einem Hotel, in dem alles schiefgeht. Wir haben sie selbst geschrieben. Das hat fast ein Jahr gedauert, aber es war die beste Zeit überhaupt. Wir haben bei den Treffen so viel gelacht, dass sich die Leute im Haus nebenan beschwert haben." },
                { "s": "Tobias", "v": "m2", "t": "Und welche Rolle spielst du? Die Chefin?" },
                { "s": "Meike", "v": "f2", "t": "Ich spiele gar nicht mit. Letztes Jahr habe ich auf der Bühne meinen ganzen Text vergessen, das reicht mir. Ich mache die Kostüme. Das liegt mir viel mehr." },
                { "s": "Tobias", "v": "m2", "t": "Und läuft alles gut?" },
                { "s": "Meike", "v": "f2", "t": "Leider nicht. Gestern hat sich unser Hauptdarsteller den Fuß gebrochen, beim Fensterputzen!" },
                { "s": "Tobias", "v": "m2", "t": "Oh je! Müsst ihr die Premiere jetzt verschieben?" },
                { "s": "Meike", "v": "f2", "t": "Das haben wir kurz überlegt. Aber dann hatte jemand eine tolle Idee: Er spielt seine Rolle jetzt einfach mit Gips. In einem Hotel, in dem alles schiefgeht, passt das perfekt." },
                { "s": "Tobias", "v": "m2", "t": "Das ist ja großartig! Gibt es denn noch Karten?" },
                { "s": "Meike", "v": "f2", "t": "Für Freitag ist alles ausverkauft. Aber für Sonntagnachmittag haben wir noch welche. Soll ich dir zwei zurücklegen?" },
                { "s": "Tobias", "v": "m2", "t": "Gern, aber am besten gleich vier. Meine Eltern sind am Wochenende zu Besuch, die freuen sich bestimmt." },
                { "s": "Meike", "v": "f2", "t": "Das mache ich. Und du? Spielst du noch Tischtennis?" },
                { "s": "Tobias", "v": "m2", "t": "Nein, damit habe ich im Winter aufgehört. Mit dem Knie hatte ich zwar keine Probleme mehr, aber der Verein hat ständig Leute für alles Mögliche gesucht. Am Ende habe ich die Kasse gemacht, die Webseite und den Grill. Gespielt habe ich kaum noch." },
                { "s": "Meike", "v": "f2", "t": "Das kenne ich! Man muss auch mal Nein sagen können." },
                { "s": "Tobias", "v": "m2", "t": "Genau das habe ich nie gelernt. Jetzt gehe ich morgens vor der Arbeit laufen, ganz allein und ohne Termine. Das tut mir richtig gut." },
                { "s": "Meike", "v": "f2", "t": "Schade! Ich wollte dich nämlich gerade fragen, ob du uns am Sonntag beim Aufräumen der Bühne helfen kannst. Aber du hast ja Besuch." },
                { "s": "Tobias", "v": "m2", "t": "Siehst du, es geht schon wieder los! Aber für eine Stunde kann ich nach der Vorstellung bleiben. Mein Vater hilft sicher auch mit, der langweilt sich sonst." },
                { "s": "Meike", "v": "f2", "t": "Du bist ein Schatz! Dafür lade ich euch danach alle zur Suppe ein." },
                { "s": "Tobias", "v": "m2", "t": "Abgemacht. Oh, ich glaube, du bist dran. Und viel Glück am Freitag!" },
                { "s": "Meike", "v": "f2", "t": "Danke! Bis Sonntag!" }
              ]
            },
            "items": [
              { "type": "rf", "q": "Die Theatergruppe hat das Stück selbst verfasst.", "answer": true, "why": "Meike says „Wir haben sie selbst geschrieben“." },
              { "type": "rf", "q": "Meike steht am Freitag als Schauspielerin auf der Bühne.", "answer": false, "why": "„Ich spiele gar nicht mit“; she makes the costumes." },
              { "type": "rf", "q": "Die Premiere findet wegen des Unfalls später statt.", "answer": false, "why": "The actor simply plays „mit Gips“ and the premiere stays on Friday." },
              { "type": "rf", "q": "Tobias möchte mehr Karten, als Meike ihm zuerst angeboten hat.", "answer": true, "why": "She offers two; he answers „am besten gleich vier“." },
              { "type": "rf", "q": "Tobias hat wegen Schmerzen im Knie mit Tischtennis aufgehört.", "answer": false, "why": "The knee was fine; he had too many club jobs: „Gespielt habe ich kaum noch“." },
              { "type": "rf", "q": "Tobias macht heute lieber Sport ohne andere Leute.", "answer": true, "why": "He runs „ganz allein und ohne Termine“ and enjoys it." },
              { "type": "rf", "q": "Tobias ist bereit, am Sonntag nach dem Theater zu helfen.", "answer": true, "why": "„für eine Stunde kann ich nach der Vorstellung bleiben“." }
            ]
          }
        ]
      },
      {
        "context": "Die Moderatorin der Radiosendung „Stadtgespräch“ diskutiert mit dem Firmenchef Ulrich Thiele und der Programmiererin Grace Okafor über das Thema „Homeoffice für alle?“.",
        "options": [
          { "key": "a", "title": "Moderatorin" },
          { "key": "b", "title": "Ulrich Thiele" },
          { "key": "c", "title": "Grace Okafor" }
        ],
        "blocks": [
          {
            "audio": {
              "scene": "Radiosendung „Stadtgespräch“",
              "lines": [
                { "s": "Moderatorin", "v": "f1", "t": "Guten Tag, liebe Hörerinnen und Hörer, hier ist das Stadtgespräch. Morgens mit dem Kaffee an den Küchentisch statt in die volle Bahn: Für viele ist das heute normal. Aber ist Homeoffice wirklich gut für alle? Das frage ich Ulrich Thiele, er leitet eine Firma für Büromöbel, und Grace Okafor, die als Programmiererin arbeitet. Frau Okafor, wie oft sehen Sie Ihre Kollegen?" },
                { "s": "Grace Okafor", "v": "f2", "t": "Etwa zweimal im Jahr. Meine Firma sitzt in München, und ich wohne in einem Dorf an der Nordsee. Ohne Homeoffice hätte ich diese Stelle nie annehmen können. In meiner Gegend gibt es solche Arbeitsplätze einfach nicht." },
                { "s": "Moderatorin", "v": "f1", "t": "Herr Thiele, wäre das bei Ihnen auch möglich?" },
                { "s": "Ulrich Thiele", "v": "m1", "t": "Nein. Bei mir dürfen die Leute aus dem Büro zwei Tage pro Woche zu Hause arbeiten. An den anderen Tagen möchte ich sie sehen. Die besten Ideen entstehen nämlich nicht in einer Videokonferenz, sondern zufällig, zum Beispiel an der Kaffeemaschine." },
                { "s": "Grace Okafor", "v": "f2", "t": "Ehrlich gesagt habe ich an der Kaffeemaschine meistens nur über das Wetter gesprochen. Zu Hause kann ich mich viel besser konzentrieren. In meinem alten Büro saßen wir zu zwölft in einem Raum, und ständig hat jemand telefoniert." },
                { "s": "Moderatorin", "v": "f1", "t": "Ich muss sagen, mir geht es genau umgekehrt. Wenn ich zu Hause eine Sendung vorbereite, räume ich plötzlich den Schrank auf oder putze die Küche. Im Sender werde ich viel schneller fertig." },
                { "s": "Ulrich Thiele", "v": "m1", "t": "Das höre ich von einigen Mitarbeitern auch. Und es gibt noch ein Problem, über das wenig gesprochen wird. Zwei Drittel meiner Leute arbeiten in der Werkstatt oder im Lager. Die können keinen Schrank am Küchentisch bauen. Sie fragen mich: Warum dürfen die anderen zu Hause bleiben und wir nicht?" },
                { "s": "Moderatorin", "v": "f1", "t": "Und was antworten Sie?" },
                { "s": "Ulrich Thiele", "v": "m1", "t": "Ich habe lange überlegt. Jetzt bekommen die Kollegen in der Werkstatt drei freie Tage mehr im Jahr. Das kostet mich natürlich etwas, aber seitdem ist die Stimmung viel besser." },
                { "s": "Grace Okafor", "v": "f2", "t": "Das finde ich eine faire Lösung. Ich möchte aber auch sagen, dass bei mir nicht alles perfekt ist. Am Anfang saß ich oft noch um zehn Uhr abends am Computer. Ich musste erst lernen, Feierabend zu machen. Heute schalte ich um 17 Uhr das Gerät aus und gehe ans Meer." },
                { "s": "Moderatorin", "v": "f1", "t": "Und fühlen Sie sich manchmal einsam?" },
                { "s": "Grace Okafor", "v": "f2", "t": "Nein, denn ich habe im Dorf viele Freunde. Aber wer neu in einer Stadt ist und allein lebt, für den ist es sicher schwieriger." },
                { "s": "Ulrich Thiele", "v": "m1", "t": "Genau, und besonders die ganz jungen Leute. Unsere Auszubildenden müssen deshalb jeden Tag in die Firma kommen. Einen Beruf lernt man, indem man anderen zuschaut und viele Fragen stellt. Das funktioniert am Bildschirm nicht." },
                { "s": "Moderatorin", "v": "f1", "t": "Eine Hörerin hat uns geschrieben, dass sie zu Hause mehr für Strom und Heizung bezahlt. Sollten die Firmen dafür Geld geben?" },
                { "s": "Grace Okafor", "v": "f2", "t": "Mein Arbeitgeber hat mir einen guten Stuhl und einen großen Bildschirm gekauft, das hat mir gereicht. Dafür spare ich ja die Fahrkarte. Mehr Geld brauche ich nicht." },
                { "s": "Moderatorin", "v": "f1", "t": "Unsere Zeit ist fast um. Ich nehme aus diesem Gespräch mit, dass es keine Lösung gibt, die für jeden Beruf und jeden Menschen passt. Herzlichen Dank an meine Gäste! Nach den Nachrichten geht es weiter mit Musik." }
              ]
            },
            "items": [
              { "type": "match", "q": "Weil ich zu Hause arbeiten kann, habe ich eine Stelle, die es in meiner Region nicht gibt.", "answer": "c", "why": "Okafor lives by the North Sea and „Ohne Homeoffice hätte ich diese Stelle nie annehmen können“." },
              { "type": "match", "q": "Durch spontane Gespräche in der Firma kommt man auf gute Ideen.", "answer": "b", "why": "Thiele: the best ideas arise „zufällig, zum Beispiel an der Kaffeemaschine“; Okafor doubts it." },
              { "type": "match", "q": "Zu Hause werde ich leicht von der Arbeit abgelenkt.", "answer": "a", "why": "The presenter tidies the cupboard or cleans: „Im Sender werde ich viel schneller fertig“." },
              { "type": "match", "q": "Mitarbeiter, die nicht zu Hause arbeiten können, bekommen einen Ausgleich.", "answer": "b", "why": "Thiele gives workshop staff „drei freie Tage mehr im Jahr“." },
              { "type": "match", "q": "Früher habe ich im Homeoffice oft zu lange gearbeitet.", "answer": "c", "why": "Okafor „saß … oft noch um zehn Uhr abends am Computer“." },
              { "type": "match", "q": "Wer eine Ausbildung macht, sollte nicht im Homeoffice arbeiten.", "answer": "b", "why": "Thiele: trainees „müssen deshalb jeden Tag in die Firma kommen“." },
              { "type": "match", "q": "Für die Arbeit zu Hause brauche ich kein zusätzliches Geld von der Firma.", "answer": "c", "why": "Okafor got a chair and a screen and says „Mehr Geld brauche ich nicht“." },
              { "type": "match", "q": "Ob Homeoffice sinnvoll ist, hängt vom Beruf und von der Person ab.", "answer": "a", "why": "The presenter concludes there is no solution „die für jeden Beruf und jeden Menschen passt“." }
            ]
          }
        ]
      }
    ]
  },
  "schreiben": {
    "tasks": [
      {
        "prompt": "Sie sind seit einem Monat Mitglied in einem Verein. Ihr Freund Lukas wohnt in einer anderen Stadt und möchte wissen, wie es Ihnen dort gefällt. Schreiben Sie ihm eine E-Mail.",
        "points": ["Beschreiben Sie: Was machen Sie in dem Verein?", "Begründen Sie: Warum haben Sie diesen Verein gewählt?", "Laden Sie Ihren Freund zu einer Veranstaltung des Vereins ein."],
        "model": "Hallo Lukas,\n\nwie geht es dir? Ich bin jetzt seit einem Monat in einem Wanderverein. Jeden Sonntag laufen wir ungefähr fünfzehn Kilometer, und danach essen wir zusammen in einem Gasthaus.\n\nIch habe diesen Verein gewählt, weil ich mich mehr bewegen und gleichzeitig Deutsch sprechen wollte. Außerdem kostet er nur vier Euro im Monat. Die Leute sind sehr freundlich, obwohl die meisten älter sind als ich.\n\nAm 20. September feiern wir unser Herbstfest mit Musik und einem großen Grill. Möchtest du nicht kommen? Du könntest gern bei mir schlafen.\n\nViele Grüße\nAmir"
      },
      {
        "prompt": "Im Fernsehen lief eine Diskussion zum Thema „Fast Food“. Auf der Internetseite der Sendung hat jemand diesen Kommentar geschrieben. Schreiben Sie nun Ihre Meinung.",
        "quote": "Corinna, 21.40 Uhr: Fast Food macht dick und krank. Ich verstehe nicht, warum so viele Leute das essen. Wer keine Zeit zum Kochen hat, lebt einfach falsch!",
        "model": "Corinna hat recht, wenn sie sagt, dass Fast Food nicht gesund ist. Es enthält viel Fett, Salz und Zucker. Wer jeden Tag Burger und Pommes isst, bekommt wahrscheinlich irgendwann Probleme.\n\nAber ihre Kritik finde ich zu hart. Viele Menschen arbeiten im Schichtdienst oder haben kleine Kinder. Sie sind abends einfach zu müde, um lange zu kochen. Ich selbst esse etwa zweimal im Monat eine Pizza auf der Straße und habe kein schlechtes Gewissen.\n\nMeiner Meinung nach sollte man vor allem darauf achten, dass man meistens frisch isst. Dann ist eine Ausnahme kein Problem."
      },
      {
        "prompt": "Sie haben sich für einen Schwimmkurs angemeldet. Der Kurs beginnt am Montag, aber Sie können erst eine Woche später anfangen. Schreiben Sie an den Kursleiter, Herrn Brückner. Erklären Sie höflich Ihre Situation und fragen Sie, ob Sie trotzdem noch teilnehmen können.",
        "model": "Sehr geehrter Herr Brückner,\n\nich habe mich für Ihren Schwimmkurs ab Montag angemeldet. Leider bin ich in dieser Woche beruflich in Leipzig und kann deshalb erst beim zweiten Termin dabei sein. Könnte ich trotzdem noch teilnehmen? Über eine kurze Antwort würde ich mich freuen.\n\nMit freundlichen Grüßen\nElif Arslan"
      }
    ]
  },
  "sprechen": {
    "tasks": [
      {
        "prompt": "Ihre Trainerin hört nach zehn Jahren im Verein auf. Sie möchten mit der Gruppe eine Abschiedsfeier für sie organisieren. Besprechen Sie mit Ihrer Partnerin oder Ihrem Partner alle Stichpunkte. Bringen Sie eigene Ideen ein, gehen Sie auf die Ideen der anderen Person ein und einigen Sie sich.",
        "points": ["Wann und wo feiern?", "Wen einladen und wie?", "Essen und Getränke?", "Welches Geschenk und wer besorgt es?"],
        "phrases": ["Wir müssen noch überlegen, …", "Wie wäre es, wenn wir …?", "Ich fände es besser, …", "Da hast du recht.", "Das ist mir ehrlich gesagt zu teuer.", "Dann fassen wir noch einmal zusammen: …"],
        "model": "A: Hast du schon gehört, dass unsere Trainerin im Juli aufhört? Wir sollten eine Feier organisieren.\nB: Auf jeden Fall! Wie wäre es, wenn wir nach dem letzten Training in der Halle feiern?\nA: Ich fände es besser, im Park zu grillen. Im Juli ist es warm, und wir haben mehr Platz.\nB: Da hast du recht. Und wenn es regnet, gehen wir einfach in die Halle. Wen laden wir ein?\nA: Alle aus unserer Gruppe und auch die früheren Mitglieder. Ich könnte eine Nachricht schreiben.\nB: Super. Aber unsere Trainerin darf nichts davon wissen, es soll eine Überraschung sein.\nA: Klar! Jeder bringt einen Salat oder Kuchen mit, und wir kaufen die Getränke.\nB: Einverstanden. Was schenken wir ihr? Vielleicht ein Wochenende in einem Hotel?\nA: Das ist mir ehrlich gesagt zu teuer. Wie findest du ein Fotobuch mit Bildern von uns allen?\nB: Das ist viel persönlicher. Ich sammle die Fotos und bestelle das Buch.\nA: Dann fassen wir noch einmal zusammen: Ich lade alle ein und kaufe die Getränke, du machst das Fotobuch."
      },
      {
        "prompt": "Wählen Sie ein Thema und präsentieren Sie es. Sprechen Sie zu allen fünf Folien.",
        "themes": [
          { "title": "Soll man in der Freizeit ohne Bezahlung für andere arbeiten?", "points": ["Einstieg: Nennen Sie das Thema und sagen Sie kurz, worüber Sie nacheinander sprechen.", "Eigene Erfahrung: Was haben Sie selbst dazu erlebt?", "Ihr Herkunftsland: Wie ist es dort? Nennen Sie Beispiele.", "Bewertung: Was spricht dafür, was dagegen? Wie denken Sie darüber und warum?", "Schluss: Fassen Sie das Wichtigste zusammen und danken Sie dem Publikum."] },
          { "title": "Sport im Fitnessstudio oder draußen?", "points": ["Einstieg: Nennen Sie das Thema und sagen Sie kurz, worüber Sie nacheinander sprechen.", "Eigene Erfahrung: Was haben Sie selbst dazu erlebt?", "Ihr Herkunftsland: Wie ist es dort? Nennen Sie Beispiele.", "Bewertung: Was spricht dafür, was dagegen? Wie denken Sie darüber und warum?", "Schluss: Fassen Sie das Wichtigste zusammen und danken Sie dem Publikum."] }
        ],
        "phrases": ["Ich möchte Ihnen heute … vorstellen.", "Meine Präsentation hat vier Teile.", "Aus eigener Erfahrung kann ich sagen, dass …", "Bei uns ist das anders als in Deutschland.", "Dagegen spricht, dass …", "Zum Schluss möchte ich sagen, dass …"],
        "model": "Guten Tag! Ich möchte Ihnen heute das Thema „Arbeit ohne Bezahlung für andere“ vorstellen. Meine Präsentation hat vier Teile: meine Erfahrung, die Situation in meiner Heimat, die Vor- und Nachteile und meine Meinung.\n\nSeit einem Jahr helfe ich jeden Dienstag Kindern bei den Hausaufgaben. Am Anfang hatte ich Angst, dass mein Deutsch nicht gut genug ist. Aber die Kinder haben mich sogar verbessert.\n\nIn meinem Heimatland gibt es nicht so viele Vereine wie in Deutschland. Dort hilft man vor allem der Familie und den Nachbarn.\n\nEin Vorteil ist, dass man etwas Sinnvolles tut und neue Leute trifft. Dagegen spricht, dass man weniger Freizeit hat. Außerdem sollten wichtige Aufgaben, zum Beispiel die Pflege von Kranken, richtig bezahlt werden. Ich finde trotzdem, dass jeder ein paar Stunden im Monat helfen könnte.\n\nZum Schluss möchte ich sagen, dass ich selbst viel dabei gelernt habe. Vielen Dank fürs Zuhören. Gibt es Fragen?"
      },
      {
        "prompt": "Wenn Sie fertig sind: Gehen Sie auf die Rückmeldung und die Fragen. Geben Sie danach auch Ihrer Partnerin oder Ihrem Partner eine Rückmeldung zu ihrer oder seiner Präsentation und stellen Sie eine Frage.",
        "points": ["Rückmeldung: „Ich fand deine Präsentation sehr klar. Vieles davon war neu für mich.“", "Frage: „Was machst du, wenn du einmal keine Lust hast, zu helfen?“", "Frage: „Wie kann man Menschen überzeugen, die nie Sport machen?“", "Geben Sie eine Rückmeldung zur Präsentation Ihrer Partnerin oder Ihres Partners.", "Stellen Sie selbst eine Frage zu diesem Thema."],
        "phrases": ["Vielen Dank für das Lob.", "Darüber habe ich noch nicht nachgedacht, aber …", "Aus meiner Sicht …", "Besonders gut fand ich, dass …", "Ich würde gern noch wissen, …"],
        "model": "A: Ich fand deine Präsentation sehr klar. Vieles davon war neu für mich. Was machst du, wenn du einmal keine Lust hast, zu helfen?\nB: Vielen Dank für das Lob! Das passiert natürlich manchmal. Dann denke ich daran, dass die Kinder auf mich warten, und gehe trotzdem hin. Danach bin ich meistens froh.\nA: Das finde ich toll.\nB: Bei deiner Präsentation über Sport fand ich besonders gut, dass du die Preise verglichen hast. Ich würde gern noch wissen, wie man Menschen überzeugen kann, die nie Sport machen.\nA: Aus meiner Sicht sollte man klein anfangen, zum Beispiel mit einem Spaziergang in der Mittagspause. Und zusammen mit Freunden macht es mehr Spaß."
      }
    ]
  }
});
