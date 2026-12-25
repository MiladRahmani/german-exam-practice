registerTest({
  "id": "a2-02",
  "level": "A2",
  "format": "A2",
  "title": "Berufe mit Geschichte",
  "summary": "Old and new jobs: a watchmaker, the town hall, job ads, a class reunion, a chimney sweep",
  "lesen": {
    "parts": [
      {
        "context": "Sie lesen in der Zeitung einen Artikel über eine Uhrmacherin.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Bei ihr ticken 200 Uhren",
                "body": "Wer die Tür in der Mühlgasse 4 öffnet, hört zuerst ein leises Ticken. Mehr als 200 Uhren hängen hier an den Wänden. Das Geschäft gehört Henriette Falk, 58, der einzigen Uhrmacherin in Rosental. Ihr Großvater hat es 1931 eröffnet.\n\nNach der Schule wollte Falk eigentlich Musik studieren. Doch dann ist ihr Vater krank geworden, und sie hat für ihn im Laden gearbeitet. „Zuerst nur für ein paar Monate“, erzählt sie und lacht. „Dann habe ich gemerkt: Das ist genau der richtige Beruf für mich.“\n\nVor zwanzig Jahren war es im Laden oft leer. Neue Uhren waren billig, und viele Leute haben ihre alten einfach weggeworfen. Heute ist das anders. Besonders junge Leute bringen Uhren von ihren Großeltern und möchten sie wieder tragen. Zurzeit bekommt man seine Uhr erst nach etwa sechs Wochen zurück, weil Falk so viele Aufträge hat.\n\nFür eine große Wanduhr braucht sie manchmal drei Tage. „Ein Radio gibt es in meiner Werkstatt nicht“, sagt sie. „Ich muss hören, ob die Uhr richtig geht.“\n\nBald ist Falk nicht mehr allein: Im September beginnt der 19-jährige Samir seine Ausbildung bei ihr. Im Frühling hat er schon zwei Wochen ein Praktikum im Laden gemacht. „Meine Kinder haben andere Berufe“, sagt Falk. „Ich bin froh, dass Samir das Geschäft vielleicht einmal übernimmt.“"
              }
            ],
            "items": [
              {
                "type": "mc",
                "q": "Henriette Falk hat im Geschäft angefangen, weil …",
                "options": ["das Studium zu teuer war.", "ihr Vater nicht arbeiten konnte.", "ihr Großvater das wollte."],
                "answer": 1,
                "why": "'ist ihr Vater krank geworden, und sie hat für ihn im Laden gearbeitet'."
              },
              {
                "type": "mc",
                "q": "Vor zwanzig Jahren …",
                "options": ["hatte das Geschäft wenig Kunden.", "hat Frau Falk vor allem billige Uhren verkauft.", "sind viele junge Kunden gekommen."],
                "answer": 0,
                "why": "'Vor zwanzig Jahren war es im Laden oft leer'; young customers come today."
              },
              {
                "type": "mc",
                "q": "Wer heute eine Uhr zur Reparatur bringt, …",
                "options": ["bekommt sie nach drei Tagen zurück.", "kann im Laden darauf warten.", "muss mehrere Wochen warten."],
                "answer": 2,
                "why": "'bekommt man seine Uhr erst nach etwa sechs Wochen zurück'; three days is only the work on a large clock."
              },
              {
                "type": "mc",
                "q": "Bei der Arbeit …",
                "options": ["hört Frau Falk gern Musik.", "braucht Frau Falk Ruhe.", "spricht Frau Falk mit den Kunden."],
                "answer": 1,
                "why": "There is no radio in the workshop: 'Ich muss hören, ob die Uhr richtig geht'."
              },
              {
                "type": "mc",
                "q": "Samir …",
                "options": ["hat schon eine Ausbildung gemacht.", "ist ein Sohn von Frau Falk.", "lernt ab Herbst bei Frau Falk den Beruf."],
                "answer": 2,
                "why": "'Im September beginnt der 19-jährige Samir seine Ausbildung bei ihr'; so far he only did a Praktikum."
              }
            ]
          }
        ]
      },
      {
        "context": "Sie sind im Rathaus von Rosental und lesen die Informationstafel. In welchen Stock gehen Sie?",
        "blocks": [
          {
            "texts": [
              {
                "title": "Rathaus Rosental – So finden Sie das richtige Büro",
                "body": "4. Stock: Büro der Bürgermeisterin – Presse und Internet – Personalbüro: Arbeit und Ausbildung bei der Stadt\n3. Stock: Kinder und Familie: Kindergartenplätze, Elterngeld – Schulamt: Anmeldung für die erste Klasse – Spielecke\n2. Stock: Bauen und Wohnen: Hausbau, Wohngeld – Umwelt: Müll, Parks und Bäume\n1. Stock: Standesamt: Hochzeit, Geburt, neuer Familienname – Fundbüro\nErdgeschoss: Bürgerservice: neue Adresse anmelden, Ausweise und Reisepässe – Führerscheine – Kasse – Fotoautomat\nUntergeschoss: Stadtarchiv: alte Fotos, Zeitungen und Stadtpläne – Cafeteria – Toiletten\n\nÖffnungszeiten: Montag bis Freitag von 8 bis 12 Uhr, donnerstags auch von 14 bis 18 Uhr"
              }
            ],
            "items": [
              {
                "type": "mc",
                "q": "Sie möchten im Sommer heiraten und suchen einen Termin.",
                "options": ["1. Stock", "3. Stock", "anderer Stock"],
                "answer": 0,
                "why": "'Standesamt: Hochzeit' is on the first floor."
              },
              {
                "type": "mc",
                "q": "Ihre Tochter ist drei Jahre alt. Sie soll in den Kindergarten gehen.",
                "options": ["2. Stock", "3. Stock", "anderer Stock"],
                "answer": 1,
                "why": "'Kindergartenplätze' are handled on the third floor."
              },
              {
                "type": "mc",
                "q": "Sie sind mit der Schule fertig und möchten im Rathaus einen Beruf lernen.",
                "options": ["Erdgeschoss", "3. Stock", "anderer Stock"],
                "answer": 2,
                "why": "'Personalbüro: Arbeit und Ausbildung bei der Stadt' is on the fourth floor; the Schulamt only registers first-class pupils."
              },
              {
                "type": "mc",
                "q": "Sie fliegen im Winter nach Kenia und brauchen einen neuen Pass.",
                "options": ["Erdgeschoss", "2. Stock", "anderer Stock"],
                "answer": 0,
                "why": "'Ausweise und Reisepässe' are on the ground floor."
              },
              {
                "type": "mc",
                "q": "Sie möchten sehen, wie Ihre Straße vor hundert Jahren ausgesehen hat.",
                "options": ["2. Stock", "4. Stock", "anderer Stock"],
                "answer": 2,
                "why": "The 'Stadtarchiv' with 'alte Fotos' is in the Untergeschoss."
              }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen eine E-Mail von Tereza an ihren Freund Henrik.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Meine neue Arbeit",
                "body": "Lieber Henrik,\n\nentschuldige, dass ich erst heute antworte. Seit März arbeite ich in einer Schreinerei, und abends bin ich so müde, dass ich oft schon um neun Uhr schlafe.\n\nDu fragst, warum ich nicht mehr im Büro bin. Das Gehalt war gut, und die Chefin war immer freundlich. Aber ich habe den ganzen Tag nur am Computer gesessen. Jetzt arbeite ich mit den Händen, und am Abend sehe ich, was ich geschafft habe.\n\nMeine erste Aufgabe war nicht leicht: Ich sollte einen alten Stuhl reparieren. Leider ist er sofort wieder kaputtgegangen, und ich war ziemlich traurig. Aber mein Chef, Herr Wieland, hat nur gelacht und mir alles noch einmal gezeigt. Jetzt steht der Stuhl in unserem Pausenraum, und ich sitze jeden Tag darauf!\n\nNatürlich ist nicht alles perfekt. Die Maschinen sind laut, aber das stört mich nicht mehr. Schlimmer ist der Weg: Ich muss zweimal umsteigen und bin über eine Stunde unterwegs. Deshalb suche ich jetzt eine Wohnung in der Nähe der Schreinerei.\n\nAm 14. Juni wird die Schreinerei 50 Jahre alt, und wir machen ein Fest. Es gibt Musik und Essen, und alle können selbst etwas aus Holz bauen. Hast du Lust? Du brauchst nichts mitzubringen. Schreib mir aber bitte bis Ende Mai, ob du kommst, weil ich die Gäste anmelden muss.\n\nLiebe Grüße\nTereza"
              }
            ],
            "items": [
              {
                "type": "mc",
                "q": "Tereza hat nicht früher geantwortet, weil sie …",
                "options": ["krank war.", "nach der Arbeit so müde ist.", "ihren Computer nicht benutzen konnte."],
                "answer": 1,
                "why": "'abends bin ich so müde, dass ich oft schon um neun Uhr schlafe'."
              },
              {
                "type": "mc",
                "q": "Was hat Tereza an ihrer alten Arbeit nicht gefallen?",
                "options": ["Das Gehalt.", "Die Chefin.", "Die Arbeit am Computer."],
                "answer": 2,
                "why": "'Aber ich habe den ganzen Tag nur am Computer gesessen'; pay and boss were good."
              },
              {
                "type": "mc",
                "q": "Herr Wieland …",
                "options": ["hat Tereza die Arbeit noch einmal erklärt.", "war böse auf Tereza.", "wollte den alten Stuhl wegwerfen."],
                "answer": 0,
                "why": "He 'hat nur gelacht und mir alles noch einmal gezeigt'."
              },
              {
                "type": "mc",
                "q": "Tereza möchte umziehen, weil …",
                "options": ["es in ihrer Wohnung laut ist.", "sie lange zur Arbeit fährt.", "sie mehr Platz braucht."],
                "answer": 1,
                "why": "She is 'über eine Stunde unterwegs'; only the machines at work are loud."
              },
              {
                "type": "mc",
                "q": "Henrik soll …",
                "options": ["etwas aus Holz mitbringen.", "Musik für das Fest machen.", "vor dem Fest eine Antwort schicken."],
                "answer": 2,
                "why": "'Schreib mir aber bitte bis Ende Mai, ob du kommst'; he need not bring anything."
              }
            ]
          }
        ]
      },
      {
        "context": "Sechs Personen suchen im Internet nach einer Arbeit oder einer Ausbildung.",
        "options": [
          { "key": "a", "title": "Café Morgenrot", "text": "Haben Sie am Wochenende Zeit? Wir suchen Hilfe im Service, immer samstags und sonntags von 8 bis 13 Uhr. Erfahrung brauchen Sie nicht, wir zeigen Ihnen alles." },
          { "key": "b", "title": "Taxi Sturm", "text": "Für unser Team suchen wir eine Fahrerin oder einen Fahrer nur für die Nacht: montags bis freitags von 22 bis 6 Uhr. Führerschein ist nötig." },
          { "key": "c", "title": "Familie Reuter", "text": "Wer holt unsere Kinder (4 und 6) vom Kindergarten ab und spielt mit ihnen? Montag bis Donnerstag von 15 bis 18 Uhr. Gern auch Studierende." },
          { "key": "d", "title": "Gärtnerei Blumenhof", "text": "Arbeiten Sie gern draußen? Von April bis Oktober brauchen wir Hilfe bei unseren Pflanzen, 38 Stunden pro Woche. Sie können in einem Zimmer auf dem Hof wohnen." },
          { "key": "e", "title": "Hotel Seeblick", "text": "Ausbildung zum Koch oder zur Köchin! Start ist im August, die Ausbildung dauert drei Jahre. Wir haben ein junges Team. Schicken Sie uns Ihr Schulzeugnis." },
          { "key": "f", "title": "Schneiderei Faden", "text": "Wir suchen eine Schneiderin oder einen Schneider mit Berufserfahrung. Die Arbeitszeit ist von Montag bis Freitag, 8 bis 12 Uhr. Auch ältere Bewerber sind willkommen." }
        ],
        "example": { "q": "Lena studiert von Montag bis Freitag und möchte am Wochenende Geld verdienen.", "answer": "a" },
        "blocks": [
          {
            "items": [
              { "type": "match", "q": "Oskar möchte im Sommer an der frischen Luft arbeiten und braucht auch ein Zimmer.", "answer": "d", "why": "The Gärtnerei offers work 'draußen' and 'einem Zimmer auf dem Hof'." },
              { "type": "match", "q": "Frau Demir hat zwanzig Jahre lang Kleider genäht und sucht eine Stelle am Vormittag.", "answer": "f", "why": "The Schneiderei wants someone 'mit Berufserfahrung' for '8 bis 12 Uhr'." },
              { "type": "match", "q": "Herr Paulsen fährt gern Auto und möchte tagsüber als Fahrer arbeiten.", "answer": "x", "why": "Taxi Sturm needs drivers 'nur für die Nacht'; no other ad is for drivers." },
              { "type": "match", "q": "Viktor hat gerade die Schule beendet und möchte einen Beruf in der Küche lernen.", "answer": "e", "why": "Hotel Seeblick offers an 'Ausbildung zum Koch'; the café only needs service staff at weekends." },
              { "type": "match", "q": "Jule hat vormittags Uni und sucht eine Arbeit am Nachmittag.", "answer": "c", "why": "Familie Reuter needs help 'von 15 bis 18 Uhr'; no other ad offers an afternoon job beside mornings at university." }
            ]
          }
        ]
      }
    ]
  },
  "hoeren": {
    "parts": [
      {
        "context": "Sie hören Nachrichten am Telefon, eine Durchsage und einen Text aus dem Radio.",
        "blocks": [
          {
            "audio": {
              "scene": "Nachricht von einer Firma",
              "lines": [
                { "s": "Petra Hansen", "v": "f1", "t": "Guten Tag, Herr Lindner, hier spricht Petra Hansen von der Bäckerei Hansen. Ihre Bewerbung hat uns gut gefallen, und wir möchten Sie gern kennenlernen. Kommen Sie bitte am Montag um vierzehn Uhr in unser Büro in der Ahornstraße zwölf. Ihre Zeugnisse haben wir schon, die brauchen Sie nicht mehr. Aber bringen Sie bitte Ihren Ausweis mit. Auf Wiederhören!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was soll Herr Lindner mitbringen?", "options": ["Seine Bewerbung.", "Seine Zeugnisse.", "Seinen Ausweis."], "answer": 2, "why": "'bringen Sie bitte Ihren Ausweis mit'; application and certificates are already there." }
            ]
          },
          {
            "audio": {
              "scene": "Im Museum für Handwerk",
              "lines": [
                { "s": "Durchsage", "v": "m1", "t": "Liebe Gäste, in zehn Minuten beginnt unser Programm im Hof. Heute zeigt Ihnen eine Handwerkerin, wie man früher Flaschen und Gläser gemacht hat. Kommen Sie gern dazu! Das Kindertheater im ersten Stock findet heute leider nicht statt, weil eine Schauspielerin krank ist. In unserem Café bekommen Sie bis siebzehn Uhr Kaffee und frischen Apfelkuchen. Viel Spaß im Museum!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was können die Gäste gleich sehen?", "options": ["Wie jemand mit Glas arbeitet.", "Wie jemand Kuchen backt.", "Ein Theaterstück."], "answer": 0, "why": "A craftswoman shows 'wie man früher Flaschen und Gläser gemacht hat'; the theatre is cancelled." }
            ]
          },
          {
            "audio": {
              "scene": "Im Radio",
              "lines": [
                { "s": "Sprecherin", "v": "f2", "t": "Welcher Beruf passt zu mir? Antworten gibt es am Freitag in der Stadthalle beim Abend der Berufe. Vierzig Firmen aus der Region sind dabei. Der Eintritt ist frei, Sie brauchen also keine Karte. Möchten Sie direkt mit einer Firma sprechen? Dann melden Sie sich bitte vorher im Internet an. Am Telefon ist das leider nicht möglich." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was muss man vor dem Gespräch mit einer Firma machen?", "options": ["Eine Karte kaufen.", "Sich online anmelden.", "In der Stadthalle anrufen."], "answer": 1, "why": "'melden Sie sich bitte vorher im Internet an'; phone is not possible and entry is free." }
            ]
          },
          {
            "audio": {
              "scene": "Nachricht von einem Kollegen",
              "lines": [
                { "s": "Stefan", "v": "m2", "t": "Hallo Miriam, hier ist Stefan aus der Werkstatt. Ich habe ein Problem: Am Donnerstag muss ich mit meinem Sohn zum Arzt und kann nicht arbeiten. Kannst du an dem Tag für mich kommen? Dann arbeite ich am Samstag für dich. Den Chef habe ich schon gefragt, für ihn ist das in Ordnung. Sag mir bitte bis heute Abend Bescheid. Danke!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was möchte Stefan?", "options": ["Am Samstag frei haben.", "Den Arbeitstag tauschen.", "Mit dem Chef sprechen."], "answer": 1, "why": "Miriam should work Thursday for him: 'Dann arbeite ich am Samstag für dich'." }
            ]
          },
          {
            "audio": {
              "scene": "Ansage am Telefon",
              "lines": [
                { "s": "Ansage", "v": "f1", "t": "Guten Tag, Sie sind verbunden mit der Malerfirma Kranz. Unser Büro ist im Moment geschlossen. Sie erreichen uns montags bis freitags von sieben bis zwölf Uhr. Möchten Sie wissen, was unsere Arbeit kostet? Dann schicken Sie uns bitte eine E-Mail mit Fotos von Ihrer Wohnung. Wir antworten in zwei Tagen. Eine Nachricht können Sie hier leider nicht hinterlassen." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wie erfährt man den Preis?", "options": ["Man schreibt eine E-Mail.", "Man ruft am Nachmittag an.", "Man hinterlässt eine Nachricht am Telefon."], "answer": 0, "why": "'schicken Sie uns bitte eine E-Mail mit Fotos'; the office is open only until twelve and messages are not possible." }
            ]
          }
        ]
      },
      {
        "context": "Birgit und Thomas sind bei einem Klassentreffen. Wo arbeiten die Personen heute?",
        "options": [
          { "key": "a", "icon": "🏥", "title": "Krankenhaus" },
          { "key": "b", "icon": "🌳", "title": "Garten" },
          { "key": "c", "icon": "🚓", "title": "Polizei" },
          { "key": "d", "icon": "🍽️", "title": "Restaurant" },
          { "key": "e", "icon": "💇", "title": "Friseursalon" },
          { "key": "f", "icon": "✈️", "title": "Flugzeug" },
          { "key": "g", "icon": "🏫", "title": "Schule" },
          { "key": "h", "icon": "🎸", "title": "Musik" },
          { "key": "i", "icon": "🚒", "title": "Feuerwehr" }
        ],
        "blocks": [
          {
            "audio": {
              "scene": "Beim Klassentreffen",
              "lines": [
                { "s": "Birgit", "v": "f2", "t": "Thomas! Schön, dass du auch zum Klassentreffen gekommen bist. Ich kenne hier fast niemanden mehr. Ist das dort am Fenster Markus?" },
                { "s": "Thomas", "v": "m2", "t": "Ja, genau. Er wollte doch immer Pilot werden. Aber das hat nicht geklappt, weil er schlecht sieht. Jetzt hat er einen eigenen Salon und schneidet den Leuten die Haare." },
                { "s": "Birgit", "v": "f2", "t": "Wirklich? Dann gehe ich mal zu ihm! Und Sonja? In der Schule hat sie immer Gitarre gespielt." },
                { "s": "Thomas", "v": "m2", "t": "Das macht sie nur noch in der Freizeit. Sie arbeitet bei der Feuerwehr. Letzte Woche war ihr Foto in der Zeitung, weil sie eine Katze vom Dach geholt hat." },
                { "s": "Birgit", "v": "f2", "t": "Toll! Und was macht Anton? Seine Eltern hatten doch das Restaurant am Park." },
                { "s": "Thomas", "v": "m2", "t": "Das hat jetzt seine Schwester. Anton steht nicht gern in der Küche, er ist lieber draußen. Er pflanzt Blumen und Bäume für andere Leute." },
                { "s": "Birgit", "v": "f2", "t": "Das passt zu ihm. Und Claudia? Ist sie Ärztin geworden, wie ihre Mutter?" },
                { "s": "Thomas", "v": "m2", "t": "Nein, sie unterrichtet Mathematik, und zwar hier, in unseren alten Klassenzimmern!" },
                { "s": "Birgit", "v": "f2", "t": "Claudia? Sie hatte in Mathe doch immer schlechte Noten!" },
                { "s": "Thomas", "v": "m2", "t": "Ja, und deshalb kann sie es heute besonders gut erklären. Aber wo ist eigentlich Peter? Hast du ihn gesehen?" },
                { "s": "Birgit", "v": "f2", "t": "Peter kommt später. Heute ist doch das große Fußballspiel, da braucht die Polizei jeden Mann. Er muss bis acht Uhr im Stadion bleiben." },
                { "s": "Thomas", "v": "m2", "t": "Peter ist Polizist? Das habe ich nicht gewusst! Komm, wir holen uns etwas zu trinken." }
              ]
            },
            "items": [
              { "type": "match", "q": "Markus", "answer": "e", "why": "He has 'einen eigenen Salon und schneidet den Leuten die Haare'; pilot was only his dream." },
              { "type": "match", "q": "Sonja", "answer": "i", "why": "'Sie arbeitet bei der Feuerwehr'; the guitar is only a hobby." },
              { "type": "match", "q": "Anton", "answer": "b", "why": "'Er pflanzt Blumen und Bäume für andere Leute'; his sister has the restaurant." },
              { "type": "match", "q": "Claudia", "answer": "g", "why": "'sie unterrichtet Mathematik' at the old school; she is not a doctor." },
              { "type": "match", "q": "Peter", "answer": "c", "why": "'da braucht die Polizei jeden Mann'; Thomas repeats 'Peter ist Polizist?'" }
            ]
          }
        ]
      },
      {
        "context": "Sie hören Gespräche aus dem Alltag und von der Arbeit.",
        "blocks": [
          {
            "audio": {
              "scene": "Im Büro der Chefin",
              "lines": [
                { "s": "Chefin", "v": "f1", "t": "Herr Bauer, am Montag ist also Ihr erster Tag bei uns." },
                { "s": "Herr Bauer", "v": "m1", "t": "Ja, ich freue mich schon. Wann soll ich da sein? Um sieben?" },
                { "s": "Chefin", "v": "f1", "t": "Normalerweise fangen wir um sieben an. Aber am Montag kommen Sie bitte erst um neun. Dann habe ich Zeit und zeige Ihnen alles." },
                { "s": "Herr Bauer", "v": "m1", "t": "Gut. Und die Kollegen?" },
                { "s": "Chefin", "v": "f1", "t": "Die lernen Sie um zehn beim Frühstück kennen." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wann soll Herr Bauer am Montag kommen?", "options": ["Um 7 Uhr.", "Um 9 Uhr.", "Um 10 Uhr."], "answer": 1, "why": "'am Montag kommen Sie bitte erst um neun'; seven is the normal start and ten is breakfast." }
            ]
          },
          {
            "audio": {
              "scene": "Beim Schuhmacher",
              "lines": [
                { "s": "Kunde", "v": "m2", "t": "Guten Tag, Brandt ist mein Name. Ist mein Gürtel fertig?" },
                { "s": "Schuhmacherin", "v": "f2", "t": "Leider noch nicht, erst am Freitag. Und Ihre Stiefel haben Sie ja letzte Woche schon abgeholt, richtig?" },
                { "s": "Kunde", "v": "m2", "t": "Ja, die sind wie neu, vielen Dank." },
                { "s": "Schuhmacherin", "v": "f2", "t": "Aber hier ist noch die Handtasche von Ihrer Frau. Die ist fertig." },
                { "s": "Kunde", "v": "m2", "t": "Ach, das ist gut! Die nehme ich gleich mit." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was nimmt der Mann heute mit?", "options": ["Den Gürtel.", "Die Stiefel.", "Die Tasche."], "answer": 2, "why": "About the 'Handtasche' he says 'Die nehme ich gleich mit'; the belt is ready on Friday." }
            ]
          },
          {
            "audio": {
              "scene": "Tante und Neffe sprechen",
              "lines": [
                { "s": "Tante", "v": "f1", "t": "Na, Lukas, wie war dein Praktikum im Zoo?" },
                { "s": "Lukas", "v": "m1", "t": "Anstrengend! Ich musste jeden Tag um sechs Uhr da sein. Das war schrecklich." },
                { "s": "Tante", "v": "f1", "t": "Aber du durftest bestimmt die Affen füttern." },
                { "s": "Lukas", "v": "m1", "t": "Nein, leider nicht. Ich habe nur das Futter geschnitten, und das war langweilig. Aber manchmal habe ich Schulklassen den Zoo gezeigt. Das hat richtig Spaß gemacht!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Was hat Lukas im Praktikum gut gefallen?", "options": ["Die Führungen für Kinder.", "Das Füttern der Affen.", "Die Arbeitszeit."], "answer": 0, "why": "He showed 'Schulklassen den Zoo' and 'Das hat richtig Spaß gemacht'; he was not allowed to feed the monkeys." }
            ]
          },
          {
            "audio": {
              "scene": "Zwei Kollegen in der Mittagspause",
              "lines": [
                { "s": "Kollege", "v": "m2", "t": "Ich habe Hunger! Gehen wir in die Kantine?" },
                { "s": "Kollegin", "v": "f2", "t": "Die ist diese Woche geschlossen. Dort arbeiten die Maler." },
                { "s": "Kollege", "v": "m2", "t": "Dann vielleicht in das kleine Restaurant an der Ecke?" },
                { "s": "Kollegin", "v": "f2", "t": "Da muss man immer so lange warten. Komm, wir kaufen uns ein Brötchen und setzen uns in den Park. Die Sonne scheint so schön." },
                { "s": "Kollege", "v": "m2", "t": "Du hast recht, das machen wir." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Wo essen die Kollegen heute?", "options": ["In der Kantine.", "Im Restaurant.", "Im Park."], "answer": 2, "why": "'wir kaufen uns ein Brötchen und setzen uns in den Park', and he agrees." }
            ]
          },
          {
            "audio": {
              "scene": "Ein Anruf bei der Elektrofirma",
              "lines": [
                { "s": "Kundin", "v": "f1", "t": "Guten Tag, hier ist Schuster. Ihr Kollege wollte heute um zwei Uhr zu mir kommen. Ist er krank?" },
                { "s": "Elektriker", "v": "m1", "t": "Nein, nein, Frau Schuster. Er steht hier neben mir. Aber die neue Lampe für Ihr Bad ist noch nicht bei uns angekommen." },
                { "s": "Kundin", "v": "f1", "t": "Ach so. Ich dachte schon, Ihr Auto ist wieder kaputt." },
                { "s": "Elektriker", "v": "m1", "t": "Nein, das fährt wieder. Wir kommen morgen um zwei, dann ist die Lampe da." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Warum kommt heute kein Elektriker?", "options": ["Das Auto ist kaputt.", "Die Lampe fehlt noch.", "Der Kollege ist krank."], "answer": 1, "why": "'die neue Lampe für Ihr Bad ist noch nicht bei uns angekommen'; car and colleague are fine." }
            ]
          }
        ]
      },
      {
        "context": "Sie hören im Radio ein Interview mit dem Schornsteinfeger Mauro Conti.",
        "blocks": [
          {
            "audio": {
              "scene": "Im Radiostudio",
              "lines": [
                { "s": "Moderatorin", "v": "f1", "t": "Willkommen bei unserer Sendung Menschen und Berufe! Mein Gast heute ist Mauro Conti. Er ist Schornsteinfeger. Herr Conti, man sagt: Ein Schornsteinfeger bringt Glück. Erleben Sie das auch?" },
                { "s": "Mauro Conti", "v": "m1", "t": "Ja, fast jeden Tag! Die Leute möchten meine Jacke anfassen oder ein Foto mit mir machen. Am Anfang war das komisch für mich, aber heute freue ich mich darüber." },
                { "s": "Moderatorin", "v": "f1", "t": "Wie sind Sie zu diesem Beruf gekommen? War Ihr Vater auch Schornsteinfeger?" },
                { "s": "Mauro Conti", "v": "m1", "t": "Nein, mein Vater war Busfahrer. Nach der Schule habe ich eine Ausbildung als Verkäufer begonnen, aber nach einem halben Jahr habe ich aufgehört. Dann ist einmal eine Schornsteinfegerin zu uns ins Haus gekommen. Ich durfte mit ihr auf das Dach steigen, und da habe ich gewusst: Das will ich auch machen!" },
                { "s": "Moderatorin", "v": "f1", "t": "Hatten Sie nie Angst da oben?" },
                { "s": "Mauro Conti", "v": "m1", "t": "Doch, in den ersten Wochen sogar sehr! Aber mein Ausbilder war sehr geduldig, und jeden Tag ist es besser geworden. Heute genieße ich die Aussicht." },
                { "s": "Moderatorin", "v": "f1", "t": "Ist die Arbeit heute anders als früher?" },
                { "s": "Mauro Conti", "v": "m1", "t": "Ja, natürlich. Früher hat man vor allem Schornsteine sauber gemacht. Heute sitze ich auch oft am Computer. Ich kontrolliere, ob eine Heizung gut funktioniert, und erkläre den Leuten, wie sie Energie sparen können." },
                { "s": "Moderatorin", "v": "f1", "t": "Und im Winter haben Sie sicher am meisten zu tun." },
                { "s": "Mauro Conti", "v": "m1", "t": "Das denken viele! Aber wenn Schnee liegt, können wir oft nicht auf die Dächer. Die meiste Arbeit haben wir im Herbst, weil die Leute dann ihre Heizung wieder anmachen." },
                { "s": "Moderatorin", "v": "f1", "t": "Klettern Sie auch in der Freizeit?" },
                { "s": "Mauro Conti", "v": "m1", "t": "Nein, da bleibe ich lieber unten. Ich spiele Tischtennis und koche gern für Freunde. Aber an Silvester ziehe ich immer meine schwarze Arbeitskleidung an. Dann gehe ich in ein Seniorenheim und wünsche allen dort ein gutes neues Jahr." },
                { "s": "Moderatorin", "v": "f1", "t": "Was für eine schöne Idee! Vielen Dank, Herr Conti, dass Sie hier waren." }
              ]
            },
            "items": [
              { "type": "rf", "q": "Heute findet Herr Conti es schön, wenn Leute ihn fotografieren möchten.", "answer": true, "why": "It was strange at first, 'aber heute freue ich mich darüber'." },
              { "type": "rf", "q": "Er hat zuerst eine Ausbildung als Verkäufer fertig gemacht.", "answer": false, "why": "'nach einem halben Jahr habe ich aufgehört'." },
              { "type": "rf", "q": "Am Anfang hatte er auf dem Dach Angst.", "answer": true, "why": "'Doch, in den ersten Wochen sogar sehr!'" },
              { "type": "rf", "q": "Am meisten arbeitet er im Winter.", "answer": false, "why": "'Die meiste Arbeit haben wir im Herbst'." },
              { "type": "rf", "q": "Am 31. Dezember besucht er alte Menschen.", "answer": true, "why": "On New Year's Eve ('an Silvester') he goes 'in ein Seniorenheim'." }
            ]
          }
        ]
      }
    ]
  },
  "schreiben": {
    "tasks": [
      {
        "prompt": "Sie haben eine neue Arbeit gefunden. Schreiben Sie eine Nachricht an Ihren Freund Levin.",
        "points": ["Erzählen Sie, was Sie jetzt arbeiten.", "Schreiben Sie, wie Ihnen die Arbeit gefällt.", "Laden Sie Levin zum Feiern ein."],
        "model": "Lieber Levin, ich habe eine neue Arbeit! Ich bin jetzt Kellner in einem Café. Die Kollegen sind sehr nett. Möchtest du am Freitag mit mir feiern? Dein Pavel"
      },
      {
        "prompt": "Ihre Chefin, Frau Engel, sucht jemanden für die Arbeit am nächsten Samstag. Schreiben Sie ihr eine E-Mail.",
        "points": ["Schreiben Sie, dass Sie arbeiten können.", "Schreiben Sie, wie lange Sie Zeit haben und warum.", "Fragen Sie nach einem freien Tag."],
        "model": "Sehr geehrte Frau Engel, am Samstag kann ich gern arbeiten. Ich habe aber nur bis 15 Uhr Zeit, weil meine Schwester Geburtstag hat. Kann ich dafür am Montag frei haben? Vielen Dank für Ihre Antwort. Mit freundlichen Grüßen, Pavel Horak"
      }
    ]
  },
  "sprechen": {
    "tasks": [
      {
        "prompt": "Sie möchten Ihre Partnerin oder Ihren Partner kennenlernen. Stellen Sie zu jeder Karte eine Frage und antworten Sie auch selbst.",
        "cards": ["Beruf?", "Arbeitszeit?", "Sprachen?", "Familie?"],
        "phrases": ["Was sind Sie von Beruf?", "Wann fangen Sie morgens an?", "Welche Sprachen sprechen Sie?", "Haben Sie Geschwister?", "Und wie ist das bei Ihnen?"],
        "model": "A: Was sind Sie von Beruf?\nB: Ich bin Elektriker. Und Sie?\nA: Ich arbeite als Krankenpflegerin. Wann fangen Sie morgens an?\nB: Meistens um sieben Uhr. Und wie ist das bei Ihnen?\nA: Ich arbeite oft auch nachts. Welche Sprachen sprechen Sie?\nB: Ich spreche Polnisch, Deutsch und ein bisschen Englisch. Haben Sie Geschwister?\nA: Ja, ich habe einen Bruder. Er wohnt in München."
      },
      {
        "prompt": "Erzählen Sie: Wie sieht Ihr Tag bei der Arbeit, in der Schule oder an der Universität aus?",
        "points": ["Morgens?", "Aufgaben?", "Pause?", "Kollegen oder Mitschüler?"],
        "phrases": ["Ich stehe um … Uhr auf.", "Zuerst …, dann …", "In der Pause …", "Mit meinen Kollegen …", "Mir gefällt, dass …"],
        "model": "Ich arbeite in einem Hotel. Morgens stehe ich um halb sechs auf und trinke schnell einen Kaffee. Um sieben Uhr beginnt meine Arbeit. Zuerst mache ich das Frühstück für die Gäste, dann räume ich die Tische auf. Um elf Uhr habe ich Pause. In der Pause esse ich ein Brot oder gehe kurz spazieren. Meine Kollegen kommen aus vielen Ländern. Wir sprechen zusammen Deutsch und lachen viel. Mir gefällt, dass ich schon um drei Uhr nach Hause gehen kann."
      },
      {
        "prompt": "Ihre Kollegin Frau Weber hört bald auf zu arbeiten. Sie möchten am Donnerstag zusammen ein Geschenk für sie kaufen. Sie brauchen eine Stunde. Finden Sie einen Termin zwischen 11 und 20 Uhr. A sieht nur Kalender A, B sieht nur Kalender B.",
        "points": [
          "Kalender A: 11–12 Uhr arbeiten | 12–13 Uhr frei | 13–16 Uhr arbeiten | 16–17.30 Uhr Friseur | 17.30–18.30 Uhr frei | 18.30–20 Uhr Elternabend in der Schule",
          "Kalender B: 11–12 Uhr frei | 12–14 Uhr Gespräch mit der Chefin | 14–17 Uhr frei | 17–17.30 Uhr Tochter abholen | 17.30–20 Uhr frei"
        ],
        "phrases": ["Wann hast du am Donnerstag Zeit?", "Um … Uhr muss ich leider …", "Wie ist es bei dir um …?", "Das geht bei mir.", "Was kaufen wir denn?"],
        "model": "A: Wir brauchen noch ein Geschenk für Frau Weber. Hast du am Donnerstag um zwölf Uhr Zeit?\nB: Nein, da habe ich ein Gespräch mit der Chefin. Wie ist es bei dir um 14 Uhr?\nA: Da muss ich leider arbeiten, und um 16 Uhr gehe ich zum Friseur. Geht es bei dir um halb sechs?\nB: Moment, um fünf hole ich meine Tochter ab. Aber ab halb sechs bin ich frei.\nA: Prima! Ich habe eine Stunde Zeit, bis halb sieben.\nB: Das ist genug. Was kaufen wir denn?\nA: Vielleicht ein Buch über Gärten, weil sie Blumen liebt.\nB: Gute Idee. Dann treffen wir uns um halb sechs vor der Buchhandlung."
      }
    ]
  }
});
