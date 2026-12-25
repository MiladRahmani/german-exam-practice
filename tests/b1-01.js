registerTest({
  "id": "b1-01",
  "level": "B1",
  "format": "B1",
  "title": "Unterwegs und verirrt",
  "summary": "A hike that goes wrong, a library bus, weekend trips, phones at school, a lighthouse tour and pets in rented flats",
  "lesen": {
    "parts": [
      {
        "context": "Sie lesen im Internet einen Blog-Beitrag von Jonas über eine Wanderung.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Jonas unterwegs: Ein Samstag im falschen Wald",
                "body": "Hallo ihr Lieben,\n\neigentlich wollte ich euch heute schöne Fotos vom Aussichtsturm auf dem Rabenkopf zeigen. Daraus wird leider nichts.\n\nAm Samstag sind meine Kollegin Wiebke und ich gegen Mittag mit der Bahn nach Tannrode gefahren. Von dort wollten wir in vier Stunden zum Turm wandern. Wiebke hatte eine Wanderkarte aus Papier dabei. „Wozu haben wir denn unsere Handys?“, habe ich gefragt. Sie hat nur gelacht und die Karte trotzdem in den Rucksack gesteckt.\n\nDie erste Stunde lief prima. Weil wir uns so gut unterhielten, achteten wir kaum auf den Weg. Erst an einer alten Holzbrücke merkten wir, dass wir schon lange kein Wanderzeichen mehr gesehen hatten. Mein Handy hatte im Wald kein Netz. Zum Glück fanden wir die Brücke auf Wiebkes Karte. Aber der Weg dahinter war nach einem Sturm gesperrt, überall lagen Bäume.\n\nIch schlug vor, einfach quer durch den Wald zum Turm zu gehen. Wiebke war dagegen: Sie war früher bei den Pfadfindern und weiß, dass man sich so erst richtig verläuft. Also gaben wir unser Ziel auf und gingen am Bach entlang ins Tal. Das dauerte fast drei Stunden, und mir taten die Füße furchtbar weh. Meine Wanderschuhe waren nämlich ganz neu, ich hatte sie vorher kein einziges Mal getragen.\n\nKurz vor sechs erreichten wir endlich ein Dorf. Der letzte Bus war schon weg, und ein Hotel gab es nicht. Da sprach uns eine ältere Frau an, die gerade ihre Blumen goss. Frau Ohlsen kochte uns eine Suppe und rief ihren Sohn an. Der fuhr uns mit dem Auto zum Bahnhof nach Tannrode. Geld wollte er nicht nehmen, nicht einmal fürs Benzin.\n\nUm Mitternacht war ich zu Hause, müde, aber glücklich. Den Turm möchte ich immer noch sehen, deshalb probieren wir es im September noch einmal. Und über Karten aus Papier mache ich mich nie wieder lustig.\n\nHabt ihr euch auch schon einmal verlaufen? Schreibt mir!\n\nEuer Jonas"
              }
            ],
            "items": [
              { "type": "rf", "q": "Jonas und Wiebke sind an diesem Tag bis zum Aussichtsturm gekommen.", "answer": false, "why": "They gave up their destination: „Also gaben wir unser Ziel auf“." },
              { "type": "rf", "q": "Jonas fand es vor der Wanderung unnötig, eine Karte aus Papier mitzunehmen.", "answer": true, "why": "He asked „Wozu haben wir denn unsere Handys?“ when he saw the paper map." },
              { "type": "rf", "q": "Die Holzbrücke war auf der Karte nicht eingezeichnet.", "answer": false, "why": "They did find it: „Zum Glück fanden wir die Brücke auf Wiebkes Karte“." },
              { "type": "rf", "q": "Wiebke wollte ohne Weg durch den Wald weitergehen.", "answer": false, "why": "That was Jonas's idea; „Wiebke war dagegen“." },
              { "type": "rf", "q": "Jonas hatte seine Schuhe vor diesem Tag noch nie benutzt.", "answer": true, "why": "He says „ich hatte sie vorher kein einziges Mal getragen“." },
              { "type": "rf", "q": "Die Fahrt zum Bahnhof hat Jonas und Wiebke nichts gekostet.", "answer": true, "why": "The son refused money: „Geld wollte er nicht nehmen, nicht einmal fürs Benzin“." }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen zwei Texte aus der Presse: über eine besondere Bibliothek und über Tiere in der Stadt.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Die Bibliothek kommt ins Dorf",
                "body": "Im Landkreis Ebersfelde haben in den letzten zehn Jahren vier kleine Büchereien geschlossen. Für viele Menschen war der Weg zum nächsten Buch damit plötzlich sehr weit. Die Bibliothekarin Heike Sander wollte das nicht akzeptieren. Sie überzeugte den Landkreis, einen alten Linienbus in eine rollende Bibliothek umzubauen.\n\nSeit März fährt der Bus nun an fünf Tagen in der Woche durch 18 Dörfer. An Bord sind rund 3000 Bücher, Spiele und Hörbücher, sogar eine kleine Leseecke mit Sofa gibt es. Für Kinder und Jugendliche ist die Ausleihe gratis, Erwachsene zahlen zwölf Euro im Jahr.\n\nAm Anfang waren manche Gemeinden skeptisch. Sie fürchteten, dass nur wenige Leute kommen würden. Doch das Gegenteil ist der Fall: An einigen Haltestellen warten die Menschen schon, bevor der Bus da ist. Dabei geht es nicht immer nur ums Lesen. „Für viele ältere Leute ist unser Besuch ein fester Termin, um Nachbarn zu sehen“, sagt Sander. „Die bleiben oft eine Stunde, auch wenn sie nur ein Buch mitnehmen.“\n\nEin Problem gibt es allerdings noch: Sander sucht dringend eine zweite Person mit Busführerschein. Bisher sitzt nämlich immer derselbe Kollege am Steuer. Wenn er Urlaub hat oder krank ist, bleibt der Bus in der Garage."
              }
            ],
            "items": [
              { "type": "mc", "q": "In diesem Text geht es darum, …", "options": ["dass auf dem Land zu wenige Linienbusse fahren.", "wie Menschen auf dem Land wieder leichter an Bücher kommen.", "warum die Menschen in den Dörfern immer weniger lesen."], "answer": 1, "why": "After small libraries closed, a bus became „eine rollende Bibliothek“ for 18 villages." },
              { "type": "mc", "q": "Viele ältere Besucher …", "options": ["nutzen den Bus auch, um andere Leute zu treffen.", "nehmen besonders viele Bücher mit nach Hause.", "müssen für die Ausleihe nichts bezahlen."], "answer": 0, "why": "For them the visit is „ein fester Termin, um Nachbarn zu sehen“." },
              { "type": "mc", "q": "Manchmal kann der Bus nicht fahren, weil …", "options": ["er oft repariert werden muss.", "einige Gemeinden ihn nicht mehr wollen.", "es bis jetzt nur einen Fahrer gibt."], "answer": 2, "why": "„Bisher sitzt nämlich immer derselbe Kollege am Steuer“; without him the bus stays in the garage." }
            ]
          },
          {
            "texts": [
              {
                "title": "Nachts kommt der Waschbär",
                "body": "In der Kleinstadt Hermsbach haben Waschbären in diesem Frühling für viel Ärger gesorgt. Die Tiere warfen nachts Mülltonnen um und zogen sogar in Dachböden ein. Im Rathaus gingen in nur sechs Wochen mehr als 200 Beschwerden ein.\n\nNun hat die Stadt reagiert. Sie stellt aber keine Fallen auf, wie es einige Bürger verlangt hatten, sondern gibt Tipps. Der Biologe Tarek Mansour besucht die Bewohner auf Wunsch zu Hause und zeigt ihnen, wo die Tiere hineinkommen. „Fallen bringen wenig“, erklärt er. „Wenn man einen Waschbären wegbringt, ist kurze Zeit später der nächste da. Man muss dafür sorgen, dass die Tiere nichts zu fressen finden.“\n\nEr empfiehlt, Mülltonnen fest zu schließen und Katzenfutter niemals draußen stehen zu lassen. Äste, die bis zum Dach reichen, sollte man abschneiden, denn Waschbären können ausgezeichnet klettern.\n\nDie Beratung kostet die Bewohner nichts. Nur das Material, zum Beispiel Gitter für das Dach, müssen sie selbst bezahlen. Bisher haben sich 85 Haushalte angemeldet. Der erste Erfolg ist schon sichtbar: In der Gartenstraße, wo fast alle mitgemacht haben, gab es im Juni keine einzige Beschwerde mehr. Im Herbst will die Stadt entscheiden, ob sie das Angebot um ein Jahr verlängert."
              }
            ],
            "items": [
              { "type": "mc", "q": "In diesem Text geht es darum, …", "options": ["wie eine Stadt kranken Wildtieren hilft.", "warum immer mehr Waschbären in Städten leben.", "was eine Stadt gegen Probleme mit Waschbären tut."], "answer": 2, "why": "After 200 complaints „hat die Stadt reagiert“ with home advice by a biologist." },
              { "type": "mc", "q": "Tarek Mansour hält Fallen für wenig sinnvoll, weil …", "options": ["sie für Katzen gefährlich sind.", "bald darauf neue Tiere kommen.", "sie die Stadt zu viel Geld kosten."], "answer": 1, "why": "He says „ist kurze Zeit später der nächste da“." },
              { "type": "mc", "q": "Wer die Hilfe der Stadt nutzt, …", "options": ["muss nur für das Material bezahlen.", "muss sich bis zum Herbst anmelden.", "bekommt ein Jahr lang Besuch vom Biologen."], "answer": 0, "why": "„Die Beratung kostet die Bewohner nichts“; only the „Material“ has to be paid." }
            ]
          }
        ]
      },
      {
        "context": "Sieben Personen suchen im Internet ein Ausflugsangebot für ihre Freizeit.",
        "options": [
          { "key": "a", "title": "Kanutour auf der Wilden Aue", "text": "Vier Stunden durch die Natur, auch für Anfänger. Teilnahme ab 12 Jahren, Sie müssen schwimmen können. Samstags und sonntags, 35 Euro pro Person, Boote vorhanden." },
          { "key": "b", "title": "Bauernhof Lindenthal", "text": "Kaninchen streicheln, Ziegen füttern, auf Stroh klettern: ideal für Familien mit kleinen Kindern. Samstag und Sonntag 10 bis 17 Uhr. Hunde dürfen leider nicht mitkommen." },
          { "key": "c", "title": "Stadtrundgang bei Nacht", "text": "Mit der Laterne durch dunkle Gassen: Unser Nachtwächter erzählt gruselige Geschichten. Freitags um 21 Uhr, Dauer 90 Minuten. Für Kinder unter 12 Jahren nicht geeignet." },
          { "key": "d", "title": "Frühstück auf dem Schiff", "text": "Sonntags ab 9 Uhr auf dem Kaltensee: großes Buffet und wunderbare Aussicht. Das Schiff hat einen Aufzug und breite Türen für Rollstühle. Bitte reservieren!" },
          { "key": "e", "title": "Wandern mit Hund", "text": "Zwölf Kilometer durch den Stadtwald mit der Hundetrainerin Sina Roth. Unterwegs machen wir kleine Übungen. Jeden Sonntag um 10 Uhr, Rückkehr gegen 14 Uhr." },
          { "key": "f", "title": "Museum der Technik", "text": "Alte Autos, Flugzeuge und Lokomotiven in einer riesigen Halle. In der Werkstatt bauen Kinder eigene Modelle. Dienstag bis Sonntag 10 bis 18 Uhr, Kinder frei." },
          { "key": "g", "title": "Radtour für Genießer", "text": "Auf flachen Wegen zu drei Weingütern, überall mit Probe. 30 Kilometer, auf Wunsch mit Elektrorad. Samstags um 11 Uhr. Teilnahme ab 18 Jahren." },
          { "key": "h", "title": "Kletterpark Adlerhorst", "text": "Zwischen den Bäumen in bis zu 15 Metern Höhe! Für Kinder ab 8 Jahren und Erwachsene. Samstag und Sonntag ab 10 Uhr, bei Regen geschlossen." },
          { "key": "i", "title": "Fotospaziergang am Morgen", "text": "Vögel und erstes Licht am See: Ein Profi zeigt, wie gute Naturbilder gelingen. Samstags um 6 Uhr. Nur mit eigener Kamera, Handyfotografie gehört nicht zum Programm." },
          { "key": "j", "title": "Theater im Schlosspark", "text": "Eine Komödie unter freiem Himmel, Samstag und Sonntag um 20 Uhr. Picknick erlaubt, Decken gibt es an der Kasse. Auch Ihr Hund ist willkommen." }
        ],
        "blocks": [
          {
            "items": [
              { "type": "match", "q": "Maja möchte am Wochenende mit ihrem vierjährigen Sohn etwas unternehmen. Er soll Tiere aus der Nähe erleben.", "answer": "b", "why": "The farm offers „Kaninchen streicheln, Ziegen füttern“ for „Familien mit kleinen Kindern“." },
              { "type": "match", "q": "Herr Krüger möchte seine Mutter, die im Rollstuhl sitzt, am Sonntag zu einem gemütlichen Essen mit schönem Blick einladen.", "answer": "d", "why": "The ship offers a „großes Buffet“ on Sundays and „breite Türen für Rollstühle“." },
              { "type": "match", "q": "Familie Aydın hat zwei Kinder, die sich für alte Fahrzeuge begeistern. Am Sonntag soll es stark regnen.", "answer": "f", "why": "The museum shows „Alte Autos, Flugzeuge und Lokomotiven“ indoors in a „Halle“ and is open on Sundays." },
              { "type": "match", "q": "Leon und seine Freunde sind 20 Jahre alt und wollen sich auf dem Wasser sportlich bewegen. Erfahrung haben sie nicht.", "answer": "a", "why": "The canoe tour is „auch für Anfänger“ and open from age 12." },
              { "type": "match", "q": "Carla möchte am Samstagabend etwas Kulturelles erleben. Ihren Hund kann sie nicht allein zu Hause lassen.", "answer": "j", "why": "The play is on Saturday at 20 Uhr and „Auch Ihr Hund ist willkommen“; the dog hike is on Sunday morning." },
              { "type": "match", "q": "Bernd geht viel spazieren. Er möchte lernen, wie er mit seinem Smartphone bessere Bilder von der Natur macht.", "answer": "0", "why": "The photo walk excludes phones: „Handyfotografie gehört nicht zum Programm“; no other ad teaches photography." },
              { "type": "match", "q": "Frau Winter plant für Samstag einen Ausflug mit Kollegen. Sie möchten sich bewegen und Wein aus der Region kennenlernen.", "answer": "g", "why": "The bike tour on Saturdays goes „zu drei Weingütern, überall mit Probe“." }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen in einer Zeitschrift Kommentare zu der Frage, ob Handys an Schulen verboten werden sollen. Ist die Person für ein Handyverbot an Schulen?",
        "blocks": [
          {
            "texts": [{ "title": "Renate, 58, Bremen", "body": "Ich unterrichte seit dreißig Jahren. Früher haben die Kinder in der Pause Fußball gespielt oder miteinander gestritten, heute sitzen sie nebeneinander und schauen auf den Bildschirm. Manche Kollegen meinen, man müsse nur mit den Schülern darüber sprechen. Das haben wir jahrelang versucht, geändert hat sich nichts. Ohne eine klare Vorschrift für alle wird es einfach nicht gehen." }],
            "items": [{ "type": "rf", "q": "Renate", "answer": true, "why": "Talking changed nothing; she says „Ohne eine klare Vorschrift für alle wird es einfach nicht gehen“." }]
          },
          {
            "texts": [{ "title": "Timo, 17, Fulda", "body": "Natürlich nervt es, wenn im Unterricht ständig etwas klingelt. Deshalb schalten wir unsere Geräte bei uns in der Klasse aus, das haben wir selbst so beschlossen. Es klappt sehr gut, und wir haben dabei gelernt, Verantwortung zu übernehmen. Wenn uns Erwachsene alles wegnehmen, lernen wir das nie. Eine Regel von oben brauchen wir also wirklich nicht." }],
            "items": [{ "type": "rf", "q": "Timo", "answer": false, "why": "He rejects a rule imposed by adults: „Eine Regel von oben brauchen wir also wirklich nicht“." }]
          },
          {
            "texts": [{ "title": "Nesrin, 41, Mainz", "body": "Als die Schule meiner Tochter die Geräte aus dem Gebäude verbannt hat, war ich zuerst empört. Wie sollte ich sie denn im Notfall erreichen? Inzwischen sind acht Monate vergangen. Im Notfall rufe ich im Sekretariat an, und meine Tochter erzählt mittags wieder von ihren Freundinnen statt von Videos. Ich wünsche mir, dass andere Schulen das genauso machen." }],
            "items": [{ "type": "rf", "q": "Nesrin", "answer": true, "why": "She was angry at first but now wants „dass andere Schulen das genauso machen“." }]
          },
          {
            "texts": [{ "title": "Holger, 49, Rostock", "body": "In meiner Firma suchen wir junge Leute, die sicher mit digitaler Technik umgehen. Wo sollen sie das lernen, wenn nicht in der Schule? Mit dem Handy kann man recherchieren, Vokabeln üben oder kleine Filme drehen. Wer es aus dem Klassenzimmer verbannt, tut den Jugendlichen keinen Gefallen. Gute Lehrer wissen, wann das Gerät nützt und wann es in die Tasche gehört." }],
            "items": [{ "type": "rf", "q": "Holger", "answer": false, "why": "He says whoever bans phones „tut den Jugendlichen keinen Gefallen“." }]
          },
          {
            "texts": [{ "title": "Svenja, 29, Ulm", "body": "Oft höre ich, dass Verbote altmodisch sind. Aber niemand findet es altmodisch, dass Jugendliche keinen Alkohol kaufen dürfen. An unserer Schule wurden Mitschüler heimlich gefilmt, und die Videos hat am Ende die ganze Stadt gesehen. So etwas darf nie wieder passieren. Lernen kann man auch am Computer der Schule, dafür braucht kein Kind sein eigenes Telefon." }],
            "items": [{ "type": "rf", "q": "Svenja", "answer": true, "why": "She defends bans and says „dafür braucht kein Kind sein eigenes Telefon“." }]
          },
          {
            "texts": [{ "title": "Dragan, 36, Essen", "body": "Mein Sohn schaut viel zu oft aufs Handy, das gebe ich zu. Zu Hause haben wir deshalb feste Zeiten vereinbart. Aber ist das die Aufgabe der Schule? Wer soll denn jeden Morgen achthundert Geräte einsammeln und kontrollieren? Die Lehrer haben schon genug zu tun. Statt neuer Verbote sollte es lieber mehr Kurse für Eltern geben." }],
            "items": [{ "type": "rf", "q": "Dragan", "answer": false, "why": "He wants parent courses „Statt neuer Verbote“ and sees it as a family matter." }]
          },
          {
            "texts": [{ "title": "Luise, 16, Jena", "body": "Meine Freunde lachen über meine Meinung, aber ich stehe dazu. Wenn das Handy in der Tasche liegt, denke ich die ganze Zeit daran: Hat mir jemand geschrieben? Auf unserer Klassenfahrt mussten wir alle Geräte abgeben. Nach einem Tag hat sie keiner mehr vermisst. Von mir aus könnte das an der Schule jeden Tag so sein." }],
            "items": [{ "type": "rf", "q": "Luise", "answer": true, "why": "After handing in the phones on a trip she says it „könnte das an der Schule jeden Tag so sein“." }]
          }
        ]
      },
      {
        "context": "Sie möchten auf dem Campingplatz Seeblick Urlaub machen und lesen die Platzordnung.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Platzordnung Campingplatz Seeblick",
                "body": "Ankunft und Abreise\nDie Rezeption ist täglich von 8 bis 12 Uhr und von 14 bis 20 Uhr geöffnet. Bitte melden Sie sich nach Ihrer Ankunft sofort an. Wer erst nach 20 Uhr kommt, stellt sein Fahrzeug für die Nacht auf den Parkplatz vor der Schranke und meldet sich am nächsten Morgen an. Am Abreisetag muss Ihr Platz bis 11 Uhr frei sein.\n\nRuhezeiten\nVon 13 bis 15 Uhr und von 22 bis 7 Uhr ist Ruhezeit. Dann bleibt die Schranke geschlossen, und Musik dürfen Sie nur mit Kopfhörern hören.\n\nFeuer und Grillen\nOffenes Feuer ist auf dem ganzen Platz verboten. Mit Gas oder Strom dürfen Sie direkt am Zelt grillen. Grills mit Holzkohle sind nur auf der Grillwiese am See erlaubt. Bei großer Trockenheit kann die Platzleitung das Grillen ganz verbieten.\n\nSauberkeit\nBitte trennen Sie Ihren Müll. Die Container stehen hinter der Rezeption. Geschirr waschen Sie bitte nur in der Spülküche, nicht in den Waschräumen. Kinder unter sechs Jahren dürfen die Waschräume nur zusammen mit Erwachsenen benutzen.\n\nBesucher und Hunde\nIhre Gäste sind bis 22 Uhr willkommen. Alle Gäste müssen sich an der Rezeption anmelden und zahlen 3 Euro pro Person. Möchten sie über Nacht bleiben, gilt der normale Übernachtungspreis. Hunde sind an der Leine erlaubt, am Badestrand jedoch das ganze Jahr verboten."
              }
            ],
            "items": [
              { "type": "mc", "q": "Wer um 21 Uhr ankommt, …", "options": ["lässt sein Auto zuerst außerhalb des Platzes stehen.", "muss sich noch am selben Abend anmelden.", "darf bis 22 Uhr auf den Platz fahren."], "answer": 0, "why": "After 20 Uhr the vehicle goes „für die Nacht auf den Parkplatz vor der Schranke“." },
              { "type": "mc", "q": "Mit Holzkohle grillen darf man …", "options": ["vor dem eigenen Zelt.", "auf dem ganzen Platz nicht.", "nur an einem bestimmten Ort."], "answer": 2, "why": "Charcoal grills are allowed „nur auf der Grillwiese am See“." },
              { "type": "mc", "q": "Teller und Tassen soll man …", "options": ["in den Waschräumen sauber machen.", "in einem eigenen Raum dafür spülen.", "nach der Benutzung an der Rezeption abgeben."], "answer": 1, "why": "Dishes are washed „nur in der Spülküche“." },
              { "type": "mc", "q": "Besucher der Campinggäste …", "options": ["dürfen nicht auf dem Platz schlafen.", "können den Platz am Tag kostenlos betreten.", "müssen für ihren Besuch etwas bezahlen."], "answer": 2, "why": "Guests must register „und zahlen 3 Euro pro Person“." }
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
              "scene": "Nachricht auf der Mailbox",
              "lines": [{ "s": "Herr Lohmann", "v": "m1", "t": "Guten Tag, Frau Demir, hier ist die Autowerkstatt Lohmann. Ihr Wagen steht noch bei uns. Die Bremsen haben wir heute Morgen erneuert, damit ist alles in Ordnung. Beim Testen haben wir aber gemerkt, dass die Batterie sehr schwach ist. Sie hält vielleicht noch ein paar Wochen, aber im Winter bekommen Sie sicher Probleme. Sollen wir sie gleich austauschen? Das würde 120 Euro kosten. Bitte rufen Sie uns bis 16 Uhr zurück. Dann können Sie das Auto morgen früh abholen." }]
            },
            "items": [
              { "type": "rf", "q": "Die Bremsen am Auto müssen noch repariert werden.", "answer": false, "why": "That is done: „Die Bremsen haben wir heute Morgen erneuert“." },
              { "type": "mc", "q": "Was soll Frau Demir heute tun?", "options": ["Ihr Auto abholen.", "Der Werkstatt ihre Entscheidung mitteilen.", "Eine neue Batterie kaufen."], "answer": 1, "why": "The garage asks „Sollen wir sie gleich austauschen?“ and wants a call back by 16 Uhr." }
            ]
          },
          {
            "audio": {
              "scene": "Durchsage am Bahnhof",
              "lines": [{ "s": "Ansagerin", "v": "f1", "t": "Verehrte Fahrgäste auf Gleis 7: Der Schnellzug nach Kiel, Abfahrt 14 Uhr 22, fährt heute wegen einer technischen Störung nur bis Hamburg. Dort wartet auf dem Gleis gegenüber ein Regionalzug, der Sie weiter nach Kiel bringt. Ihre Fahrkarten gelten auch in diesem Zug. Bitte beachten Sie außerdem: Der Wagen mit dem Restaurant fehlt heute. Getränke und belegte Brötchen bekommen Sie aber noch am Kiosk hier auf dem Bahnsteig. Der Zug fährt etwa zehn Minuten später ab. Wir bitten um Entschuldigung." }]
            },
            "items": [
              { "type": "rf", "q": "Fahrgäste nach Kiel müssen heute umsteigen.", "answer": true, "why": "The train goes „nur bis Hamburg“, where a regional train continues to Kiel." },
              { "type": "mc", "q": "Wer auf der Reise etwas essen möchte, …", "options": ["sollte vor der Abfahrt etwas kaufen.", "findet das Restaurant heute in einem anderen Wagen.", "bekommt wegen der Störung ein Brötchen geschenkt."], "answer": 0, "why": "The restaurant car is missing, but food is available „noch am Kiosk hier auf dem Bahnsteig“." }
            ]
          },
          {
            "audio": {
              "scene": "Verkehrsmeldung im Radio",
              "lines": [{ "s": "Radiosprecher", "v": "m2", "t": "Und hier kommt der Verkehr: Auf der Autobahn Richtung Norden gibt es zwischen Altental und Bergwiesen acht Kilometer Stau. Der Grund ist kein Unfall, sondern der Beginn der Schulferien. Im Moment brauchen Sie dort etwa vierzig Minuten länger. Der Weg über die Dörfer ist leider keine gute Idee, denn auch dort geht zurzeit nichts mehr. Die Polizei rät: Fahren Sie, wenn möglich, erst nach 20 Uhr los. Dann soll es wieder leerer sein. Um halb sieben melden wir uns mit neuen Informationen." }]
            },
            "items": [
              { "type": "rf", "q": "Auf der Autobahn ist ein Unfall passiert.", "answer": false, "why": "„Der Grund ist kein Unfall, sondern der Beginn der Schulferien“." },
              { "type": "mc", "q": "Was empfiehlt die Polizei den Autofahrern?", "options": ["Sie sollen kleinere Straßen benutzen.", "Sie sollen mit der Bahn fahren.", "Sie sollen erst am späteren Abend starten."], "answer": 2, "why": "The advice is „Fahren Sie, wenn möglich, erst nach 20 Uhr los“." }
            ]
          },
          {
            "audio": {
              "scene": "Nachricht von einer Freundin",
              "lines": [{ "s": "Lilli", "v": "f2", "t": "Hallo Oskar, hier ist Lilli. Du, wegen Samstag: Ich habe jetzt die Karten für das Konzert, es waren die letzten beiden. Meine Schwester kann leider doch nicht mitkommen, sie muss arbeiten. Wir sind also nur zu zweit. Das Konzert fängt um acht an, aber ich würde gern vorher noch etwas essen. Wie wäre es um sechs in dem neuen Restaurant am Markt? Einen Tisch brauchen wir nicht zu bestellen, da ist immer etwas frei. Und das Geld für die Karte kannst du mir am Samstag geben. Sag mir bitte bis morgen, ob dir sechs Uhr passt. Tschüs!" }]
            },
            "items": [
              { "type": "rf", "q": "Lillis Schwester geht nicht mit ins Konzert.", "answer": true, "why": "„Meine Schwester kann leider doch nicht mitkommen“ because she has to work." },
              { "type": "mc", "q": "Was soll Oskar bis morgen machen?", "options": ["Einen Tisch im Restaurant reservieren.", "Lilli das Geld für die Karte geben.", "Lilli sagen, ob er zu der Uhrzeit kann."], "answer": 2, "why": "She asks „Sag mir bitte bis morgen, ob dir sechs Uhr passt“." }
            ]
          },
          {
            "audio": {
              "scene": "Durchsage an der Seilbahn",
              "lines": [{ "s": "Mitarbeiterin", "v": "f1", "t": "Liebe Gäste der Seilbahn Hochstein! Wegen des starken Windes mussten wir den Betrieb um 13 Uhr stoppen. Am Nachmittag soll es ruhiger werden. Wir hoffen deshalb, dass wir ab 15 Uhr wieder fahren können. Wer jetzt oben auf dem Berg ist, bekommt im Gasthaus einen kostenlosen Tee. Wenn Sie nicht warten möchten: Der Fußweg ins Tal ist offen und dauert zwei Stunden. Gehen Sie ihn aber bitte nur mit festen Schuhen. Karten, die Sie heute nicht benutzen konnten, bleiben bis Ende des Jahres gültig. Vielen Dank für Ihr Verständnis." }]
            },
            "items": [
              { "type": "rf", "q": "Es steht fest, dass die Seilbahn heute nicht mehr fährt.", "answer": false, "why": "They hope to run again: „dass wir ab 15 Uhr wieder fahren können“." },
              { "type": "mc", "q": "Wer seine Fahrkarte heute nicht nutzen kann, …", "options": ["bekommt im Gasthaus sein Geld zurück.", "kann an einem anderen Tag damit fahren.", "muss sie bis 15 Uhr umtauschen."], "answer": 1, "why": "Unused tickets „bleiben bis Ende des Jahres gültig“." }
            ]
          }
        ]
      },
      {
        "context": "Sie nehmen an einer Führung in einem alten Leuchtturm an der Küste teil.",
        "blocks": [
          {
            "audio": {
              "scene": "Führung am Leuchtturm",
              "lines": [
                { "s": "Frau Petersen", "v": "f1", "t": "Herzlich willkommen am Leuchtturm von Norderhaken! Mein Name ist Inga Petersen. Bevor wir hinaufsteigen, möchte ich Ihnen hier unten etwas über den Turm erzählen. Oben ist der Wind nämlich oft so stark, dass man mich kaum versteht." },
                { "s": "Frau Petersen", "v": "f1", "t": "Der Turm wurde 1878 gebaut. Vorher gab es hier nur ein Feuer auf einem Hügel, und in einem einzigen Winter sind drei Schiffe verunglückt. Danach haben die Fischer aus dem Dorf angefangen, Geld für einen Turm zu sammeln. Erst als das nicht reichte, hat auch der Staat etwas dazugegeben. Darauf ist man im Dorf bis heute stolz." },
                { "s": "Frau Petersen", "v": "f1", "t": "Heute ist der Turm rot und weiß, so wie man es von Postkarten kennt. Früher war er aber ganz grau. Die Farben bekam er erst in den fünfziger Jahren, denn die Kapitäne konnten ihn am Tag bei Nebel nicht gut erkennen." },
                { "s": "Frau Petersen", "v": "f1", "t": "Bis 1986 hat hier noch eine Familie gelebt. Der letzte Leuchtturmwärter hieß Hinrich Brodersen. Er hatte vier Kinder, und die mussten jeden Tag bei jedem Wetter sechs Kilometer zur Schule laufen. Seine jüngste Tochter besucht uns noch manchmal. Sie sagt, der lange Weg hat ihr nichts ausgemacht, und einsam war sie mit drei Geschwistern auch nicht. Am schlimmsten war für sie, dass sie im Haus nie laut spielen durfte. Ihr Vater musste ja am Tag schlafen, weil er nachts gearbeitet hat." },
                { "s": "Frau Petersen", "v": "f1", "t": "Heute steuert ein Computer das Licht, und der steht achtzig Kilometer entfernt in der Stadt. In der alten Wohnung kann man seit fünf Jahren heiraten. Im Sommer kommen jede Woche bis zu zehn Paare. Falls Sie auch Interesse haben: Für den nächsten Sommer sind leider schon alle Termine vergeben." },
                { "s": "Frau Petersen", "v": "f1", "t": "So, und nun gehen wir nach oben. Es sind 172 Stufen, einen Aufzug gibt es nicht. Machen Sie ruhig Pausen, wir haben Zeit. Große Taschen lassen Sie bitte hier unten, denn die Treppe ist sehr eng. Ich schließe den Raum natürlich ab. Fotografieren dürfen Sie überall. Und wenn Sie nachher wieder unten sind, zeigen Sie im kleinen Café einfach Ihre Eintrittskarte. Dann bekommen Sie eine Tasse Tee umsonst." }
              ]
            },
            "items": [
              { "type": "mc", "q": "Frau Petersen erzählt schon unten vom Turm, weil …", "options": ["man sie oben schlecht hören kann.", "es oben zu wenig Platz gibt.", "noch nicht alle Gäste da sind."], "answer": 0, "why": "The wind upstairs is so strong, „dass man mich kaum versteht“." },
              { "type": "mc", "q": "Das erste Geld für den Turm kam …", "options": ["vom Staat.", "von den Kapitänen der Schiffe.", "von Leuten aus dem Dorf."], "answer": 2, "why": "„die Fischer aus dem Dorf“ started collecting; the state only added money later." },
              { "type": "mc", "q": "Der Turm wurde rot und weiß gestrichen, …", "options": ["weil er auf Postkarten schöner aussehen sollte.", "damit man ihn vom Schiff aus besser sieht.", "weil man das Dorf für Touristen verschönern wollte."], "answer": 1, "why": "The captains „konnten ihn am Tag bei Nebel nicht gut erkennen“." },
              { "type": "mc", "q": "Was fand die jüngste Tochter des Leuchtturmwärters am schlimmsten?", "options": ["Dass sie so weit zur Schule laufen musste.", "Dass sie zu Hause leise sein musste.", "Dass sie dort niemanden zum Spielen hatte."], "answer": 1, "why": "Worst was „dass sie im Haus nie laut spielen durfte“." },
              { "type": "mc", "q": "Vor dem Aufstieg sollen die Gäste …", "options": ["große Taschen unten lassen.", "im Café einen Tee trinken.", "ihre Kameras abgeben."], "answer": 0, "why": "She asks „Große Taschen lassen Sie bitte hier unten“; photos are allowed and tea comes afterwards." }
            ]
          }
        ]
      },
      {
        "context": "Sie sitzen im Bus und hören, wie sich zwei Bekannte unterhalten: Katrin und Jens.",
        "blocks": [
          {
            "audio": {
              "scene": "Im Bus",
              "lines": [
                { "s": "Jens", "v": "m1", "t": "Katrin? Das gibt es ja nicht! Was machst du denn hier im Bus?" },
                { "s": "Katrin", "v": "f1", "t": "Jens! Ich fahre jetzt jeden Tag mit dem Bus. Wir haben unser Auto im Mai verkauft. Und wie geht es dir? Du warst doch am Wochenende auf der Hochzeit von deinem Cousin, oder?" },
                { "s": "Jens", "v": "m1", "t": "Na ja, sagen wir so: Am Ende war ich da. Aber die Zeremonie in der Kirche habe ich verpasst." },
                { "s": "Katrin", "v": "f1", "t": "Nein! Wie ist das denn passiert?" },
                { "s": "Jens", "v": "m1", "t": "Die Feier war in Neukirchen. Ich habe den Ort ins Navi eingegeben und bin losgefahren. Nach drei Stunden stand ich vor der Kirche, und es war kein Mensch da." },
                { "s": "Katrin", "v": "f1", "t": "Hast du dich im Datum geirrt?" },
                { "s": "Jens", "v": "m1", "t": "Nein, das Datum hat gestimmt. Aber es gibt ganz viele Orte, die Neukirchen heißen! Ich war im falschen, zweihundert Kilometer vom richtigen entfernt." },
                { "s": "Katrin", "v": "f1", "t": "Oh nein! Stand denn keine Postleitzahl auf der Einladung?" },
                { "s": "Jens", "v": "m1", "t": "Doch, natürlich. Ich habe nur nicht richtig hingeschaut. Es war also meine eigene Schuld." },
                { "s": "Katrin", "v": "f1", "t": "War dein Cousin sehr böse?" },
                { "s": "Jens", "v": "m1", "t": "Überhaupt nicht. Er hat so gelacht, dass er kaum sprechen konnte, und die Geschichte beim Abendessen sogar allen Gästen erzählt. Da war ich nämlich endlich da." },
                { "s": "Katrin", "v": "f1", "t": "Dann war es ja doch noch ein schöner Tag." },
                { "s": "Jens", "v": "m1", "t": "Ja, wir haben bis drei Uhr getanzt. Eigentlich wollte ich danach noch zurückfahren, aber ich war viel zu müde. Ich habe dann bei meiner Tante auf dem Sofa geschlafen und bin erst am nächsten Mittag gefahren." },
                { "s": "Katrin", "v": "f1", "t": "Mir ist auch mal so etwas passiert. In Italien habe ich mich in den falschen Zug gesetzt. Ich wollte nach Florenz und bin in einem kleinen Ort am Meer gelandet. Dort war es so schön, dass ich drei Tage geblieben bin." },
                { "s": "Jens", "v": "m1", "t": "Da hattest du mehr Glück als ich! Sag mal, vermisst du euer Auto eigentlich nicht?" },
                { "s": "Katrin", "v": "f1", "t": "Am Anfang schon, vor allem beim Einkaufen. Aber wir sparen jetzt fast dreihundert Euro im Monat. Und im Bus kann ich endlich wieder lesen. Nur abends ärgere ich mich manchmal, weil nach zehn kaum noch etwas fährt." },
                { "s": "Jens", "v": "m1", "t": "Für mich wäre das nichts. Ich muss ja jeden Tag zu Kunden in die Dörfer. Heute fahre ich nur Bus, weil mein Wagen in der Werkstatt ist." },
                { "s": "Katrin", "v": "f1", "t": "Du, an der nächsten Haltestelle muss ich raus. Wollen wir nicht mal wieder zusammen kochen? Vielleicht am Freitag?" },
                { "s": "Jens", "v": "m1", "t": "Freitag habe ich Training, aber Samstag wäre super. Komm doch zu mir, dann zeige ich dir die Fotos." },
                { "s": "Katrin", "v": "f1", "t": "Gern, dann also Samstag! Ich bringe den Nachtisch mit. Und keine Sorge: Deine Adresse finde ich auch ohne Navi. Tschüs, Jens!" },
                { "s": "Jens", "v": "m1", "t": "Tschüs, bis dann!" }
              ]
            },
            "items": [
              { "type": "rf", "q": "Jens hat den Tag der Hochzeit verwechselt.", "answer": false, "why": "He says „das Datum hat gestimmt“; he went to the wrong town." },
              { "type": "rf", "q": "Auf der Einladung fehlte die Postleitzahl.", "answer": false, "why": "It was there („Doch, natürlich“), he just did not look properly." },
              { "type": "rf", "q": "Der Cousin fand die Geschichte von Jens lustig.", "answer": true, "why": "„Er hat so gelacht, dass er kaum sprechen konnte“." },
              { "type": "rf", "q": "Jens ist in der Nacht nach der Feier nach Hause gefahren.", "answer": false, "why": "He slept at his aunt's and left „erst am nächsten Mittag“." },
              { "type": "rf", "q": "Katrin war in Italien an einem Ort, den sie eigentlich nicht besuchen wollte.", "answer": true, "why": "She wanted to go to Florence but took „den falschen Zug“ to a place by the sea." },
              { "type": "rf", "q": "Katrin gibt ohne Auto weniger Geld aus.", "answer": true, "why": "„wir sparen jetzt fast dreihundert Euro im Monat“." },
              { "type": "rf", "q": "Katrin und Jens wollen am Freitag zusammen kochen.", "answer": false, "why": "Jens has training on Friday; they agree on „dann also Samstag“." }
            ]
          }
        ]
      },
      {
        "context": "Der Moderator der Radiosendung „Thema am Abend“ diskutiert mit der Vermieterin Sabine Gerlach und dem Mieter Murat Kaya über Haustiere in der Mietwohnung.",
        "options": [
          { "key": "a", "title": "Moderator" },
          { "key": "b", "title": "Sabine Gerlach" },
          { "key": "c", "title": "Murat Kaya" }
        ],
        "blocks": [
          {
            "audio": {
              "scene": "Radiosendung „Thema am Abend“",
              "lines": [
                { "s": "Moderator", "v": "m1", "t": "Guten Abend und willkommen bei Thema am Abend. In fast jedem zweiten Haushalt in Deutschland lebt ein Tier. In Mietwohnungen gibt es deswegen aber oft Streit. Darüber spreche ich heute mit Sabine Gerlach, sie vermietet zwölf Wohnungen, und mit Murat Kaya, der mit seinem Hund zur Miete wohnt. Herr Kaya, war es schwer, eine Wohnung zu finden?" },
                { "s": "Murat Kaya", "v": "m2", "t": "Sehr schwer. Ich habe acht Monate gesucht. Sobald ich den Hund erwähnt habe, war das Gespräch meistens zu Ende. Ein Vermieter hat sogar einfach aufgelegt." },
                { "s": "Moderator", "v": "m1", "t": "Das kenne ich. Als ich vor Jahren umgezogen bin, habe ich dem Vermieter von meiner Katze erst nach dem Einzug erzählt. Das war natürlich nicht richtig. Frau Gerlach, was hätten Sie dazu gesagt?" },
                { "s": "Sabine Gerlach", "v": "f1", "t": "Ich wäre sauer gewesen, ehrlich gesagt. Ich habe nichts gegen Tiere, aber ich möchte vorher Bescheid wissen. Und dann schaue ich mir jeden Fall einzeln an. Eine Katze in einer großen Wohnung ist kein Problem, drei große Hunde in einem Zimmer schon." },
                { "s": "Moderator", "v": "m1", "t": "Was macht Ihnen denn am meisten Sorgen?" },
                { "s": "Sabine Gerlach", "v": "f1", "t": "Die Schäden. Vor zwei Jahren ist eine Familie ausgezogen, deren Hund alle Türen zerkratzt hatte. Die Reparatur hat mehr als viertausend Euro gekostet, und das meiste davon musste ich am Ende selbst bezahlen." },
                { "s": "Murat Kaya", "v": "m2", "t": "Das ist ärgerlich, das verstehe ich. Aber dafür gibt es Versicherungen. Meine kostet sechs Euro im Monat und bezahlt auch Schäden in der Mietwohnung." },
                { "s": "Sabine Gerlach", "v": "f1", "t": "Das hilft aber nicht bei allen Problemen. Denken Sie an die Nachbarn! Ein Mieter von mir war zehn Stunden am Tag im Büro, und sein Hund hat die ganze Zeit gebellt. Das war für alle schlimm, auch für das Tier. Wer den ganzen Tag arbeitet, sollte sich meiner Meinung nach keinen Hund anschaffen." },
                { "s": "Murat Kaya", "v": "m2", "t": "Das sehe ich anders. Ich arbeite auch den ganzen Tag, aber ich nehme meinen Hund mit ins Büro. Und wenn das mal nicht geht, passt eine Nachbarin auf ihn auf. Seit ich mit dem Hund spazieren gehe, kenne ich übrigens fast alle Leute im Haus. Vorher haben wir uns nicht einmal gegrüßt." },
                { "s": "Moderator", "v": "m1", "t": "Das haben uns auch einige Hörer geschrieben. Wie kann man denn Streit von Anfang an vermeiden?" },
                { "s": "Sabine Gerlach", "v": "f1", "t": "Mit klaren Regeln im Vertrag. Bei mir steht zum Beispiel, dass Hunde im Treppenhaus an die Leine müssen und dass der Besitzer die Treppe putzt, wenn sie schmutzig ist. Seitdem beschwert sich kaum noch jemand." },
                { "s": "Murat Kaya", "v": "m2", "t": "Regeln finde ich gut. Aber ich würde noch etwas anderes vorschlagen: Man sollte sich vor dem Einzug mit dem Tier treffen. Meine jetzige Vermieterin wollte meinen Hund erst sehen und hat danach sofort Ja gesagt." },
                { "s": "Sabine Gerlach", "v": "f1", "t": "Ein Treffen mit dem Hund? Darauf bin ich noch nie gekommen. Darüber muss ich nachdenken." },
                { "s": "Moderator", "v": "m1", "t": "Zum Schluss noch ein Hinweis, denn viele Mieter wissen das nicht: Für Hamster oder Fische muss man den Vermieter gar nicht fragen, die sind normalerweise immer erlaubt. Bei Hunden und Katzen sollte man dagegen vorher miteinander reden. Frau Gerlach, Herr Kaya, vielen Dank für das Gespräch. Und Ihnen zu Hause noch einen schönen Abend!" }
              ]
            },
            "items": [
              { "type": "match", "q": "Bei der Wohnungssuche waren viele Vermieter nicht mehr interessiert, als sie von dem Tier hörten.", "answer": "c", "why": "Kaya: „Sobald ich den Hund erwähnt habe, war das Gespräch meistens zu Ende“." },
              { "type": "match", "q": "Ich habe einem Vermieter anfangs nicht gesagt, dass ich ein Tier habe.", "answer": "a", "why": "The moderator told him about the cat „erst nach dem Einzug“." },
              { "type": "match", "q": "Ob ein Tier in der Wohnung leben darf, hängt für mich von der Situation ab.", "answer": "b", "why": "Gerlach: „dann schaue ich mir jeden Fall einzeln an“." },
              { "type": "match", "q": "Ein Tier hat in einer Wohnung viel kaputt gemacht, und das wurde für mich teuer.", "answer": "b", "why": "Gerlach paid most of the 4000 euros after a dog „alle Türen zerkratzt hatte“." },
              { "type": "match", "q": "Menschen, die Vollzeit arbeiten, sollten lieber keinen Hund haben.", "answer": "b", "why": "Gerlach: „Wer den ganzen Tag arbeitet, sollte sich … keinen Hund anschaffen“; Kaya disagrees." },
              { "type": "match", "q": "Durch das Tier habe ich Kontakt zu den Nachbarn bekommen.", "answer": "c", "why": "Kaya now knows „fast alle Leute im Haus“ thanks to walks with the dog." },
              { "type": "match", "q": "Vermieter sollten das Tier kennenlernen, bevor der Mieter einzieht.", "answer": "c", "why": "Kaya: „Man sollte sich vor dem Einzug mit dem Tier treffen“; the idea is new to Gerlach." },
              { "type": "match", "q": "Kleine Tiere darf man normalerweise ohne Erlaubnis in der Wohnung halten.", "answer": "a", "why": "The moderator: „Für Hamster oder Fische muss man den Vermieter gar nicht fragen“." }
            ]
          }
        ]
      }
    ]
  },
  "schreiben": {
    "tasks": [
      {
        "prompt": "Sie haben am Wochenende einen Ausflug in eine andere Stadt gemacht und sich dort verlaufen. Ihre Freundin Mareike konnte nicht mitkommen, weil sie arbeiten musste. Schreiben Sie ihr eine E-Mail.",
        "points": ["Beschreiben Sie: Was ist auf dem Ausflug passiert?", "Begründen Sie: Was hat Ihnen am besten gefallen und warum?", "Machen Sie einen Vorschlag für einen gemeinsamen Ausflug."],
        "model": "Liebe Mareike,\n\nschade, dass du am Samstag arbeiten musstest! Wir waren in Bamberg, und das Wetter war herrlich. Leider haben wir uns in der Altstadt verlaufen, weil mein Handy keinen Akku mehr hatte. Erst nach einer Stunde hat uns eine nette Frau den Weg zum Bahnhof gezeigt.\n\nAm besten hat mir trotzdem der Spaziergang am Fluss gefallen, denn dort war es ruhig und man konnte die alten Häuser sehen.\n\nHast du Lust, im Juni mit mir noch einmal hinzufahren? Der erste Samstag würde mir gut passen. Diesmal nehme ich einen Stadtplan mit!\n\nLiebe Grüße\nSamira"
      },
      {
        "prompt": "Im Fernsehen lief eine Diskussion zum Thema „Einkaufen im Internet“. Auf der Internetseite der Sendung hat jemand diesen Kommentar geschrieben. Schreiben Sie nun Ihre Meinung.",
        "quote": "Andreas, 20.15 Uhr: Ich kaufe fast alles im Internet. Das ist bequem, und ich finde immer den besten Preis. Geschäfte in der Stadt braucht doch heute niemand mehr!",
        "model": "Ich kann Andreas gut verstehen, denn Einkaufen im Internet spart wirklich viel Zeit. Auch ich bestelle manchmal Bücher oder Geschenke, wenn ich lange arbeiten muss.\n\nTrotzdem bin ich nicht seiner Meinung. Kleidung und Schuhe möchte ich anprobieren, bevor ich sie bezahle. Außerdem bekomme ich im Geschäft eine persönliche Beratung. Viele Leute schicken die Hälfte ihrer Pakete zurück, und das ist schlecht für die Umwelt.\n\nWenn wir nur noch online einkaufen würden, müssten viele Läden schließen, und die Innenstädte wären leer. Deshalb finde ich es am besten, wenn man beides nutzt."
      },
      {
        "prompt": "Ihre Kursleiterin, Frau Adler, hat für Freitag einen Ausflug ins Museum geplant. Sie können nicht mitkommen. Schreiben Sie an Frau Adler. Entschuldigen Sie sich höflich, erklären Sie, warum Sie nicht kommen können, und fragen Sie, was Sie zu Hause vorbereiten sollen.",
        "model": "Sehr geehrte Frau Adler,\n\nvielen Dank für die Einladung zum Museumsbesuch. Leider kann ich am Freitag nicht mitkommen, weil ich einen wichtigen Termin beim Zahnarzt habe. Das tut mir sehr leid. Könnten Sie mir bitte sagen, welche Aufgaben ich zu Hause vorbereiten soll?\n\nMit freundlichen Grüßen\nDaniel Moreno"
      }
    ]
  },
  "sprechen": {
    "tasks": [
      {
        "prompt": "Ihr Deutschkurs endet in vier Wochen. Sie möchten mit der Gruppe einen Tagesausflug machen. Besprechen Sie mit Ihrer Partnerin oder Ihrem Partner alle Stichpunkte. Bringen Sie eigene Ideen ein, gehen Sie auf die Ideen der anderen Person ein und einigen Sie sich.",
        "points": ["Wann fahren? (Tag, Uhrzeit)", "Wohin fahren und mit welchem Verkehrsmittel?", "Was dort unternehmen?", "Was mitnehmen und wer kümmert sich um was?"],
        "phrases": ["Ich schlage vor, dass wir …", "Was hältst du davon, wenn …?", "Das ist eine gute Idee, aber …", "Mir wäre es lieber, wenn …", "Einverstanden, dann machen wir das so.", "Könntest du dich um … kümmern?"],
        "model": "A: Unser Kurs ist bald zu Ende. Wollen wir einen Ausflug für die Gruppe planen?\nB: Ja, gern! Ich schlage vor, dass wir am Samstag fahren. In der Woche müssen viele arbeiten.\nA: Stimmt. Was hältst du davon, wenn wir uns um neun Uhr am Bahnhof treffen?\nB: Neun Uhr finde ich etwas früh. Mir wäre zehn Uhr lieber.\nA: Einverstanden. Und wohin fahren wir? Wir könnten an den See fahren.\nB: Eine gute Idee! Mit der Bahn dauert es nur vierzig Minuten, und eine Gruppenkarte ist günstig.\nA: Dort können wir ein Boot mieten oder spazieren gehen.\nB: Und wenn es regnet?\nA: Dann besuchen wir das kleine Museum im Ort.\nB: Super. Jeder bringt etwas zu essen mit. Könntest du dich um die Fahrkarten kümmern?\nA: Ja, das mache ich. Und du schreibst eine Nachricht an alle, in Ordnung?\nB: Klar, die schicke ich noch heute."
      },
      {
        "prompt": "Wählen Sie ein Thema und präsentieren Sie es. Sprechen Sie zu allen fünf Folien.",
        "themes": [
          { "title": "Reisen allein oder in der Gruppe?", "points": ["Einstieg: Nennen Sie das Thema und sagen Sie kurz, worüber Sie nacheinander sprechen.", "Eigene Erfahrung: Was haben Sie selbst dazu erlebt?", "Ihr Herkunftsland: Wie ist es dort? Nennen Sie Beispiele.", "Bewertung: Was spricht dafür, was dagegen? Wie denken Sie darüber und warum?", "Schluss: Fassen Sie das Wichtigste zusammen und danken Sie dem Publikum."] },
          { "title": "Brauchen Kinder ein eigenes Handy?", "points": ["Einstieg: Nennen Sie das Thema und sagen Sie kurz, worüber Sie nacheinander sprechen.", "Eigene Erfahrung: Was haben Sie selbst dazu erlebt?", "Ihr Herkunftsland: Wie ist es dort? Nennen Sie Beispiele.", "Bewertung: Was spricht dafür, was dagegen? Wie denken Sie darüber und warum?", "Schluss: Fassen Sie das Wichtigste zusammen und danken Sie dem Publikum."] }
        ],
        "phrases": ["In meiner Präsentation geht es um …", "Zuerst spreche ich über …, danach …", "Ich habe selbst erlebt, dass …", "In meiner Heimat ist es üblich, dass …", "Ein großer Vorteil ist, dass …", "Vielen Dank für Ihre Aufmerksamkeit."],
        "model": "Guten Tag, in meiner Präsentation geht es um die Frage, ob man lieber allein oder in der Gruppe reisen sollte. Zuerst erzähle ich von meinen Erfahrungen, dann von meiner Heimat, und danach nenne ich Vor- und Nachteile.\n\nIch bin letztes Jahr zum ersten Mal allein gereist, und zwar eine Woche nach Wien. Am Anfang war ich etwas unsicher, aber dann habe ich viele Leute kennengelernt.\n\nIn meiner Heimat fahren die meisten Menschen mit der Familie in den Urlaub. Wer allein reist, wird oft gefragt, ob er keine Freunde hat.\n\nEin Vorteil ist, dass man allein frei entscheiden kann. Ein Nachteil ist, dass man alles selbst organisieren muss und dass das Zimmer teurer ist. In der Gruppe hat man dagegen immer jemanden zum Reden. Meiner Meinung nach sollte jeder einmal allein reisen, weil man dabei selbstständiger wird.\n\nDamit bin ich am Ende. Vielen Dank fürs Zuhören! Haben Sie noch Fragen?"
      },
      {
        "prompt": "Wenn Sie fertig sind: Gehen Sie auf die Rückmeldung und die Fragen. Geben Sie danach auch Ihrer Partnerin oder Ihrem Partner eine Rückmeldung zu ihrer oder seiner Präsentation und stellen Sie eine Frage.",
        "points": ["Rückmeldung: „Deine Präsentation hat mir gut gefallen, besonders dein eigenes Beispiel.“", "Frage: „Würdest du auch in ein sehr fernes Land allein reisen?“", "Frage: „Ab welchem Alter sollte ein Kind deiner Meinung nach ein Handy bekommen?“", "Geben Sie eine Rückmeldung zur Präsentation Ihrer Partnerin oder Ihres Partners.", "Stellen Sie selbst eine Frage zu diesem Thema."],
        "phrases": ["Danke, das freut mich.", "Das ist eine interessante Frage.", "Ich denke, das hängt davon ab, ob …", "Deine Präsentation war sehr interessant, weil …", "Mich würde noch interessieren, …"],
        "model": "A: Deine Präsentation hat mir gut gefallen, besonders dein Beispiel aus Wien. Ich habe noch eine Frage: Würdest du auch in ein sehr fernes Land allein reisen?\nB: Danke, das freut mich. Das ist eine interessante Frage. Ich denke, das hängt davon ab, ob ich die Sprache spreche. Nach Spanien würde ich sofort allein fliegen, nach Japan lieber mit einer Freundin.\nA: Das kann ich verstehen.\nB: Deine Präsentation über Handys war auch sehr interessant, weil du viele Beispiele genannt hast. Mich würde noch interessieren, ab welchem Alter dein eigenes Kind ein Handy bekommen soll.\nA: Ich finde, ab elf oder zwölf Jahren ist es sinnvoll, weil die Kinder dann allein zur Schule fahren."
      }
    ]
  }
});
