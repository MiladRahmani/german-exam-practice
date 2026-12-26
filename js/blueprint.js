/* Exam blueprints: task types, item counts, timing and marking, taken from the published
   regulations and model papers (see README). Used by the site and by tools/validate.mjs. */
const S = (...p) => p; // points for the bands A B C D E
const BLUEPRINT = {
  A1: {
    name: 'Goethe-style A1 (Start Deutsch 1)', family: 'Goethe', total: 100, sectionMax: 25,
    pass: 'overall', passText: '60 of 100 points overall',
    sections: {
      hoeren: { minutes: 20, factor: 1.6667, parts: [
        { kind: 'mc', n: 6, opts: 3, blocks: 6, plays: 2, instr: 'Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.' },
        { kind: 'rf', n: 4, blocks: 4, plays: 1, instr: 'Kreuzen Sie an: Richtig oder Falsch. Sie hören jeden Text einmal.' },
        { kind: 'mc', n: 5, opts: 3, blocks: 5, plays: 2, instr: 'Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.' }] },
      lesen: { minutes: 25, factor: 1.6667, parts: [
        { kind: 'rf', n: 5, blocks: 2, words: 90, instr: 'Lesen Sie die beiden Texte und die Aufgaben. Kreuzen Sie an: Richtig oder Falsch.' },
        { kind: 'mc', n: 5, opts: 2, blocks: 5, words: 100, instr: 'Lesen Sie die Texte und die Aufgaben. Wo finden Sie Informationen? Kreuzen Sie an: a oder b.' },
        { kind: 'rf', n: 5, blocks: 5, words: 60, instr: 'Lesen Sie die Texte und die Aufgaben. Kreuzen Sie an: Richtig oder Falsch.' }] },
      schreiben: { minutes: 20, factor: 1.6667, tasks: [
        { type: 'form', max: 5, instr: 'Schreiben Sie die fünf fehlenden Informationen in das Formular.' },
        { type: 'text', words: [30, 30], points: 3, instr: 'Schreiben Sie zu jedem Punkt ein bis zwei Sätze (circa 30 Wörter).',
          rubric: [['Punkt 1', S(3, 1.5, 0)], ['Punkt 2', S(3, 1.5, 0)], ['Punkt 3', S(3, 1.5, 0)], ['Kommunikative Gestaltung (Anrede, Gruß)', S(1, 0.5, 0)]] }] },
      sprechen: { minutes: 15, prep: 0, factor: 1.6667, tasks: [
        { type: 'speak', solo: true, seconds: 60, instr: 'Teil 1: Sich vorstellen.', rubric: [['Sich vorstellen', S(3, 1.5, 0)]] },
        { type: 'speak', seconds: 120, instr: 'Teil 2: Um Informationen bitten und Informationen geben. Fragen Sie und antworten Sie zu jeder Karte.', rubric: [['Fragen stellen', S(3, 1.5, 0)], ['Antworten geben', S(3, 1.5, 0)]] },
        { type: 'speak', seconds: 120, instr: 'Teil 3: Bitten formulieren und darauf reagieren.', rubric: [['Bitten formulieren', S(3, 1.5, 0)], ['Reagieren', S(3, 1.5, 0)]] }] },
    },
  },
  A2: {
    name: 'Goethe-style A2', family: 'Goethe', total: 100, sectionMax: 25,
    pass: 'a2', passText: '60 of 100 points, with at least 45 written and 15 oral',
    sections: {
      lesen: { minutes: 30, factor: 1.25, parts: [
        { kind: 'mc', n: 5, opts: 3, blocks: 1, words: 180, instr: 'Sie lesen in einer Zeitung diesen Text. Wählen Sie die richtige Lösung a, b oder c.' },
        { kind: 'mc', n: 5, opts: 3, blocks: 1, words: 90, instr: 'Lesen Sie die Aufgaben und die Informationstafel. Wählen Sie die richtige Lösung a, b oder c.' },
        { kind: 'mc', n: 5, opts: 3, blocks: 1, words: 180, instr: 'Sie lesen eine E-Mail. Wählen Sie die richtige Lösung a, b oder c.' },
        { kind: 'match', n: 5, options: 6, none: 'x', noneCount: [1, 1], example: true, words: 120, instr: 'Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine Lösung. Wählen Sie X. Die Anzeige aus dem Beispiel können Sie nicht mehr wählen.' }] },
      hoeren: { minutes: 30, factor: 1.25, parts: [
        { kind: 'mc', n: 5, opts: 3, blocks: 5, plays: 2, instr: 'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie die richtige Lösung a, b oder c.' },
        { kind: 'match', n: 5, options: 9, plays: 1, blocks: 1, instr: 'Sie hören ein Gespräch. Sie hören den Text einmal. Wählen Sie ein passendes Bild aus a bis i. Wählen Sie jeden Buchstaben nur einmal.' },
        { kind: 'mc', n: 5, opts: 3, blocks: 5, plays: 1, instr: 'Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie die richtige Lösung a, b oder c.' },
        { kind: 'rf', n: 5, labels: ['Ja', 'Nein'], blocks: 1, plays: 2, instr: 'Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie Ja oder Nein.' }] },
      schreiben: { minutes: 30, factor: 1.25, tasks: [
        { type: 'text', words: [20, 30], points: 3, instr: 'Schreiben Sie 20–30 Wörter. Schreiben Sie zu allen drei Punkten.', rubric: [['Aufgabenerfüllung', S(5, 3.5, 2, 0.5, 0)], ['Sprache', S(5, 3.5, 2, 0.5, 0)]] },
        { type: 'text', words: [30, 40], points: 3, instr: 'Schreiben Sie 30–40 Wörter. Schreiben Sie zu allen drei Punkten.', rubric: [['Aufgabenerfüllung', S(5, 3.5, 2, 0.5, 0)], ['Sprache', S(5, 3.5, 2, 0.5, 0)]] }] },
      sprechen: { minutes: 15, prep: 0, factor: 1, tasks: [
        { type: 'speak', seconds: 120, instr: 'Teil 1: Fragen zur Person stellen und beantworten.', rubric: [['Aufgabenerfüllung', S(2, 1.5, 1, 0.5, 0)], ['Sprache', S(2, 1.5, 1, 0.5, 0)]] },
        { type: 'speak', solo: true, seconds: 180, instr: 'Teil 2: Von sich erzählen.', rubric: [['Aufgabenerfüllung', S(4, 3, 2, 1, 0)], ['Sprache', S(4, 3, 2, 1, 0)]] },
        { type: 'speak', seconds: 300, instr: 'Teil 3: Gemeinsam etwas planen.', rubric: [['Aufgabenerfüllung', S(4, 3, 2, 1, 0)], ['Sprache', S(4, 3, 2, 1, 0)], ['Aussprache (Teil 1–3)', S(5, 3.5, 2, 0.5, 0)]] }] },
    },
  },
  B1: {
    name: 'Goethe-style B1', family: 'Goethe', total: 400, sectionMax: 100,
    pass: 'module', passText: '60 of 100 points in each module',
    sections: {
      lesen: { minutes: 65, factor: 3.3334, parts: [
        { kind: 'rf', n: 6, blocks: 1, words: 260, min: 10, instr: 'Lesen Sie den Text und die Aufgaben. Sind die Aussagen Richtig oder Falsch?' },
        { kind: 'mc', n: 6, opts: 3, blocks: 2, words: 360, min: 20, instr: 'Lesen Sie die Texte aus der Presse und die Aufgaben. Wählen Sie die richtige Lösung a, b oder c.' },
        { kind: 'match', n: 7, options: 10, none: '0', noneCount: [1, 1], words: 230, min: 10, instr: 'Welche Anzeige passt zu welcher Situation? Sie können jede Anzeige nur einmal verwenden. Für eine Situation gibt es keine passende Anzeige. Wählen Sie dann 0.' },
        { kind: 'rf', n: 7, labels: ['Ja', 'Nein'], blocks: 7, words: 300, min: 15, instr: 'Lesen Sie die Kommentare. Wählen Sie Ja oder Nein.' },
        { kind: 'mc', n: 4, opts: 3, blocks: 1, words: 200, min: 10, instr: 'Lesen Sie die Aufgaben und den Text dazu. Wählen Sie die richtige Lösung a, b oder c.' }] },
      hoeren: { minutes: 40, factor: 3.3334, parts: [
        { kind: 'mix', n: 10, opts: 3, blocks: 5, plays: 2, instr: 'Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Zu jedem Text lösen Sie zwei Aufgaben.' },
        { kind: 'mc', n: 5, opts: 3, blocks: 1, plays: 1, readSeconds: 60, instr: 'Sie hören nun einen Text. Sie hören den Text einmal. Wählen Sie a, b oder c.' },
        { kind: 'rf', n: 7, blocks: 1, plays: 1, readSeconds: 60, instr: 'Sie hören nun ein Gespräch. Sie hören das Gespräch einmal. Sind die Aussagen Richtig oder Falsch?' },
        { kind: 'match', n: 8, options: 3, reuse: true, blocks: 1, plays: 2, readSeconds: 60, instr: 'Sie hören nun eine Diskussion. Sie hören die Diskussion zweimal. Ordnen Sie die Aussagen zu: Wer sagt was?' }] },
      schreiben: { minutes: 60, factor: 1, tasks: [
        { type: 'text', words: [80, 80], points: 3, min: 20, instr: 'Schreiben Sie eine E-Mail (circa 80 Wörter). Schreiben Sie etwas zu allen drei Punkten.', rubric: [['Erfüllung', S(10, 7.5, 5, 2.5, 0)], ['Kohärenz', S(10, 7.5, 5, 2.5, 0)], ['Wortschatz', S(10, 7.5, 5, 2.5, 0)], ['Strukturen', S(10, 7.5, 5, 2.5, 0)]] },
        { type: 'text', words: [80, 80], points: 0, quote: true, min: 25, instr: 'Schreiben Sie nun Ihre Meinung zum Thema (circa 80 Wörter).', rubric: [['Erfüllung', S(10, 7.5, 5, 2.5, 0)], ['Kohärenz', S(10, 7.5, 5, 2.5, 0)], ['Wortschatz', S(10, 7.5, 5, 2.5, 0)], ['Strukturen', S(10, 7.5, 5, 2.5, 0)]] },
        { type: 'text', words: [40, 40], points: 0, min: 15, instr: 'Schreiben Sie eine E-Mail (circa 40 Wörter). Vergessen Sie nicht die Anrede und den Gruß am Schluss.', rubric: [['Erfüllung', S(4, 3, 2, 1, 0)], ['Kohärenz', S(4, 3, 2, 1, 0)], ['Wortschatz', S(6, 4.5, 3, 1.5, 0)], ['Strukturen', S(6, 4.5, 3, 1.5, 0)]] }] },
      sprechen: { minutes: 15, prep: 15, factor: 1, tasks: [
        { type: 'speak', seconds: 180, instr: 'Teil 1: Gemeinsam etwas planen (circa drei Minuten).', rubric: [['Erfüllung', S(8, 6, 4, 2, 0)], ['Interaktion', S(4, 3, 2, 1, 0)], ['Wortschatz, Register', S(8, 6, 4, 2, 0)], ['Strukturen', S(8, 6, 4, 2, 0)]] },
        { type: 'speak', solo: true, themes: 2, themePoints: 5, seconds: 180, instr: 'Teil 2: Ein Thema präsentieren (circa drei Minuten). Wählen Sie Thema 1 oder Thema 2.', rubric: [['Erfüllung', S(12, 9, 6, 3, 0)], ['Kohärenz', S(4, 3, 2, 1, 0)], ['Wortschatz, Register', S(12, 9, 6, 3, 0)], ['Strukturen', S(12, 9, 6, 3, 0)]] },
        { type: 'speak', seconds: 120, instr: 'Teil 3: Über ein Thema sprechen. Reagieren Sie auf Rückmeldungen und Fragen.', rubric: [['Erfüllung', S(16, 12, 8, 4, 0)], ['Aussprache (Teil 1–3)', S(16, 12, 8, 4, 0)]] }] },
    },
  },
  B2: {
    name: 'Goethe-style B2', family: 'Goethe', total: 400, sectionMax: 100,
    pass: 'module', passText: '60 of 100 points in each module',
    sections: {
      lesen: { minutes: 65, factor: 3.3334, parts: [
        { kind: 'match', n: 9, options: 4, reuse: true, words: 420, min: 18, instr: 'Auf welche der vier Personen treffen die einzelnen Aussagen zu? Die Personen können mehrmals gewählt werden.' },
        { kind: 'match', n: 6, options: 8, gaps: true, words: 280, min: 12, instr: 'Welche Sätze passen in die Lücken? Zwei Sätze passen nicht.' },
        { kind: 'mc', n: 6, opts: 3, blocks: 1, words: 380, min: 12, instr: 'Lesen Sie den Artikel. Wählen Sie bei jeder Aufgabe die richtige Lösung.' },
        { kind: 'match', n: 6, options: 8, example: true, words: 330, min: 12, instr: 'Welche Äußerung passt zu welcher Überschrift? Eine Äußerung passt nicht. Die Äußerung aus dem Beispiel kann nicht noch einmal verwendet werden.' },
        { kind: 'match', n: 3, options: 8, example: true, words: 150, min: 6, instr: 'Welche Überschriften aus dem Inhaltsverzeichnis passen zu den Paragrafen? Vier Überschriften werden nicht gebraucht.' }] },
      hoeren: { minutes: 40, factor: 3.3334, parts: [
        { kind: 'mix', n: 10, opts: 3, blocks: 5, plays: 1, instr: 'Sie hören fünf Gespräche und Äußerungen. Sie hören jeden Text einmal. Zu jedem Text lösen Sie zwei Aufgaben.' },
        { kind: 'mc', n: 6, opts: 3, blocks: 1, plays: 2, readSeconds: 90, instr: 'Sie hören im Radio ein Interview mit einer Persönlichkeit aus der Wissenschaft. Sie hören den Text zweimal. Wählen Sie die richtige Lösung.' },
        { kind: 'match', n: 6, options: 3, reuse: true, blocks: 1, plays: 1, readSeconds: 60, instr: 'Sie hören im Radio ein Gespräch mit mehreren Personen. Sie hören den Text einmal. Wer sagt das?' },
        { kind: 'mc', n: 8, opts: 3, blocks: 1, plays: 2, readSeconds: 90, instr: 'Sie hören einen kurzen Vortrag. Sie hören den Text zweimal. Wählen Sie die richtige Lösung.' }] },
      schreiben: { minutes: 75, factor: 1, tasks: [
        { type: 'text', words: [150, 150], points: 4, min: 50, instr: 'Schreiben Sie einen Forumsbeitrag (circa 150 Wörter). Denken Sie an eine Einleitung und einen Schluss.', rubric: [['Erfüllung', S(14, 10.5, 7, 3.5, 0)], ['Kohärenz', S(14, 10.5, 7, 3.5, 0)], ['Wortschatz', S(16, 12, 8, 4, 0)], ['Strukturen', S(16, 12, 8, 4, 0)]] },
        { type: 'text', words: [100, 100], points: 4, min: 25, instr: 'Schreiben Sie eine Nachricht (circa 100 Wörter). Überlegen Sie sich eine passende Reihenfolge für die Inhaltspunkte. Vergessen Sie nicht Anrede und Gruß.', rubric: [['Erfüllung', S(10, 7.5, 5, 2.5, 0)], ['Kohärenz', S(10, 7.5, 5, 2.5, 0)], ['Wortschatz', S(10, 7.5, 5, 2.5, 0)], ['Strukturen', S(10, 7.5, 5, 2.5, 0)]] }] },
      sprechen: { minutes: 15, prep: 15, factor: 1, tasks: [
        { type: 'speak', solo: true, themes: 2, themePoints: 3, seconds: 240, instr: 'Teil 1: Vortrag halten (circa 4 Minuten). Wählen Sie Thema 1 oder Thema 2. Strukturieren Sie Ihren Vortrag mit Einleitung, Hauptteil und Schluss.', rubric: [['Erfüllung', S(8, 6, 4, 2, 0)], ['Kohärenz', S(8, 6, 4, 2, 0)], ['Wortschatz', S(8, 6, 4, 2, 0)], ['Strukturen', S(8, 6, 4, 2, 0)], ['Fragen/Antworten', S(12, 9, 6, 3, 0)]] },
        { type: 'speak', seconds: 300, instr: 'Teil 2: Diskussion führen (circa 5 Minuten). Tauschen Sie Standpunkt und Argumente aus und fassen Sie am Ende zusammen: Sind Sie dafür oder dagegen?', rubric: [['Erfüllung', S(10, 7.5, 5, 2.5, 0)], ['Interaktion', S(10, 7.5, 5, 2.5, 0)], ['Wortschatz', S(10, 7.5, 5, 2.5, 0)], ['Strukturen', S(10, 7.5, 5, 2.5, 0)], ['Aussprache (Teil 1–2)', S(16, 12, 8, 4, 0)]] }] },
    },
  },
  B1T: {
    name: 'telc-style B1', family: 'telc', total: 300,
    pass: 'telc', passText: '60% written (135 of 225) and 60% oral (45 of 75)',
    sections: {
      lesen: { minutes: 90, factor: 1, max: 105, label: 'Leseverstehen und Sprachbausteine', parts: [
        { kind: 'match', n: 5, options: 10, pts: 5, words: 300, instr: 'Leseverstehen, Teil 1: Lesen Sie die Überschriften a–j und die Texte. Finden Sie für jeden Text die passende Überschrift. Sie können jede Überschrift nur einmal benutzen.' },
        { kind: 'mc', n: 5, opts: 3, pts: 5, blocks: 1, words: 300, instr: 'Leseverstehen, Teil 2: Lesen Sie den Text und die Aufgaben. Welche Lösung (a, b oder c) ist jeweils richtig?' },
        { kind: 'match', n: 10, options: 12, none: 'x', noneCount: [1, 3], pts: 2.5, words: 280, instr: 'Leseverstehen, Teil 3: Finden Sie für jede Situation die passende Anzeige. Sie können jede Anzeige nur einmal benutzen. Wenn Sie zu einer Situation keine Anzeige finden, wählen Sie X.' },
        { kind: 'mc', n: 10, opts: 3, pts: 1.5, gaps: true, blocks: 1, words: 110, instr: 'Sprachbausteine, Teil 1: Lesen Sie den Text und schließen Sie die Lücken. Welche Lösung (a, b oder c) ist jeweils richtig?' },
        { kind: 'match', n: 10, options: 15, pts: 1.5, gaps: true, words: 110, instr: 'Sprachbausteine, Teil 2: Lesen Sie den Text und schließen Sie die Lücken. Benutzen Sie die Wörter a–o. Jedes Wort passt nur einmal.' }] },
      hoeren: { minutes: 30, factor: 1, max: 75, parts: [
        { kind: 'rf', n: 5, pts: 5, blocks: 5, plays: 1, readSeconds: 30, instr: 'Teil 1: Sie hören fünf kurze Texte. Sie hören diese Texte nur einmal. Entscheiden Sie: Richtig oder Falsch?' },
        { kind: 'rf', n: 10, pts: 2.5, blocks: 1, plays: 2, readSeconds: 60, instr: 'Teil 2: Sie hören ein Gespräch. Sie hören das Gespräch zweimal. Entscheiden Sie: Richtig oder Falsch?' },
        { kind: 'rf', n: 5, pts: 5, blocks: 5, plays: 2, readSeconds: 30, instr: 'Teil 3: Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Entscheiden Sie: Richtig oder Falsch?' }] },
      schreiben: { minutes: 30, factor: 1, max: 45, tasks: [
        { type: 'text', words: [100, 120], points: 4, quote: true, instr: 'Antworten Sie auf die E-Mail. Schreiben Sie etwas zu allen vier Punkten. Überlegen Sie sich eine passende Reihenfolge, eine Einleitung und einen Schluss.', rubric: [['Inhalt', S(15, 9, 3, 0)], ['Kommunikative Gestaltung', S(15, 9, 3, 0)], ['Formale Richtigkeit', S(15, 9, 3, 0)]] }] },
      sprechen: { minutes: 15, prep: 20, factor: 1, max: 75, tasks: [
        { type: 'speak', seconds: 180, instr: 'Teil 1: Kontaktaufnahme (circa 3 Minuten).', rubric: [['Ausdrucksfähigkeit', S(4, 3, 1, 0)], ['Aufgabenbewältigung', S(4, 3, 1, 0)], ['Formale Richtigkeit', S(4, 3, 1, 0)], ['Aussprache und Intonation', S(3, 2, 1, 0)]] },
        { type: 'speak', seconds: 360, instr: 'Teil 2: Gespräch über ein Thema (circa 6 Minuten).', rubric: [['Ausdrucksfähigkeit', S(8, 6, 2, 0)], ['Aufgabenbewältigung', S(8, 6, 2, 0)], ['Formale Richtigkeit', S(8, 6, 2, 0)], ['Aussprache und Intonation', S(6, 4, 2, 0)]] },
        { type: 'speak', seconds: 360, instr: 'Teil 3: Gemeinsam eine Aufgabe lösen (circa 6 Minuten).', rubric: [['Ausdrucksfähigkeit', S(8, 6, 2, 0)], ['Aufgabenbewältigung', S(8, 6, 2, 0)], ['Formale Richtigkeit', S(8, 6, 2, 0)], ['Aussprache und Intonation', S(6, 4, 2, 0)]] }] },
    },
  },
  B2T: {
    name: 'telc-style B2', family: 'telc', total: 300,
    pass: 'telc', passText: '60% written (135 of 225) and 60% oral (45 of 75)',
    sections: {
      lesen: { minutes: 90, factor: 1, max: 105, label: 'Leseverstehen und Sprachbausteine', parts: [
        { kind: 'match', n: 5, options: 10, pts: 5, words: 650, instr: 'Leseverstehen, Teil 1: Lesen Sie die Überschriften a–j und die Texte. Welche Überschrift passt am besten zu welchem Text? Sie können jede Überschrift nur einmal benutzen.' },
        { kind: 'mc', n: 5, opts: 3, pts: 5, blocks: 1, words: 450, instr: 'Leseverstehen, Teil 2: Lesen Sie den Text und die Aufgaben. Welche Lösung (a, b oder c) ist jeweils richtig?' },
        { kind: 'match', n: 10, options: 12, none: 'x', noneCount: [1, 3], pts: 2.5, words: 450, instr: 'Leseverstehen, Teil 3: Finden Sie für jede Situation den passenden Info-Text. Sie können jeden Text nur einmal benutzen. Wenn Sie zu einer Situation keinen Text finden, wählen Sie X.' },
        { kind: 'mc', n: 10, opts: 3, pts: 1.5, gaps: true, blocks: 1, words: 150, instr: 'Sprachbausteine, Teil 1: Lesen Sie den Text und schließen Sie die Lücken. Welche Lösung (a, b oder c) ist jeweils richtig?' },
        { kind: 'match', n: 10, options: 15, pts: 1.5, gaps: true, words: 170, instr: 'Sprachbausteine, Teil 2: Lesen Sie den Text und schließen Sie die Lücken. Benutzen Sie die Wörter a–o. Jedes Wort passt nur einmal.' }] },
      hoeren: { minutes: 20, factor: 1, max: 75, parts: [
        { kind: 'rf', n: 5, pts: 5, blocks: 5, plays: 1, readSeconds: 30, instr: 'Teil 1: Sie hören die Nachrichten. Sie hören die Meldungen nur einmal. Entscheiden Sie: Richtig oder Falsch?' },
        { kind: 'rf', n: 10, pts: 2.5, blocks: 1, plays: 1, readSeconds: 60, instr: 'Teil 2: Sie hören ein Interview im Radio. Sie hören das Interview nur einmal. Entscheiden Sie: Richtig oder Falsch?' },
        { kind: 'rf', n: 5, pts: 5, blocks: 5, plays: 1, readSeconds: 30, instr: 'Teil 3: Sie hören fünf kurze Texte. Sie hören diese Texte nur einmal. Entscheiden Sie: Richtig oder Falsch?' }] },
      schreiben: { minutes: 30, factor: 1, max: 45, tasks: [
        { type: 'text', words: [150, 170], points: 4, need: 3, quote: true, instr: 'Schreiben Sie eine E-Mail mit mindestens 150 Wörtern. Behandeln Sie drei der vier Punkte, oder zwei davon und einen eigenen Aspekt. Denken Sie an Betreff, Anrede, Einleitung und Schluss.', rubric: [['Aufgabenbewältigung', S(15, 9, 3, 0)], ['Kommunikative Gestaltung', S(15, 9, 3, 0)], ['Formale Richtigkeit', S(15, 9, 3, 0)]] }] },
      sprechen: { minutes: 15, prep: 20, factor: 1, max: 75, tasks: [
        { type: 'speak', solo: true, themes: 2, themePoints: 4, seconds: 90, instr: 'Teil 1: Über Erfahrungen sprechen (circa 1,5 Minuten). Wählen Sie Thema 1 oder Thema 2. Beantworten Sie danach die Fragen Ihrer Partnerin oder Ihres Partners.', rubric: [['Ausdrucksfähigkeit', S(7, 5, 3, 0)], ['Aufgabenbewältigung', S(7, 5, 3, 0)], ['Formale Richtigkeit', S(7, 5, 3, 0)], ['Aussprache und Intonation', S(4, 2, 1, 0)]] },
        { type: 'speak', quote: true, seconds: 300, instr: 'Teil 2: Diskussion (circa 5 Minuten). Sprechen Sie über den Text, begründen Sie Ihre Meinung und suchen Sie nach Lösungen.', rubric: [['Ausdrucksfähigkeit', S(7, 5, 3, 0)], ['Aufgabenbewältigung', S(7, 5, 3, 0)], ['Formale Richtigkeit', S(7, 5, 3, 0)], ['Aussprache und Intonation', S(4, 2, 1, 0)]] },
        { type: 'speak', seconds: 300, instr: 'Teil 3: Gemeinsam etwas planen (circa 5 Minuten).', rubric: [['Ausdrucksfähigkeit', S(7, 5, 3, 0)], ['Aufgabenbewältigung', S(7, 5, 3, 0)], ['Formale Richtigkeit', S(7, 5, 3, 0)], ['Aussprache und Intonation', S(4, 2, 1, 0)]] }] },
    },
  },
};
