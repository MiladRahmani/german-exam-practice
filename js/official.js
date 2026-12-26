/* Free practice papers from the exam providers, by level. Linked, never copied: they are copyrighted. */
const G = 'https://www.goethe.de/'; const M = 'https://goethemp4s.akamaized.net/resources/files/'; const T = 'https://www.telc.net/en/language-examinations/certificate-exams/german/';
const OFFICIAL = {
  A1: [['Goethe A1 model paper', `${G}pro/relaunch/prf/materialien/A1_sd1/sd_1_modellsatz.pdf`, 'PDF', `${M}mp430/pruefungstraining_1_hoeren_a1_erwachsene.mp4`],
    ['Goethe A1 practice paper 1', `${G}pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf`, 'PDF', `${M}mp430/pruefungstraining_2_hoeren_a1_erwachsene.mp4`],
    ['Goethe A1 practice paper 2', `${G}pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz02.pdf`, 'PDF', `${M}mp430/pruefungstraining_3_hoeren_a1_erwachsene.mp4`],
    ['Goethe A1 online', 'https://bfu.goethe.de/a1_sd1/', 'Do the model paper in your browser'],
    ['Goethe A1 speaking exam on video', `${G}ins/de/de/prf/gzsd1/ueb.html`, 'Goethe’s sample speaking exam, 14 minutes'],
    ['telc A1 mock exam', `${T}start-german1-telc-german-a1/`, 'Free download with audio and answers'],
    ['ÖSD A1 model paper', 'https://osd.at/wp-content/uploads/2026/12/ZA1_Modellsatz-1.zip', 'Free download with audio (ZIP). Austrian exam, similar tasks.']],
  A2: [['Goethe A2 model paper', `${G}pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf`, 'PDF', `${M}mp434/pruefungstraining_1_hoeren_a2_erwachsene.mp4`],
    ['Goethe A2 practice paper', `${G}pro/relaunch/prf/materialien/A2/A2_Uebungssatz_Erwachsene.pdf`, 'PDF', `${M}mp38/pruefungstraining_2_hoeren_a2_erwachsene.mp3`],
    ['Goethe A2 online', 'https://bfu.goethe.de/a2_mod_2MX5/', 'Do the model paper in your browser'],
    ['telc A2 mock exam', `${T}start-german-2-telc-german-a2/`, 'Free download with audio and answers. The format differs from Goethe A2.'],
    ['ÖSD A2 model paper', 'https://osd.at/wp-content/uploads/2026/12/ZA2_Modellsatz.zip', 'Free download with audio (ZIP). Austrian exam, similar tasks.'],
    ['DTZ practice paper 1', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_UEbungssatz_1_Erwachsene.pdf', 'The integration course test for A2 and B1. PDF', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/Audio/gast_Deutsch-Test_fuer_Zuwanderer_UEbungssatz_1.mp3'],
    ['DTZ practice paper 2', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_UEbungssatz_2_Erwachsene.pdf', 'The integration course test for A2 and B1. PDF', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/Audio/gast_Deutsch-Test_fuer_Zuwanderer_UEbungssatz_2.mp3']],
  B1: [['Goethe/ÖSD B1 model paper', `${G}pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf`, 'PDF', `${M}mp430/b1_modellsatz_erwachsene.mp4`],
    ['Goethe/ÖSD B1 practice paper', `${G}pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf`, 'PDF', `${M}mp430/b1_uebungssatz_erwachsene.mp4`],
    ['Goethe B1 online', 'https://bfu.goethe.de/b1_mod/index.php', 'Do the model paper in your browser'],
    ['telc B1 mock exam', `${T}certificate-german-telc-german-b1/`, 'Free download with audio and answers'],
    ['ÖSD B1 model paper', 'https://osd.at/wp-content/uploads/2026/12/ZB1_Modellsatz.zip', 'Free download with audio (ZIP). The same exam as Goethe B1.'],
    ['DTZ practice paper 1', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_UEbungssatz_1_Erwachsene.pdf', 'The integration course test for A2 and B1. PDF', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/Audio/gast_Deutsch-Test_fuer_Zuwanderer_UEbungssatz_1.mp3'],
    ['DTZ practice paper 2', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_UEbungssatz_2_Erwachsene.pdf', 'The integration course test for A2 and B1. PDF', 'https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/Audio/gast_Deutsch-Test_fuer_Zuwanderer_UEbungssatz_2.mp3']],
  B2: [['Goethe B2 model paper', `${G}pro/relaunch/prf/materialien/B2/b2_modellsatz_erwachsene.pdf`, 'PDF', `${M}mp477/b2_modellsatz_rahmen_erwachsene-v72.mp4`],
    ['Goethe B2 online', 'https://bfu.goethe.de/b2_mod_2MX6/index.php', 'Do the model paper in your browser'],
    ['telc B2 mock exam', `${T}telc-german-b2/`, 'Free download with audio and answers'],
    ['ÖSD B2 model paper', 'https://osd.at/wp-content/uploads/2026/12/ZB2_Modellsatz.zip', 'Free download with audio (ZIP). Austrian exam, similar tasks.']],
};
const official = (level) => `<section class="papers"><h2>Real ${level} papers from the exam providers</h2><p>Free on the providers’ own websites. Some have studio recordings. Do at least one before your exam.</p><ul>${OFFICIAL[level].map(([name, url, note, audio]) => `<li><a href="${url}">${name}</a><span>${note}${audio ? `, <a href="${audio}">audio</a>` : ''}</span></li>`).join('')}</ul></section>`;
const MORE_PRACTICE = `<h2>More free practice from trusted sites</h2><ul>
  <li><a href="https://www.goethe.de/de/spr/ueb.html">Goethe-Institut: practise German for free</a>, exercises, videos and podcasts from A1</li>
  <li><a href="https://www.goethe.de/de/spr/kur/tsd.html">Goethe-Institut: test your German</a>, a placement test to find your level</li>
  <li><a href="https://learngerman.dw.com/">Deutsche Welle: Learn German</a>, video courses such as Nicos Weg for A1 to B1</li>
  <li><a href="https://www.vhs-lernportal.de/">vhs-Lernportal</a>, free German courses from the adult education centres</li>
  <li><a href="https://osd.at/downloads/">ÖSD downloads</a>, all model papers, including versions for young people</li></ul>`;
