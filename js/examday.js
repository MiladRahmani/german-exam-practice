/* "How the real exams run". Facts come from the regulations linked at the bottom of the page. */
const EXAMDAY = `<article class="prose wide"><h1>How the real exams run</h1>
<p>What happens from registration to certificate, for the Goethe-Institut and telc. Exam centres set their own dates, fees and small details, so check with yours before you book.</p>

<h2>The two side by side</h2>
<div class="scroll"><table><thead><tr><th scope="col"></th><th scope="col">Goethe</th><th scope="col">telc</th></tr></thead><tbody>
<tr><th scope="row">What you book</th><td>A1 and A2: one whole exam.<br>B1 and B2: four modules, taken together or one at a time.</td><td>A written exam and an oral exam, normally booked together.</td></tr>
<tr><th scope="row">Where</th><td>Goethe-Instituts and partner exam centres</td><td>Licensed exam centres, often adult education centres and language schools</td></tr>
<tr><th scope="row">Speaking exam</th><td>Usually after the written part when you take everything on one date</td><td>The same day or up to 7 days later</td></tr>
<tr><th scope="row">To pass</th><td>A1: 60 of 100 points.<br>A2: 60 of 100, with at least 45 written and 15 speaking.<br>B1 and B2: 60 of 100 in each module.</td><td>B1 and B2: 60% in the written exam and 60% in the oral exam (135 of 225 and 45 of 75 points).</td></tr>
<tr><th scope="row">If you fail one part</th><td>A1 and A2: repeat the whole exam.<br>B1 and B2: repeat only that module.</td><td>A1 and A2: repeat the whole exam.<br>B1 and B2: repeat only the written or only the oral exam, within 12 months.</td></tr>
<tr><th scope="row">Certificate</th><td>On paper or as a PDF, depending on the centre. It can be checked online.</td><td>Issued by telc and handed out by your centre. It shows no expiry date.</td></tr>
</tbody></table></div>

<h2>Timetable by level</h2>
<div class="scroll"><table class="stack"><thead><tr><th scope="col">Exam</th><th scope="col">Written part, in the usual order</th><th scope="col">Breaks</th><th scope="col">Speaking</th></tr></thead><tbody>
<tr><th scope="row">Goethe A1</th><td>Hören 20 min, Lesen 25, Schreiben 20</td><td>None</td><td>15 min in a group of up to 4, no preparation</td></tr>
<tr><th scope="row">Goethe A2</th><td>Lesen 30 min, Hören 30, Schreiben 30</td><td>None</td><td>15 min in a pair, no preparation</td></tr>
<tr><th scope="row">Goethe B1</th><td>Lesen 65 min, Hören 40, Schreiben 60</td><td>At least 15 min between modules</td><td>15 min to prepare, then 15 min in a pair</td></tr>
<tr><th scope="row">Goethe B2</th><td>Lesen 65 min, Hören 40, Schreiben 75</td><td>At least 15 min between modules</td><td>15 min to prepare, then 15 min in a pair</td></tr>
<tr><th scope="row">telc A1</th><td>Hören 20 min, Lesen 25, Schreiben 20 (the same exam as Goethe A1)</td><td>None</td><td>15 min in a group of 4, no preparation</td></tr>
<tr><th scope="row">telc A2</th><td>Hören 20 min, then Lesen and Schreiben 50 together</td><td>None</td><td>15 min in a pair, no preparation</td></tr>
<tr><th scope="row">telc B1</th><td>Lesen and Sprachbausteine 90 min together, Hören about 30, Schreiben 30</td><td>None</td><td>20 min to prepare, then 15 min in a pair</td></tr>
<tr><th scope="row">telc B2</th><td>Lesen and Sprachbausteine 90 min together, Hören about 20, Schreiben 30</td><td>One</td><td>20 min to prepare, then 15 min in a pair</td></tr>
</tbody></table></div>
<p class="muted">A centre may change the order of the Goethe written parts. If the numbers are uneven, some people take the speaking exam alone or in a different group size.</p>

<h2>Exam day, step by step</h2>
<ol class="steps">
<li><h3>Arrive early with your ID</h3><p>Bring a valid official ID with a photo. It is checked before the written exam and again before speaking. At telc, anyone who arrives after the opening announcements have started can’t take the exam.</p></li>
<li><h3>Hand in your things</h3><p>Phones, smartwatches, dictionaries and your own notes are not allowed. At telc you also hand in jackets, bags and all watches. You may keep pens, pencils, an eraser, tissues and a drink in a clear bottle without a label.</p></li>
<li><h3>Fill in your details</h3><p>You write your name and data on the answer sheet. The clock starts after that.</p></li>
<li><h3>Lesen</h3><p>You work alone and in silence. On paper, only the answer sheet counts. Goethe gives no extra time for copying your answers, so keep about 5 minutes for it (3 at A2). In telc B1 and B2 you divide the 90 minutes between reading and Sprachbausteine yourself.</p></li>
<li><h3>Hören</h3><p>The recording plays once for the whole room and can’t be paused. It includes the instructions, the pauses and any second playing. Read the questions during the pauses.</p></li>
<li><h3>Schreiben</h3><p>Write on the answer sheet. Goethe centres give you stamped rough paper at B1 and B2, and copying from it counts as exam time. In telc’s written exam rough paper is not allowed, but you can make notes in the test booklet.</p></li>
<li><h3>Preparing to speak (B1 and B2)</h3><p>You sit in a separate room with the task sheets and make notes on stamped paper. You can’t talk to your partner or use a dictionary. You may take the notes in with you, but you must speak freely and not read them out.</p></li>
<li><h3>Sprechen</h3><p>There are normally two examiners. One leads the conversation, and both mark you. They greet you and may start with a few easy questions. In most parts you talk to your partner, so listen, react and ask questions back. Asking someone to repeat something is fine.</p></li>
</ol>

<h2>Exams on a computer</h2>
<p>Both providers also offer digital exams at some centres. In the Goethe version you sit at the centre’s laptop, type on a German keyboard and listen through headphones. There is no answer sheet to copy, and you can change answers until you hand in the module or the time is up. The questions are the same kind as on paper. telc also has a hybrid version.</p>

<h2>Results and marks</h2>
<ul>
<li>Your centre gives you the results. Neither rulebook promises a date, so ask when you register, especially if you have a visa or job deadline.</li>
<li>Both use the same grades: from 90% <span lang="de">sehr gut</span>, from 80% <span lang="de">gut</span>, from 70% <span lang="de">befriedigend</span>, from 60% <span lang="de">ausreichend</span>.</li>
<li>You can repeat either exam as often as you like. A Goethe centre may set a waiting time.</li>
<li>A certificate has no expiry date, but the office or employer asking for it can want a recent one.</li>
<li>At telc you can ask for your result to be reviewed within 6 weeks. It costs €40, which you get back if the result changes.</li>
</ul>

<h2>How to register</h2>
<ol><li>Ask the place that needs the certificate which providers and levels it accepts.</li><li>Find an exam centre near you and ask for dates, the fee and the registration deadline. Popular dates fill up. Fees differ from centre to centre.</li><li>Register directly with the centre. You don’t need to take a course first.</li><li>If you have a disability or an illness that affects the exam, say so when you register. Both providers can adapt the exam, and Goethe names extra time as one option.</li></ol>

<h2>What is different on this site</h2>
<p>Here you click your answers, so nothing has to be copied. The voices come from your device instead of a studio recording, there is no partner or examiner, and you mark your own writing and speaking. Choose Exam mode and do the sections one after another to get closest to the real day.</p>

<h2>Sources</h2>
<ul><li><a href="https://www.goethe.de/resources/files/pdf62/Pruefungsordnung.pdf">Goethe-Institut exam guidelines, September 2025 (PDF)</a></li><li><a href="https://www.telc.net/fileadmin/user_upload/pdfs/AGB_Pruefungsordnung/10000311_9994-P00-150011.pdf">telc rules and regulations, April 2025 (PDF)</a></li><li><a href="https://www.telc.net/en/language-examinations/language-examinations-support-faq/">telc questions and answers for test takers</a></li><li><a href="https://shop.telc.net/media/catalog/product/file/telc_deutsch_b1_zd_uebungstest_1.pdf">telc Deutsch B1 mock exam (PDF)</a></li><li><a href="https://www.telc.net/en/language-examinations/certificate-exams/german/">telc’s German exams, with a free mock exam on each page</a></li></ul>>
<p><a class="btn main" href="#/">Choose a practice test</a></p></article>`;
