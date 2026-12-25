registerTest({
  "id": "b1-03",
  "level": "B1",
  "format": "B1",
  "title": "Neue Wege im Beruf",
  "summary": "Leaving an office job, trainees running a hotel, finding a flat, New Year fireworks, a chocolate factory and pocket money",
  "lesen": {
    "parts": [
      {
        "context": "Sie lesen im Internet einen Blog-Beitrag von Ines über ihren neuen Beruf.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Vom Büro in die Backstube",
                "body": "Hallo zusammen,\n\nviele von euch haben gefragt, warum ich hier so lange nichts geschrieben habe. Die Antwort ist einfach: Ich gehe jetzt um acht Uhr abends ins Bett! Seit September mache ich nämlich eine Ausbildung zur Bäckerin, mit 38 Jahren.\n\nVorher habe ich vierzehn Jahre bei einer Versicherung gearbeitet. Schlecht war das nicht: Das Gehalt war gut, und mit den Kollegen treffe ich mich heute noch. Aber am Ende des Tages wusste ich oft nicht, was ich eigentlich gemacht hatte. Nach Feierabend habe ich dann Brot gebacken, erst für mich, dann für das halbe Haus.\n\nMeine Eltern waren entsetzt, als ich ihnen von meinem Plan erzählte. „So eine sichere Stelle gibt man doch nicht auf!“, meinte mein Vater. Mein Mann dagegen hat sofort gesagt, dass ich es versuchen soll. Ohne ihn hätte ich mich wohl nicht getraut, denn im ersten Jahr verdiene ich nicht einmal halb so viel wie früher. Auf den Sommerurlaub verzichten wir diesmal.\n\nIn der Berufsschule bin ich mit Abstand die Älteste. Davor hatte ich ein bisschen Angst, aber die Jugendlichen sind sehr nett zu mir. In Mathematik helfe ich ihnen, und sie erklären mir dafür die Lern-App auf dem Handy.\n\nUnd das frühe Aufstehen? Um halb drei klingelt der Wecker. Ich dachte, daran gewöhne ich mich nie. Inzwischen liebe ich die leeren Straßen und die Ruhe. Schwieriger ist etwas anderes: Meine Freunde sehe ich kaum noch, weil sie abends ausgehen wollen, wenn ich schon schlafe. Jetzt frühstücken wir eben sonntags zusammen.\n\nMein Chef hat mir schon angeboten, nach der Ausbildung zu bleiben. Aber ich träume davon, in unserem Dorf eine eigene kleine Bäckerei zu eröffnen, denn die letzte hat vor drei Jahren geschlossen. Drückt mir die Daumen!\n\nEure Ines"
              }
            ],
            "items": [
              { "type": "rf", "q": "Ines hat zu ihren früheren Kollegen noch Kontakt.", "answer": true, "why": "„mit den Kollegen treffe ich mich heute noch“." },
              { "type": "rf", "q": "Der Vater von Ines fand ihren Plan von Anfang an gut.", "answer": false, "why": "Her parents „waren entsetzt“; only her husband supported her at once." },
              { "type": "rf", "q": "Ines und ihr Mann müssen zurzeit sparen.", "answer": true, "why": "She earns less than half and „Auf den Sommerurlaub verzichten wir diesmal“." },
              { "type": "rf", "q": "Ines fühlt sich von den jungen Leuten in der Berufsschule schlecht behandelt.", "answer": false, "why": "„die Jugendlichen sind sehr nett zu mir“." },
              { "type": "rf", "q": "Ines hat immer noch große Probleme damit, so früh aufzustehen.", "answer": false, "why": "„Inzwischen liebe ich die leeren Straßen und die Ruhe“; seeing friends is harder." },
              { "type": "rf", "q": "Ines möchte sich später selbstständig machen.", "answer": true, "why": "She dreams of „eine eigene kleine Bäckerei“." }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen zwei Texte aus der Presse: über ein Hotel und über einen Supermarkt.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Eine Woche ohne Chefin",
                "body": "Wer in der ersten Novemberwoche im Hotel „Drei Linden“ übernachtete, wunderte sich vielleicht über die jungen Gesichter. An der Rezeption, in der Küche und sogar im Büro der Direktorin arbeiteten Auszubildende. Neun junge Leute zwischen 17 und 22 Jahren führten das Haus mit seinen 60 Zimmern sieben Tage lang ganz allein.\n\nDirektorin Beate Falk hat dieses Projekt vor vier Jahren eingeführt. „Früher haben uns viele Auszubildende nach der Prüfung verlassen, weil sie sich mehr Verantwortung wünschten“, sagt sie. „Heute bleiben die meisten.“ Falk selbst war während der Woche nicht im Hotel. Nur im Notfall durfte man sie anrufen.\n\nDas Telefon klingelte tatsächlich, aber nur ein einziges Mal: Am dritten Tag funktionierte die Heizung nicht mehr. Bevor Falk antworten konnte, hatte der 19-jährige Luca aber schon selbst einen Handwerker gefunden. Er war für diese Woche der Direktor. „Ich habe schlecht geschlafen“, gibt er zu. „Dass man als Chef ständig etwas entscheiden muss, hätte ich nicht gedacht. Einen Kollegen zu kritisieren, war für mich am schwersten.“\n\nDie Gäste wurden bei der Ankunft über das Projekt informiert. Beschwerden gab es kaum, im Gegenteil: Viele lobten die Freundlichkeit des Teams, und die Trinkgelder waren höher als sonst. Davon wollen die Auszubildenden nun gemeinsam einen Ausflug machen."
              }
            ],
            "items": [
              { "type": "mc", "q": "In diesem Text geht es darum, …", "options": ["dass junge Leute im Hotel keine Ausbildung mehr machen wollen.", "warum eine Direktorin ihr Hotel aufgibt.", "wie Auszubildende für kurze Zeit ein Hotel leiten."], "answer": 2, "why": "Nine trainees „führten das Haus … sieben Tage lang ganz allein“." },
              { "type": "mc", "q": "Seit es das Projekt gibt, …", "options": ["arbeiten mehr junge Leute nach der Ausbildung weiter im Hotel.", "ist die Direktorin nur noch selten im Hotel.", "müssen die Auszubildenden keine Prüfung mehr machen."], "answer": 0, "why": "Many used to leave; now „Heute bleiben die meisten“." },
              { "type": "mc", "q": "Was fand Luca in dieser Woche besonders schwierig?", "options": ["Einen Handwerker für die Heizung zu finden.", "Anderen zu sagen, was sie falsch machen.", "Mit unzufriedenen Gästen zu sprechen."], "answer": 1, "why": "„Einen Kollegen zu kritisieren, war für mich am schwersten“." }
            ]
          },
          {
            "texts": [
              {
                "title": "Einkaufen ohne Lärm",
                "body": "Dienstags um 16 Uhr wird es im Supermarkt von Familie Reuter in Altbrück plötzlich still. Die Musik geht aus, das Licht wird schwächer, und an den Kassen piept nichts mehr. Zwei Stunden lang räumen die Mitarbeiter keine Regale ein, und auch Durchsagen gibt es nicht. „Stille Stunden“ nennt Inhaberin Marlene Reuter dieses Angebot.\n\nDie Idee kam von einer Kundin. Ihr Sohn ist Autist und hält laute Geräusche und helles Licht nur schwer aus. Jeder Einkauf mit ihm endete mit Tränen. „Sie hat mich gefragt, ob wir nicht wenigstens die Musik ausmachen können“, erinnert sich Reuter. „Ich habe mich ein bisschen geschämt, weil ich nie daran gedacht hatte.“\n\nInzwischen kommen nicht nur Familien wie diese. Auch ältere Menschen und Eltern mit Babys nutzen die ruhige Zeit. Mehr verkauft wird dienstags allerdings nicht. Das ist der Chefin aber egal, denn die Stimmung im Laden sei an diesem Nachmittag einfach besser. Selbst die Angestellten, die am Anfang mehr Arbeit befürchteten, möchten auf die Pause vom Lärm nicht mehr verzichten.\n\nKritik gibt es nur selten. Einigen Kunden ist es zu dunkel, um das Kleingedruckte auf den Packungen zu lesen. Für sie liegen am Eingang nun kleine Taschenlampen bereit. Ab Januar will Reuter die stillen Stunden zusätzlich am Donnerstagvormittag anbieten."
              }
            ],
            "items": [
              { "type": "mc", "q": "In diesem Text geht es um …", "options": ["eine Zeit, in der man besonders ruhig einkaufen kann.", "einen Supermarkt, der dienstags früher schließt.", "Mitarbeiter, die sich über Lärm beschweren."], "answer": 0, "why": "For two hours on Tuesdays there is no music and dim light: „Stille Stunden“." },
              { "type": "mc", "q": "Marlene Reuter hat das Angebot eingeführt, weil …", "options": ["sie mehr Kunden gewinnen wollte.", "ihr eigener Sohn keinen Lärm mag.", "eine Mutter sie um Hilfe gebeten hat."], "answer": 2, "why": "„Die Idee kam von einer Kundin“ whose son cannot stand noise." },
              { "type": "mc", "q": "Was sagt der Text über die Folgen des Angebots?", "options": ["Dienstags verdient der Supermarkt mehr Geld.", "Den Mitarbeitern gefallen die ruhigen Stunden.", "Viele Kunden wollen wieder mehr Licht und Musik."], "answer": 1, "why": "The staff „möchten auf die Pause vom Lärm nicht mehr verzichten“; sales did not rise and criticism is rare." }
            ]
          }
        ]
      },
      {
        "context": "Sieben Personen suchen im Internet eine passende Wohnung oder ein Zimmer.",
        "options": [
          { "key": "a", "title": "Zimmer in Vierer-WG", "text": "Drei Studierende suchen Mitbewohner oder Mitbewohnerin. 14 Quadratmeter, hell, nahe der Universität, 380 Euro warm. Wir kochen oft zusammen und rauchen nicht." },
          { "key": "b", "title": "Ruhige Wohnung am Stadtrand", "text": "Zwei Zimmer im Erdgeschoss, keine Stufen, Bad mit breiter Dusche, sonnige Terrasse. 690 Euro. Der Bus hält vor dem Haus. Keine Haustiere." },
          { "key": "c", "title": "Wohnen auf Zeit", "text": "Modernes Apartment im Zentrum, komplett mit Möbeln, Geschirr und Bettwäsche. Mietdauer ein bis sechs Monate, 750 Euro inklusive Internet. Keine Parkmöglichkeit am Haus." },
          { "key": "d", "title": "Haus im Grünen", "text": "Fünf Zimmer, großer Garten und Garage, 20 Kilometer außerhalb der Stadt. Kindergarten und Grundschule sind im Ort. 1450 Euro, frei ab sofort." },
          { "key": "e", "title": "Zimmer gegen Hilfe", "text": "Ältere Dame bietet großes, möbliertes Zimmer mit eigenem Bad. Statt Miete erwarte ich zehn Stunden Hilfe pro Woche beim Einkaufen und im Haushalt." },
          { "key": "f", "title": "Über den Dächern", "text": "Drei Zimmer mit großem Balkon und herrlicher Aussicht, fünfter Stock ohne Aufzug. 820 Euro. Die Vermieterin wohnt nebenan und hat nichts gegen Hunde." },
          { "key": "g", "title": "Altbau in der Innenstadt", "text": "Vier Zimmer mit hohen Decken, erster Stock, direkt über einem Restaurant. 1300 Euro, auch für Wohngemeinschaften geeignet. Kein Balkon, keine Haustiere." },
          { "key": "h", "title": "Ferienwohnung am See", "text": "Gemütliche Wohnung für zwei bis vier Personen, zwei Fahrräder inklusive. Ab 70 Euro pro Nacht, buchbar für höchstens drei Wochen. Hunde nicht erlaubt." },
          { "key": "i", "title": "Neubau mit Aufzug", "text": "Zwei Zimmer im dritten Stock, moderne Küche, kein Balkon. In der Garage gibt es Strom für Ihr Elektroauto. 980 Euro, frei ab Oktober." },
          { "key": "j", "title": "Wohnen und arbeiten", "text": "Ein Zimmer mit Küche und Bad, dazu im Hof ein heller, 40 Quadratmeter großer Raum, zum Beispiel für ein Atelier oder eine Werkstatt. 900 Euro." }
        ],
        "blocks": [
          {
            "items": [
              { "type": "match", "q": "Anton arbeitet ab Oktober drei Monate für ein Projekt in der Stadt. Er hat keine eigenen Möbel und möchte allein wohnen.", "answer": "c", "why": "The apartment comes „komplett mit Möbeln“ for „ein bis sechs Monate“; the holiday flat allows only three weeks." },
              { "type": "match", "q": "Frau Seitz ist 74 und kann keine Treppen mehr steigen. Sie sucht eine kleine Wohnung und möchte dort auch einmal draußen in der Sonne sitzen.", "answer": "b", "why": "The ground floor flat has „keine Stufen“ and a „sonnige Terrasse“; the flat with a lift has no balcony." },
              { "type": "match", "q": "Herr Vogt zieht allein um. Er braucht einen Platz, an dem er sein Elektroauto laden kann, und möchte höchstens 800 Euro bezahlen.", "answer": "0", "why": "Only the new building has power for an electric car, but it costs „980 Euro“." },
              { "type": "match", "q": "Miriam ist Malerin. Sie sucht eine kleine Wohnung und möchte am selben Ort auch ihre großen Bilder malen.", "answer": "j", "why": "Besides the flat there is a bright 40 square metre room „für ein Atelier“." },
              { "type": "match", "q": "Jule beginnt ihr Studium. Sie kann keine Miete bezahlen, hat aber viel Zeit und packt gern im Alltag mit an.", "answer": "e", "why": "The elderly lady wants help „Statt Miete“; the shared flat costs 380 euros." },
              { "type": "match", "q": "Familie Haddad hat zwei Kinder im Alter von drei und sieben Jahren. Die beiden sollen im Freien spielen können.", "answer": "d", "why": "The house has a „großer Garten“, and kindergarten and primary school are in the village." },
              { "type": "match", "q": "Paul und Nina sind sehr sportlich und suchen mit ihrem Hund eine Wohnung, in der sie draußen frühstücken können. Sie können bis zu 900 Euro bezahlen.", "answer": "f", "why": "The flat has a „großem Balkon“, no lift, and the landlady „hat nichts gegen Hunde“." }
            ]
          }
        ]
      },
      {
        "context": "Sie lesen in einer Zeitschrift Kommentare zu der Frage, ob privates Feuerwerk an Silvester verboten werden soll. Ist die Person für ein Verbot?",
        "blocks": [
          {
            "texts": [{ "title": "Gisela, 66, Kassel", "body": "Als Kind stand ich mit meinem Großvater im Schnee, und wir haben zusammen die Raketen angeschaut. Das machen wir heute mit unseren Enkeln genauso. Ja, es ist laut, und am nächsten Morgen muss man die Straße fegen. Aber es ist doch nur eine Nacht im Jahr! Diese Freude möchte ich mir von niemandem nehmen lassen." }],
            "items": [{ "type": "rf", "q": "Gisela", "answer": false, "why": "It is only one night and „Diese Freude möchte ich mir von niemandem nehmen lassen“." }]
          },
          {
            "texts": [{ "title": "Marek, 35, Dresden", "body": "Ich arbeite als Krankenpfleger und hatte schon sechsmal an Silvester Dienst. Jedes Jahr kommen junge Leute mit verletzten Händen zu uns, manche verlieren sogar einen Finger. Man warnt sie seit Jahrzehnten, aber es hilft nichts. Meiner Meinung nach dürften nur Fachleute Raketen anzünden. Dann könnten wir das Feuerwerk alle genießen, und im Krankenhaus wäre es ruhig." }],
            "items": [{ "type": "rf", "q": "Marek", "answer": true, "why": "He says „dürften nur Fachleute Raketen anzünden“, so no private fireworks." }]
          },
          {
            "texts": [{ "title": "Leonie, 24, Potsdam", "body": "Unser Hund zittert schon Tage vorher, wenn die ersten Knaller zu hören sind. Letztes Jahr sind wir deshalb bis nach Dänemark gefahren. Meine Freunde sagen, dass ich übertreibe und dass man nicht alles regeln kann. Aber warum müssen Tiere, Kranke und kleine Kinder leiden, nur weil andere Spaß haben wollen? Der Staat sollte das endlich beenden." }],
            "items": [{ "type": "rf", "q": "Leonie", "answer": true, "why": "„Der Staat sollte das endlich beenden“." }]
          },
          {
            "texts": [{ "title": "Oliver, 47, Bochum", "body": "Persönlich gebe ich seit Jahren keinen Cent mehr für Raketen aus, ich finde das reine Geldverschwendung. Trotzdem muss nicht alles, was mir nicht gefällt, gleich verschwinden. Es reicht, wenn die Polizei streng gegen die Leute vorgeht, die gefährliche Sachen kaufen oder auf andere zielen. Die meisten Menschen feiern doch ganz vernünftig, und das sollen sie weiterhin dürfen." }],
            "items": [{ "type": "rf", "q": "Oliver", "answer": false, "why": "He buys none himself, but others „das sollen sie weiterhin dürfen“." }]
          },
          {
            "texts": [{ "title": "Aylin, 31, Augsburg", "body": "Früher war ich die Erste, die Raketen gekauft hat. Dann ist vor zwei Jahren der Balkon unserer Nachbarn abgebrannt, weil eine Rakete falsch geflogen ist. Zum Glück war niemand zu Hause. Seitdem sehe ich das anders. Eine schöne Lichtshow, die die Stadt organisiert, wäre ein guter Ersatz. Was jeder allein vor seiner Tür macht, sollte nicht mehr erlaubt sein." }],
            "items": [{ "type": "rf", "q": "Aylin", "answer": true, "why": "Private fireworks „sollte nicht mehr erlaubt sein“ after the balcony fire." }]
          },
          {
            "texts": [{ "title": "Joachim, 55, Lübeck", "body": "Alle reden vom Schmutz in der Luft. Natürlich ist der nicht gut, aber dann müssten wir auch über Autos, Flugzeuge und Kreuzfahrtschiffe sprechen. Ich verkaufe in meinem kleinen Laden Schreibwaren und an drei Tagen im Jahr auch Raketen. Dieses Geld brauche ich. Man könnte die Menge pro Person begrenzen, damit wäre ich einverstanden. Aber mehr bitte nicht!" }],
            "items": [{ "type": "rf", "q": "Joachim", "answer": false, "why": "He accepts only a limit per person: „Aber mehr bitte nicht!“." }]
          },
          {
            "texts": [{ "title": "Swantje, 38, Emden", "body": "In unserer Straße haben wir eine gute Lösung gefunden. Alle Familien legen Geld zusammen, und um Mitternacht zünden zwei Väter auf dem Parkplatz ein paar Raketen an. Um halb eins ist Schluss, dann räumen wir gemeinsam auf. Niemand wird verletzt, niemand beschwert sich. Wenn sich Nachbarn so absprechen, muss die Politik gar nichts vorschreiben." }],
            "items": [{ "type": "rf", "q": "Swantje", "answer": false, "why": "If neighbours agree, „muss die Politik gar nichts vorschreiben“." }]
          }
        ]
      },
      {
        "context": "Sie gehen zum ersten Mal ins Schwimmbad „Wellental“ und lesen die Badeordnung.",
        "blocks": [
          {
            "texts": [
              {
                "title": "Badeordnung Schwimmbad Wellental",
                "body": "Eintritt\nDie Kasse schließt eine Stunde vor dem Ende der Öffnungszeit. Kinder unter acht Jahren dürfen nur zusammen mit einer erwachsenen Person ins Bad. Wer das Bad verlässt, braucht für einen neuen Besuch eine neue Eintrittskarte. Das gilt auch für kurze Pausen.\n\nSchränke und Wertsachen\nFür die Schränke brauchen Sie eine 1-Euro-Münze, die Sie am Ende zurückbekommen. Nehmen Sie den Schlüssel mit ins Wasser. Bei Verlust zahlen Sie 20 Euro. Für Geld und Schmuck gibt es kleine Fächer direkt neben der Kasse. Für Wertsachen in den Schränken übernehmen wir keine Verantwortung.\n\nIm Bad\nDuschen Sie bitte, bevor Sie ins Wasser gehen. Schwimmen Sie nur in normaler Badekleidung. Vom Rand springen dürfen Sie nur im tiefen Becken. Das Sprungbrett ist offen, wenn das Personal es freigibt. Bälle und Luftmatratzen sind nur am Spielnachmittag erlaubt, also samstags von 14 bis 17 Uhr.\n\nEssen und Trinken\nMitgebrachte Speisen können Sie an den Tischen im Eingangsbereich essen. Am Becken ist Essen verboten, Wasser in Plastikflaschen ist dort aber erlaubt. Glasflaschen dürfen Sie nicht ins Bad mitnehmen.\n\nFotos\nAus Rücksicht auf andere Gäste ist das Fotografieren im ganzen Bad verboten. Möchten Sie bei einem Wettkampf Ihres Kindes Bilder machen, fragen Sie bitte vorher die Badleitung.\n\nWer gegen diese Regeln verstößt, muss das Bad verlassen. Das Eintrittsgeld wird dann nicht zurückgezahlt."
              }
            ],
            "items": [
              { "type": "mc", "q": "Wer das Bad für eine kurze Pause verlässt, …", "options": ["muss danach noch einmal bezahlen.", "soll an der Kasse seine Karte zeigen.", "darf eine Stunde später wiederkommen."], "answer": 0, "why": "You need „eine neue Eintrittskarte“, and that applies „auch für kurze Pausen“." },
              { "type": "mc", "q": "Geld und Schmuck …", "options": ["soll man bei den Mitarbeitern im Bad abgeben.", "sind in den Schränken der Umkleide am sichersten.", "kann man in der Nähe der Kasse einschließen."], "answer": 2, "why": "There are „kleine Fächer direkt neben der Kasse“ for valuables." },
              { "type": "mc", "q": "Mit einem Ball darf man …", "options": ["nur im tiefen Becken spielen.", "an einem bestimmten Tag spielen.", "nur nach Absprache mit dem Personal spielen."], "answer": 1, "why": "Balls are allowed only „samstags von 14 bis 17 Uhr“." },
              { "type": "mc", "q": "Direkt am Schwimmbecken darf man …", "options": ["Wasser aus einer Plastikflasche trinken.", "eigenes Essen verzehren.", "Fotos von seinen Kindern machen."], "answer": 0, "why": "At the pool eating is forbidden, but „Wasser in Plastikflaschen ist dort aber erlaubt“." }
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
              "scene": "Nachricht von einer Kollegin",
              "lines": [{ "s": "Vera", "v": "f1", "t": "Hallo Emil, hier ist Vera aus dem Restaurant. Du, ich habe eine Bitte. Ich habe am Samstag Spätdienst, aber meine Schwester feiert an dem Abend ihren vierzigsten Geburtstag. Könntest du meinen Dienst übernehmen? Dafür arbeite ich am Sonntag für dich, dann hast du den ganzen Tag frei. Mit dem Chef habe ich schon gesprochen, er ist einverstanden. Bitte ruf mich nicht an, ich bin bis heute Abend in einer Schulung. Schreib mir einfach eine kurze Nachricht. Danke!" }]
            },
            "items": [
              { "type": "rf", "q": "Vera möchte ihren Dienst mit Emil tauschen.", "answer": true, "why": "He should take Saturday and „Dafür arbeite ich am Sonntag für dich“." },
              { "type": "mc", "q": "Was soll Emil tun?", "options": ["Den Chef fragen.", "Vera anrufen.", "Vera schreiben."], "answer": 2, "why": "She says „Schreib mir einfach eine kurze Nachricht“." }
            ]
          },
          {
            "audio": {
              "scene": "Durchsage am Flughafen",
              "lines": [{ "s": "Ansager", "v": "m1", "t": "Achtung, eine Information für alle Passagiere nach Lissabon. Ihr Flug startet heute nicht von Ausgang B 12, sondern von Ausgang C 4. Bitte gehen Sie die Treppe hinunter und folgen Sie den gelben Schildern. Der Weg dauert ungefähr zehn Minuten. Der Flug ist pünktlich, das Einsteigen beginnt um 11 Uhr 15. Da das Flugzeug heute sehr voll ist, bitten wir Sie um Hilfe: Wer seinen kleinen Koffer nicht in der Kabine braucht, kann ihn am Ausgang kostenlos abgeben. Vielen Dank." }]
            },
            "items": [
              { "type": "rf", "q": "Das Flugzeug nach Lissabon hat Verspätung.", "answer": false, "why": "„Der Flug ist pünktlich“; only the gate has changed." },
              { "type": "mc", "q": "Die Passagiere können …", "options": ["ihr Handgepäck ohne Kosten abgeben.", "mit einem Bus zum neuen Ausgang fahren.", "auf einen anderen Flug warten."], "answer": 0, "why": "Small suitcases can be handed in „am Ausgang kostenlos“." }
            ]
          },
          {
            "audio": {
              "scene": "Veranstaltungstipp im Radio",
              "lines": [{ "s": "Radiosprecherin", "v": "f2", "t": "Suchen Sie eine neue Stelle oder einen Ausbildungsplatz? Dann haben wir einen Tipp für Sie. Am Mittwoch öffnet in der Stadthalle wieder die Jobmesse. Mehr als hundert Firmen aus der Region sind dabei, vor allem aus dem Handwerk und der Pflege. Sie müssen sich nicht anmelden, und auch der Eintritt ist frei. Bringen Sie aber unbedingt mehrere Kopien von Ihrem Lebenslauf mit. An Stand 7 schauen sich Fachleute Ihre Bewerbung an und geben Ihnen Tipps. Die Messe dauert nur einen Tag, und zwar von 9 bis 17 Uhr." }]
            },
            "items": [
              { "type": "rf", "q": "Für die Jobmesse muss man sich vorher anmelden.", "answer": false, "why": "„Sie müssen sich nicht anmelden“." },
              { "type": "mc", "q": "Was kann man auf der Messe machen?", "options": ["Kopien von Dokumenten machen lassen.", "Seine Bewerbung prüfen lassen.", "Einen kurzen Kurs in der Pflege besuchen."], "answer": 1, "why": "At stand 7 „schauen sich Fachleute Ihre Bewerbung an“." }
            ]
          },
          {
            "audio": {
              "scene": "Ansage einer Arztpraxis",
              "lines": [{ "s": "Praxis", "v": "f1", "t": "Guten Tag, Sie sind mit der Praxis von Doktor Hellmann verbunden. Wir sind zurzeit im Urlaub und ab dem 17. August wieder für Sie da. Bis dahin hilft Ihnen die Praxis von Frau Doktor Sommer in der Ringstraße 20. Bitte gehen Sie dort nicht ohne Termin hin, sondern rufen Sie vorher an. Die Nummer ist 5 5, 3 1, 8 0. Brauchen Sie ein Rezept für Ihre Medikamente? Dann hinterlassen Sie nach dem Ton Ihren Namen und Ihr Geburtsdatum. Das Rezept liegt dann am ersten Tag nach dem Urlaub für Sie bereit. Auf Wiederhören." }]
            },
            "items": [
              { "type": "rf", "q": "Die Praxis von Doktor Hellmann ist zurzeit geschlossen.", "answer": true, "why": "„Wir sind zurzeit im Urlaub“; another practice helps until 17 August." },
              { "type": "mc", "q": "Wer zu Frau Doktor Sommer gehen möchte, …", "options": ["kann ohne Termin kommen.", "muss ein Rezept mitbringen.", "soll zuerst dort anrufen."], "answer": 2, "why": "„gehen Sie dort nicht ohne Termin hin, sondern rufen Sie vorher an“." }
            ]
          },
          {
            "audio": {
              "scene": "Durchsage in einer Firma",
              "lines": [{ "s": "Hausverwaltung", "v": "m2", "t": "Liebe Kolleginnen und Kollegen, hier spricht die Hausverwaltung. Heute um 14 Uhr üben wir, was bei einem Feuer zu tun ist. Wenn Sie den Alarm hören, verlassen Sie bitte sofort das Gebäude. Benutzen Sie nur die Treppen, denn die Aufzüge werden ausgeschaltet. Lassen Sie Ihre Taschen und Jacken im Büro. Wir treffen uns alle auf dem Parkplatz hinter dem Haus. Bleiben Sie dort, bis Ihr Name aufgerufen wurde. Die Übung dauert etwa zwanzig Minuten. Danach gibt es für alle in der Kantine Kaffee und Kuchen." }]
            },
            "items": [
              { "type": "rf", "q": "In der Firma ist ein Feuer ausgebrochen.", "answer": false, "why": "It is only a drill: „üben wir, was bei einem Feuer zu tun ist“." },
              { "type": "mc", "q": "Was sollen die Mitarbeiter beim Alarm machen?", "options": ["In der Kantine warten.", "Ohne ihre Sachen nach draußen gehen.", "Mit dem Aufzug nach unten fahren."], "answer": 1, "why": "They must leave the building and „Lassen Sie Ihre Taschen und Jacken im Büro“." }
            ]
          }
        ]
      },
      {
        "context": "Sie nehmen an einer Führung durch eine kleine Schokoladenfabrik teil.",
        "blocks": [
          {
            "audio": {
              "scene": "Führung in der Schokoladenfabrik",
              "lines": [
                { "s": "Frau Moser", "v": "f2", "t": "Hallo und herzlich willkommen in unserer Schokoladenfabrik! Ich bin Christine Moser. Eigentlich arbeite ich hier im Labor und entwickle neue Sorten. Aber unser Kollege, der sonst die Führungen macht, ist heute auf einer Messe, deshalb haben Sie heute mich." },
                { "s": "Frau Moser", "v": "f2", "t": "Unsere Firma gibt es seit 1924. Der Gründer, Albert Winkler, war gar kein Bäcker oder Konditor, sondern Apotheker. Er hat Schokolade zuerst als Medizin verkauft, gegen Müdigkeit. Seine Kunden kamen aber auch dann wieder, wenn sie gar nicht müde waren. Da hat er verstanden, dass man damit gut verdienen kann, und die Apotheke geschlossen." },
                { "s": "Frau Moser", "v": "f2", "t": "Heute arbeiten hier 85 Menschen. Unseren Kakao kaufen wir direkt bei drei Bauernfamilien in Ecuador. Das ist teurer als auf dem großen Markt. Aber wir kennen die Leute persönlich und wissen, dass sie fair bezahlt werden. Das war unserer Chefin besonders wichtig, als sie vor zehn Jahren die Firma von ihrem Vater übernommen hat." },
                { "s": "Frau Moser", "v": "f2", "t": "Jetzt stehen wir vor der ältesten Maschine im Haus. Sie rührt die Schokolade fast drei Tage lang. Moderne Maschinen schaffen das in wenigen Stunden, und natürlich könnten wir uns so eine kaufen. Wir haben das auch getestet. Aber die Schokolade war danach nicht so weich, und unsere Kunden haben den Unterschied sofort bemerkt. Also bleibt die alte Dame hier stehen." },
                { "s": "Frau Moser", "v": "f2", "t": "Oft werde ich gefragt, welche Sorte am beliebtesten ist. Raten Sie mal! Bei Besuchern ist es die mit Chili, die nehmen viele als Geschenk mit. In den Geschäften verkaufen wir aber mit Abstand am meisten ganz normale Milchschokolade mit Nüssen. Meine eigene Lieblingssorte, dunkle Schokolade mit Birne, läuft leider nicht so gut. Die gibt es wohl nur noch bis Weihnachten." },
                { "s": "Frau Moser", "v": "f2", "t": "Gleich gehen wir in die Halle, in der verpackt wird. Dort ist es sehr laut, Sie bekommen deshalb Kopfhörer von mir. Bitte fassen Sie dort nichts an. Danach kommt der schönste Teil: In der Küche stellen Sie Ihre eigene Tafel her. Die muss dann eine Stunde kalt werden. In dieser Zeit können Sie in unserem Laden einkaufen oder sich das kleine Museum ansehen. So, und jetzt bitte alle mir nach!" }
              ]
            },
            "items": [
              { "type": "mc", "q": "Warum macht heute Frau Moser die Führung?", "options": ["Sie ist für alle Führungen zuständig.", "Der Kollege, der das sonst macht, ist nicht da.", "Sie möchte eine neue Sorte vorstellen."], "answer": 1, "why": "The usual guide „ist heute auf einer Messe“." },
              { "type": "mc", "q": "Albert Winkler hat Schokolade am Anfang verkauft, …", "options": ["damit seine Kunden wieder wach wurden.", "weil seine Apotheke schlecht lief.", "weil er Konditor gelernt hatte."], "answer": 0, "why": "He sold it „als Medizin …, gegen Müdigkeit“." },
              { "type": "mc", "q": "Die Firma benutzt noch die alte Maschine, weil …", "options": ["eine neue zu teuer ist.", "sie schneller arbeitet als neue Maschinen.", "die Schokolade damit besser wird."], "answer": 2, "why": "With a modern machine the chocolate „war danach nicht so weich“." },
              { "type": "mc", "q": "Welche Schokolade wird in den Geschäften am häufigsten gekauft?", "options": ["Die Schokolade mit Chili.", "Die Schokolade mit Birne.", "Die Schokolade mit Nüssen."], "answer": 2, "why": "In shops they sell „am meisten ganz normale Milchschokolade mit Nüssen“." },
              { "type": "mc", "q": "Was machen die Besucher in der Küche?", "options": ["Sie probieren verschiedene Sorten.", "Sie machen selbst Schokolade.", "Sie helfen beim Verpacken."], "answer": 1, "why": "„In der Küche stellen Sie Ihre eigene Tafel her“." }
            ]
          }
        ]
      },
      {
        "context": "Sie sitzen in einem Café und hören, wie sich zwei Freunde unterhalten: Sandra und Benno.",
        "blocks": [
          {
            "audio": {
              "scene": "Im Café",
              "lines": [
                { "s": "Benno", "v": "m2", "t": "Sandra, da bist du ja! Entschuldige, ich habe schon bestellt. Warum trägst du denn eine blaue Jacke mit Krawatte?" },
                { "s": "Sandra", "v": "f1", "t": "Das ist meine Uniform! Ich komme direkt von der Arbeit. Ich fahre seit drei Wochen Bus." },
                { "s": "Benno", "v": "m2", "t": "Du machst Witze! Du warst doch bei der Bank!" },
                { "s": "Sandra", "v": "f1", "t": "Ja, zwölf Jahre lang. Aber unsere Filiale wurde im Frühjahr geschlossen. Man hat mir eine Stelle in Frankfurt angeboten, aber ich wollte nicht umziehen. Die Kinder gehen hier zur Schule." },
                { "s": "Benno", "v": "m2", "t": "Und wie bist du gerade auf das Busfahren gekommen?" },
                { "s": "Sandra", "v": "f1", "t": "Das war Zufall. Ich stand an der Haltestelle, und auf dem Bus war eine große Anzeige: Wir suchen Sie! Ich habe noch im Bus dort angerufen." },
                { "s": "Benno", "v": "m2", "t": "Aber braucht man dafür nicht einen besonderen Führerschein? Der ist doch bestimmt teuer." },
                { "s": "Sandra", "v": "f1", "t": "Ja, der kostet mehrere tausend Euro. Aber den hat der Betrieb bezahlt. Dafür muss ich mindestens drei Jahre bleiben." },
                { "s": "Benno", "v": "m2", "t": "Und war die Prüfung schwer?" },
                { "s": "Sandra", "v": "f1", "t": "Die Theorie habe ich sofort geschafft. Bei der praktischen Prüfung bin ich beim ersten Mal durchgefallen, weil ich so nervös war. Beim zweiten Mal hat es dann geklappt." },
                { "s": "Benno", "v": "m2", "t": "Respekt! Hattest du am ersten Tag allein im Bus keine Angst?" },
                { "s": "Sandra", "v": "f1", "t": "Doch, ein bisschen. Aber ich bin die Strecke vorher zehnmal mit einem Kollegen gefahren." },
                { "s": "Benno", "v": "m2", "t": "Und wie sind die Fahrgäste?" },
                { "s": "Sandra", "v": "f1", "t": "Die meisten sind sehr freundlich. Eine alte Dame bringt mir jeden Montag ein Stück Kuchen. Manchmal schimpft auch jemand, weil ich zu spät komme. Aber weißt du, in der Bank waren die Leute viel unfreundlicher." },
                { "s": "Benno", "v": "m2", "t": "Und die Arbeitszeiten? Die sind doch furchtbar, oder?" },
                { "s": "Sandra", "v": "f1", "t": "Das dachte ich auch. Aber ich habe meistens Frühdienst und bin um halb drei zu Hause. So sehe ich die Kinder mehr als früher. Nur jedes dritte Wochenende muss ich arbeiten, das ist nicht so schön." },
                { "s": "Benno", "v": "m2", "t": "Du klingst richtig zufrieden. Ich bin fast ein bisschen neidisch." },
                { "s": "Sandra", "v": "f1", "t": "Wieso? Du liebst doch deine Arbeit im Reisebüro!" },
                { "s": "Benno", "v": "m2", "t": "Die Arbeit schon. Aber seit wir eine neue Chefin haben, macht es keinen Spaß mehr. Sie kontrolliert alles, sogar wie lange wir Pause machen." },
                { "s": "Sandra", "v": "f1", "t": "Hast du mal mit ihr darüber gesprochen?" },
                { "s": "Benno", "v": "m2", "t": "Noch nicht. Am Donnerstag haben wir einen Termin, da will ich es ihr sagen. Wenn sich danach nichts ändert, suche ich mir auch etwas Neues." },
                { "s": "Sandra", "v": "f1", "t": "Wir suchen immer noch Fahrer!" },
                { "s": "Benno", "v": "m2", "t": "Lieber nicht. Du weißt doch, dass mir im Bus immer schlecht wird! Komm, was möchtest du trinken? Ich lade dich ein, zur neuen Stelle." },
                { "s": "Sandra", "v": "f1", "t": "Oh, danke! Dann nehme ich einen großen Milchkaffee." }
              ]
            },
            "items": [
              { "type": "rf", "q": "Sandra wollte für die Bank nicht in eine andere Stadt ziehen.", "answer": true, "why": "She was offered Frankfurt, „aber ich wollte nicht umziehen“." },
              { "type": "rf", "q": "Sandra musste den Führerschein selbst bezahlen.", "answer": false, "why": "„den hat der Betrieb bezahlt“." },
              { "type": "rf", "q": "Sandra hat beide Prüfungen beim ersten Mal bestanden.", "answer": false, "why": "In the practical test „bin ich beim ersten Mal durchgefallen“." },
              { "type": "rf", "q": "Sandra findet ihre Fahrgäste netter als die Kunden in der Bank.", "answer": true, "why": "„in der Bank waren die Leute viel unfreundlicher“." },
              { "type": "rf", "q": "Sandra hat jetzt weniger Zeit für ihre Kinder als früher.", "answer": false, "why": "With early shifts „sehe ich die Kinder mehr als früher“." },
              { "type": "rf", "q": "Benno ist mit seiner Chefin unzufrieden.", "answer": true, "why": "Since the new boss came „macht es keinen Spaß mehr. Sie kontrolliert alles“." },
              { "type": "rf", "q": "Benno möchte auch Busfahrer werden.", "answer": false, "why": "He answers „Lieber nicht“ because he feels sick on buses." }
            ]
          }
        ]
      },
      {
        "context": "Der Moderator der Radiosendung „Familie heute“ diskutiert mit der Erziehungsberaterin Helga Seidel und dem Vater Pavel Novak über das Thema „Taschengeld für Kinder“.",
        "options": [
          { "key": "a", "title": "Moderator" },
          { "key": "b", "title": "Helga Seidel" },
          { "key": "c", "title": "Pavel Novak" }
        ],
        "blocks": [
          {
            "audio": {
              "scene": "Radiosendung „Familie heute“",
              "lines": [
                { "s": "Moderator", "v": "m1", "t": "Guten Morgen und willkommen bei Familie heute. Unser Thema ist das Taschengeld: Wie viel ist richtig, ab wann und wofür? Bei mir sind Helga Seidel, sie berät seit zwanzig Jahren Eltern, und Pavel Novak, Vater von drei Kindern. Ich selbst habe als Kind übrigens nie Taschengeld bekommen. Wenn ich etwas wollte, musste ich meine Mutter jedes Mal fragen. Frau Seidel, war das ein Fehler?" },
                { "s": "Helga Seidel", "v": "f1", "t": "Früher war das ganz normal. Aber Kinder lernen den Umgang mit Geld nur, wenn sie eigenes haben. Ich empfehle, mit der Einschulung zu beginnen, also mit etwa sechs Jahren. Dann können die Kinder schon ein bisschen rechnen." },
                { "s": "Pavel Novak", "v": "m2", "t": "Bei uns hat es etwas später angefangen, mit acht. Unsere Jüngste ist jetzt sieben und beschwert sich natürlich. Aber ich finde, sie hat noch alles, was sie braucht." },
                { "s": "Moderator", "v": "m1", "t": "Und wofür geben Ihre Kinder das Geld aus, Herr Novak?" },
                { "s": "Pavel Novak", "v": "m2", "t": "Mein ältester Sohn spart alles. Der Mittlere bekommt am Montag sein Geld, und am Dienstag ist nichts mehr da. Dann kommt er zu mir und bittet um mehr. Früher habe ich ihm oft etwas gegeben, weil er mir leidgetan hat. Heute bleibe ich hart." },
                { "s": "Helga Seidel", "v": "f1", "t": "Das ist genau richtig. Eltern sollten auch nicht schimpfen, wenn das Kind etwas Dummes kauft. Ein Spielzeug, das nach einer Stunde kaputt ist, ist die beste Lektion. Das Kind soll seine Fehler selbst machen dürfen." },
                { "s": "Moderator", "v": "m1", "t": "Aber gibt es keine Grenzen? Was ist, wenn meine Tochter nur Süßigkeiten kauft?" },
                { "s": "Helga Seidel", "v": "f1", "t": "Natürlich gelten die Regeln der Familie weiter. Wenn es zu Hause keine Süßigkeiten vor dem Essen gibt, dann auch nicht vom eigenen Geld." },
                { "s": "Moderator", "v": "m1", "t": "Viele Eltern bezahlen ihre Kinder ja für Hilfe im Haushalt. Wie ist das bei Ihnen, Herr Novak?" },
                { "s": "Pavel Novak", "v": "m2", "t": "Den Tisch decken oder das Zimmer aufräumen, das gehört einfach dazu, dafür gibt es keinen Cent. Aber wenn einer das Auto wäscht oder den Rasen mäht, bekommt er ein paar Euro extra. So merken sie, dass man für Geld etwas tun muss." },
                { "s": "Helga Seidel", "v": "f1", "t": "Da bin ich vorsichtig. Ich kenne Familien, in denen die Kinder irgendwann bei jeder Kleinigkeit fragen: Was bekomme ich dafür? Hilfe in der Familie sollte nie etwas mit Geld zu tun haben. Und auch für gute Noten würde ich nichts bezahlen." },
                { "s": "Moderator", "v": "m1", "t": "Das mit den Noten kenne ich von den Großeltern meiner Tochter. Die geben ihr für jede Eins fünf Euro. Ich habe schon versucht, ihnen das zu verbieten, aber ohne Erfolg." },
                { "s": "Pavel Novak", "v": "m2", "t": "Großeltern dürfen das! Schwieriger finde ich den Vergleich mit anderen Kindern. In der Klasse meines Sohnes bekommen einige dreimal so viel wie er. Da habe ich ihm unsere Kosten für Miete, Strom und Essen gezeigt. Danach hat er verstanden, warum wir nicht mehr geben können." },
                { "s": "Helga Seidel", "v": "f1", "t": "Das finde ich sehr gut. Mit Kindern sollte man offen über Geld sprechen." },
                { "s": "Moderator", "v": "m1", "t": "Und wie sollte man das Geld geben, bar oder aufs Konto?" },
                { "s": "Helga Seidel", "v": "f1", "t": "Bei kleinen Kindern immer bar. Sie müssen sehen und fühlen, dass das Geld weniger wird. Ein Konto ist erst für Jugendliche sinnvoll, ab etwa vierzehn." },
                { "s": "Moderator", "v": "m1", "t": "Meine Tochter ist zwölf, dann warte ich also noch zwei Jahre. Ich danke Ihnen beiden für das Gespräch! Eine Liste mit Beträgen für jedes Alter finden Sie auf unserer Internetseite." }
              ]
            },
            "items": [
              { "type": "match", "q": "In meiner Kindheit hatte ich kein eigenes Geld.", "answer": "a", "why": "The presenter „habe als Kind übrigens nie Taschengeld bekommen“." },
              { "type": "match", "q": "Kinder sollten Taschengeld bekommen, sobald sie in die Schule gehen.", "answer": "b", "why": "Seidel recommends „mit der Einschulung zu beginnen“; Novak started at eight." },
              { "type": "match", "q": "Wenn das Taschengeld zu früh ausgegeben ist, gebe ich nichts mehr dazu.", "answer": "c", "why": "Novak used to give more, but „Heute bleibe ich hart“." },
              { "type": "match", "q": "Es ist gut, wenn Kinder auch einmal etwas Falsches kaufen.", "answer": "b", "why": "Seidel: a toy that breaks at once „ist die beste Lektion“." },
              { "type": "match", "q": "Für größere Arbeiten zu Hause können sich die Kinder etwas dazuverdienen.", "answer": "c", "why": "Novak pays extra for washing the car or mowing; Seidel is against it." },
              { "type": "match", "q": "Mein Kind bekommt von Verwandten Geld für gute Noten, obwohl ich das nicht möchte.", "answer": "a", "why": "The presenter tried to stop the grandparents, „aber ohne Erfolg“." },
              { "type": "match", "q": "Ich habe meinem Kind erklärt, wie viel das Leben unserer Familie kostet.", "answer": "c", "why": "Novak showed his son „unsere Kosten für Miete, Strom und Essen“." },
              { "type": "match", "q": "Jüngere Kinder sollten Münzen und Scheine in der Hand haben.", "answer": "b", "why": "Seidel: „Bei kleinen Kindern immer bar“, so they see the money getting less." }
            ]
          }
        ]
      }
    ]
  },
  "schreiben": {
    "tasks": [
      {
        "prompt": "Sie haben letzte Woche eine neue Arbeitsstelle angefangen. Ihre Freundin Johanna hat Ihnen bei der Bewerbung geholfen und ist neugierig. Schreiben Sie ihr eine E-Mail.",
        "points": ["Beschreiben Sie: Wie war Ihr erster Arbeitstag?", "Begründen Sie: Was ist an der neuen Stelle besser als an der alten und warum?", "Schlagen Sie ein Treffen vor, um sich für die Hilfe zu bedanken."],
        "model": "Liebe Johanna,\n\nseit Montag arbeite ich in der neuen Firma! Am ersten Tag war ich sehr aufgeregt. Meine Chefin hat mir alle Kollegen vorgestellt, aber ich habe die meisten Namen sofort wieder vergessen. Mittags haben wir zusammen in der Kantine gegessen.\n\nDie neue Stelle gefällt mir besser als die alte, weil ich nicht mehr am Wochenende arbeiten muss. Außerdem brauche ich nur zehn Minuten mit dem Rad.\n\nOhne deine Hilfe bei der Bewerbung hätte ich das nicht geschafft. Darf ich dich am Freitagabend zum Essen einladen? Ich koche etwas Leckeres!\n\nLiebe Grüße\nRania"
      },
      {
        "prompt": "Im Fernsehen lief eine Diskussion zum Thema „Auto oder Fahrrad?“. Auf der Internetseite der Sendung hat jemand diesen Kommentar geschrieben. Schreiben Sie nun Ihre Meinung.",
        "quote": "Dieter, 22.05 Uhr: Alle sagen, man soll mit dem Fahrrad fahren. Aber ohne Auto geht es im Alltag einfach nicht. Radfahren ist etwas für den Urlaub und bei schönem Wetter!",
        "model": "Dieters Meinung kann ich nur zum Teil verstehen. Wer auf dem Land wohnt oder schwere Sachen transportieren muss, braucht wahrscheinlich wirklich ein Auto.\n\nIn der Stadt ist das aber anders. Ich fahre das ganze Jahr mit dem Rad zur Arbeit, auch wenn es regnet. Mit einer guten Jacke ist das kein Problem. Ich stehe nie im Stau, muss keinen Parkplatz suchen und bleibe außerdem gesund. Und ich spare viel Geld.\n\nIch bin deshalb der Meinung, dass man kurze Strecken mit dem Fahrrad fahren sollte. Dafür müsste es allerdings mehr sichere Radwege geben."
      },
      {
        "prompt": "Sie haben am Dienstag um 10 Uhr ein Vorstellungsgespräch bei Frau Hartwig. An diesem Vormittag haben Sie aber eine wichtige Prüfung. Schreiben Sie an Frau Hartwig. Entschuldigen Sie sich, erklären Sie höflich Ihre Situation und bitten Sie um einen neuen Termin.",
        "model": "Sehr geehrte Frau Hartwig,\n\nvielen Dank für die Einladung zum Vorstellungsgespräch. Leider habe ich am Dienstagvormittag eine wichtige Prüfung und kann deshalb nicht kommen. Bitte entschuldigen Sie das. Wäre auch ein Termin am Dienstagnachmittag oder am Mittwoch möglich? Ich habe weiterhin großes Interesse an der Stelle.\n\nMit freundlichen Grüßen\nIvan Petrović"
      }
    ]
  },
  "sprechen": {
    "tasks": [
      {
        "prompt": "Ein Kollege hatte einen Unfall beim Sport und liegt für zwei Wochen im Krankenhaus. Sie möchten ihn gemeinsam besuchen. Besprechen Sie mit Ihrer Partnerin oder Ihrem Partner alle Stichpunkte. Bringen Sie eigene Ideen ein, gehen Sie auf die Ideen der anderen Person ein und einigen Sie sich.",
        "points": ["Wann besuchen? (Tag, Uhrzeit)", "Wie hinkommen?", "Was mitbringen?", "Wie können Sie ihm nach dem Krankenhaus helfen?"],
        "phrases": ["Wir könnten doch …", "Passt dir …?", "Da kann ich leider nicht, weil …", "Ich habe noch eine andere Idee: …", "Damit bin ich einverstanden.", "Wer übernimmt …?"],
        "model": "A: Hast du gehört, dass Stefan im Krankenhaus liegt? Wir könnten ihn doch besuchen.\nB: Ja, das sollten wir unbedingt machen. Passt dir der Mittwoch nach der Arbeit?\nA: Da kann ich leider nicht, weil ich zum Zahnarzt muss. Wie wäre es am Samstag um drei?\nB: Samstag ist gut, da haben wir auch mehr Zeit. Fahren wir mit dem Auto?\nA: Am Krankenhaus gibt es kaum Parkplätze. Ich würde lieber den Bus nehmen.\nB: Einverstanden. Und was bringen wir mit? Vielleicht Blumen?\nA: Ich habe noch eine andere Idee: Ihm ist bestimmt langweilig. Wir könnten ihm ein Buch und Obst mitbringen.\nB: Sehr gut! Ich kaufe das Buch, er liest gern Krimis. Übernimmst du das Obst?\nA: Ja, das mache ich. Und wenn er wieder zu Hause ist, kann er sicher noch nicht gut laufen.\nB: Stimmt. Dann könnten wir abwechselnd für ihn einkaufen.\nA: Gute Idee! Das schlagen wir ihm am Samstag vor."
      },
      {
        "prompt": "Wählen Sie ein Thema und präsentieren Sie es. Sprechen Sie zu allen fünf Folien.",
        "themes": [
          { "title": "Soll man im Leben den Beruf wechseln?", "points": ["Einstieg: Nennen Sie das Thema und sagen Sie kurz, worüber Sie nacheinander sprechen.", "Eigene Erfahrung: Was haben Sie selbst dazu erlebt?", "Ihr Herkunftsland: Wie ist es dort? Nennen Sie Beispiele.", "Bewertung: Was spricht dafür, was dagegen? Wie denken Sie darüber und warum?", "Schluss: Fassen Sie das Wichtigste zusammen und danken Sie dem Publikum."] },
          { "title": "Sollen Schüler neben der Schule arbeiten?", "points": ["Einstieg: Nennen Sie das Thema und sagen Sie kurz, worüber Sie nacheinander sprechen.", "Eigene Erfahrung: Was haben Sie selbst dazu erlebt?", "Ihr Herkunftsland: Wie ist es dort? Nennen Sie Beispiele.", "Bewertung: Was spricht dafür, was dagegen? Wie denken Sie darüber und warum?", "Schluss: Fassen Sie das Wichtigste zusammen und danken Sie dem Publikum."] }
        ],
        "phrases": ["Das Thema meiner Präsentation lautet …", "Ich beginne mit …", "Als ich … war, habe ich …", "In meinem Land arbeiten viele Menschen …", "Einerseits …, andererseits …", "Damit komme ich zum Ende."],
        "model": "Guten Tag! Das Thema meiner Präsentation lautet: Soll man im Leben den Beruf wechseln? Ich beginne mit meiner eigenen Geschichte, dann spreche ich über mein Heimatland und über Vor- und Nachteile. Am Ende können Sie Fragen stellen.\n\nIch habe zuerst als Verkäufer gearbeitet. Als ich nach Deutschland gekommen bin, habe ich gemerkt, dass ich lieber mit Computern arbeiten möchte. Jetzt mache ich eine Umschulung.\n\nIn meinem Land bleiben viele Menschen ihr ganzes Leben in einem Beruf. Mein Großvater war vierzig Jahre lang Schneider und sehr stolz darauf. Die jungen Leute wechseln heute aber häufiger.\n\nEinerseits lernt man durch einen Wechsel viel Neues und wird vielleicht zufriedener. Andererseits verdient man am Anfang oft weniger und muss wieder zur Schule gehen. Ich finde, dass man es versuchen sollte, wenn man in seinem Beruf unglücklich ist.\n\nDamit komme ich zum Ende. Vielen Dank für Ihre Aufmerksamkeit!"
      },
      {
        "prompt": "Wenn Sie fertig sind: Gehen Sie auf die Rückmeldung und die Fragen. Geben Sie danach auch Ihrer Partnerin oder Ihrem Partner eine Rückmeldung zu ihrer oder seiner Präsentation und stellen Sie eine Frage.",
        "points": ["Rückmeldung: „Das war sehr interessant, vor allem die Geschichte von deinem Großvater.“", "Frage: „Was hat deine Familie zu deinem neuen Beruf gesagt?“", "Frage: „Wie viele Stunden pro Woche sollte ein Schüler höchstens arbeiten?“", "Geben Sie eine Rückmeldung zur Präsentation Ihrer Partnerin oder Ihres Partners.", "Stellen Sie selbst eine Frage zu diesem Thema."],
        "phrases": ["Schön, dass es dir gefallen hat.", "Gute Frage! Also, …", "Das kommt darauf an, …", "Mir hat gefallen, wie du …", "Eine Sache habe ich nicht ganz verstanden: …"],
        "model": "A: Das war sehr interessant, vor allem die Geschichte von deinem Großvater. Was hat deine Familie zu deinem neuen Beruf gesagt?\nB: Schön, dass es dir gefallen hat. Gute Frage! Also, meine Mutter hatte zuerst Angst, dass ich keine Stelle finde. Jetzt ist sie stolz auf mich.\nA: Das freut mich für dich.\nB: Mir hat gefallen, wie du von deinem ersten Job als Kellnerin erzählt hast. Eine Frage habe ich noch: Wie viele Stunden pro Woche sollte ein Schüler höchstens arbeiten?\nA: Das kommt darauf an, wie gut er in der Schule ist. Ich finde, mehr als acht Stunden sind zu viel, weil man auch Zeit zum Lernen und für Freunde braucht."
      }
    ]
  }
});
