/* =========================================================
   TUPS STUDENT ZONE — PAST QUESTIONS DIRECTORY
   Original external resources only. TUPS does not copy,
   generate, scrape, or host examination questions.
========================================================= */

const WAEC_PAST_QUESTION_SUBJECTS = [
  { name: "English Language", url: "https://waeconline.org.ng/e-learning/English/Englmain.html" },
  { name: "Mathematics", url: "https://waeconline.org.ng/e-learning/Mathematics/mathsmain.html" }
];

const STUDENT_EXAM_GROUPS = {
  nigerian: [
    { id: "jamb", label: "JAMB UTME", icon: "fa-laptop" },
    { id: "waec", label: "WAEC WASSCE", icon: "fa-book-open" },
    { id: "neco", label: "NECO SSCE", icon: "fa-file-circle-check" }
  ],
  international: [
    { id: "sat", label: "SAT", icon: "fa-globe" },
    { id: "igcse", label: "Cambridge IGCSE", icon: "fa-graduation-cap" }
  ]
};

function loadStudentPastQuestions() {
  const contentArea = document.getElementById("content-area");
  if (!contentArea) return;

  contentArea.innerHTML = `
    <section class="content-page student-past-questions-page">
      <div class="student-past-questions-topbar">
        <button type="button" class="student-past-questions-back" id="student-back-to-tups">
          <i class="fa-solid fa-arrow-left"></i> Back to TUPS
        </button>
      </div>
      <header class="student-past-questions-header">
        <span class="student-past-questions-icon"><i class="fa-solid fa-file-circle-question"></i></span>
        <div>
          <h2>Past Questions</h2>
          <p>Explore Nigerian and international examination practice resources from their original providers.</p>
        </div>
      </header>
      <div class="student-past-questions-tabs" role="tablist" aria-label="Choose examination category">
        <button type="button" class="active" role="tab" aria-selected="true" data-student-category="nigerian">
          <i class="fa-solid fa-flag"></i> Nigerian Examinations
        </button>
        <button type="button" role="tab" aria-selected="false" data-student-category="international">
          <i class="fa-solid fa-earth-africa"></i> International Examinations
        </button>
      </div>
      <div class="student-past-questions-panel" id="student-past-questions-panel"></div>
      <div class="student-past-questions-notice">
        <i class="fa-solid fa-circle-info"></i>
        <p><strong>Original resources only.</strong> TUPS does not create, copy, or republish examination questions. Each provider opens in a new browser tab. Keep this TUPS tab open and use the Back to TUPS button whenever you want to return. Access rules and availability are controlled by each provider.</p>
      </div>
    </section>
  `;

  const panel = contentArea.querySelector("#student-past-questions-panel");
  if (!panel) return;

  const backButton = contentArea.querySelector("#student-back-to-tups");
  backButton?.addEventListener("click", () => {
    const homeButton = document.querySelector('.nav-button[data-page="home"]');
    if (homeButton) homeButton.click();
    else window.location.assign("/");
  });

  const renderExamContent = (target, exam) => {
    const content = {
      jamb: `
        <div class="student-past-questions-source-heading">
          <div><span class="student-past-questions-source-tag">NIGERIAN EXAMINATION</span><h3>JAMB UTME Past Questions</h3><p>Open the providers' existing JAMB past-question collections and follow their subject, year and access options.</p></div>
          <span class="student-past-questions-provider-mark">JAMB</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://www.examkits.com/jamb/index.php" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Open Examkits JAMB Past Questions <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
          <a href="https://cbt.varsity.ng/jamb" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">Open Varsity CBT JAMB Questions <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Subject and year selection takes place on the provider's own website. Any registration, subscription or usage limits are controlled by that provider.</p>`,
      waec: `
        <div class="student-past-questions-source-heading">
          <div><span class="student-past-questions-source-tag">OFFICIAL EXAMINATION-BODY RESOURCE</span><h3>WAEC WASSCE Past Questions</h3><p>Open WAEC's existing subject pages, which provide historical examination papers and examiner feedback.</p></div>
          <span class="student-past-questions-provider-mark official">WAEC</span>
        </div>
        <div class="student-past-questions-actions">
          ${WAEC_PAST_QUESTION_SUBJECTS.map(subject => `<a href="${subject.url}" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">${subject.name} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`).join("")}
          <a href="https://waeconline.org.ng/e-learning/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Browse All WAEC Subjects <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">The official WAEC directory provides access to additional subjects. Select the examination year and paper on WAEC's website.</p>`,
      neco: `
        <div class="student-past-questions-source-heading">
          <div><span class="student-past-questions-source-tag">NIGERIAN EXAMINATION</span><h3>NECO SSCE Past Questions</h3><p>Practise NECO subjects using an existing online question collection with answers and CBT practice options.</p></div>
          <span class="student-past-questions-provider-mark">NECO</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://cbt.varsity.ng/neco" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Open NECO Past Questions on Varsity CBT <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Varsity CBT lists NECO SSCE practice questions for available subjects. Account and access requirements are managed by Varsity CBT.</p>`,
      sat: `
        <div class="student-past-questions-source-heading">
          <div><span class="student-past-questions-source-tag">OFFICIAL SAT PRACTICE</span><h3>SAT Practice Tests and Questions</h3><p>Prepare with official practice materials from the College Board, including full-length digital practice tests through its Bluebook application.</p></div>
          <span class="student-past-questions-provider-mark official">SAT</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://satsuite.collegeboard.org/practice/practice-tests" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Open Official SAT Practice Tests <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
          <a href="https://satsuite.collegeboard.org/practice" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">Explore All SAT Practice Resources <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Full-length digital practice tests are accessed through Bluebook and require the College Board's supported setup. Free paper practice tests and other preparation resources are also available on the official website.</p>`,
      igcse: `
        <div class="student-past-questions-source-heading">
          <div><span class="student-past-questions-source-tag">OFFICIAL CAMBRIDGE INTERNATIONAL RESOURCE</span><h3>Cambridge IGCSE Past Papers</h3><p>Find subject-specific past papers, specimen papers, mark schemes and examiner reports published by Cambridge International.</p></div>
          <span class="student-past-questions-provider-mark official">IGCSE</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/subjects/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Browse IGCSE Subjects and Resources <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
          <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/qualification/" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">About the IGCSE Qualification <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Choose the relevant subject and syllabus. Cambridge provides a selection of past papers and specimen papers with mark schemes and examiner reports; availability varies by syllabus.</p>`
    };

    target.innerHTML = content[exam] || "";
  };

  function renderCategory(category) {
    const exams = STUDENT_EXAM_GROUPS[category] || [];
    if (!exams.length) return;

    contentArea.querySelectorAll("[data-student-category]").forEach(tab => {
      const active = tab.dataset.studentCategory === category;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    const initialExam = exams[0].id;
    panel.innerHTML = `
      <div class="student-past-questions-exam-tabs" role="tablist" aria-label="Choose examination">
        ${exams.map(exam => `
          <button type="button" class="${exam.id === initialExam ? "active" : ""}" role="tab"
            aria-selected="${exam.id === initialExam ? "true" : "false"}" data-student-exam="${exam.id}">
            <i class="fa-solid ${exam.icon}"></i> ${exam.label}
          </button>
        `).join("")}
      </div>
      <div id="student-past-questions-exam-content"></div>
    `;

    const target = panel.querySelector("#student-past-questions-exam-content");
    const selectExam = examId => {
      panel.querySelectorAll("[data-student-exam]").forEach(tab => {
        const active = tab.dataset.studentExam === examId;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderExamContent(target, examId);
    };

    panel.querySelectorAll("[data-student-exam]").forEach(tab => {
      tab.addEventListener("click", () => selectExam(tab.dataset.studentExam));
    });
    selectExam(initialExam);
  }

  contentArea.querySelectorAll("[data-student-category]").forEach(tab => {
    tab.addEventListener("click", () => renderCategory(tab.dataset.studentCategory));
  });

  renderCategory("nigerian");
}

export { loadStudentPastQuestions };


/* =========================================================
   TUPS STUDENT ZONE — AUTHENTIC STUDY MATERIALS DIRECTORY
   External provider resources only. TUPS does not create,
   reproduce, or host the learning materials listed here.
========================================================= */

function loadStudentStudyMaterials() {
  const contentArea = document.getElementById("content-area");
  if (!contentArea) return;

  contentArea.innerHTML = `
    <section class="content-page student-past-questions-page student-study-materials-page">
      <div class="student-past-questions-topbar">
        <button type="button" class="student-past-questions-back" id="student-study-materials-back">
          <i class="fa-solid fa-arrow-left"></i> Back to TUPS
        </button>
      </div>

      <header class="student-past-questions-header">
        <span class="student-past-questions-icon"><i class="fa-solid fa-book-open-reader"></i></span>
        <div>
          <h2>Study Materials</h2>
          <p>Access authentic learning materials from recognised education providers and original publishers.</p>
        </div>
      </header>

      <section class="student-past-questions-panel" aria-labelledby="study-materials-nigeria-title">
        <div class="student-past-questions-source-heading">
          <div>
            <span class="student-past-questions-source-tag">NIGERIAN CURRICULUM</span>
            <h3 id="study-materials-nigeria-title">Nigeria Learning Passport</h3>
            <p>A Federal Ministry of Education learning platform with JSS1–JSS3 and SSS1–SSS3 content. Its secondary education collection includes ministry-curated e-content and supplementary resources.</p>
          </div>
          <span class="student-past-questions-provider-mark official">FME</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://nlp.education.gov.ng/secondaryeducation.html" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Explore Secondary Education Resources <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Original provider: Nigeria Learning Passport — Federal Ministry of Education platform. Content and access are managed by the provider.</p>
      </section>

      <section class="student-past-questions-panel" aria-labelledby="study-materials-waec-title">
        <div class="student-past-questions-source-heading">
          <div>
            <span class="student-past-questions-source-tag">OFFICIAL EXAMINATION-BODY RESOURCE</span>
            <h3 id="study-materials-waec-title">WAEC e-Learning</h3>
            <p>WAEC's subject-based e-learning toolkit provides learning resources for WAEC-approved subjects, including languages, sciences, mathematics, business and humanities.</p>
          </div>
          <span class="student-past-questions-provider-mark official">WAEC</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://www.waeconline.org.ng/e-learning/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Browse WAEC e-Learning Subjects <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Original provider: The West African Examinations Council. Subject resources are hosted on WAEC's own website.</p>
      </section>

      <section class="student-past-questions-panel" aria-labelledby="study-materials-siyavula-title">
        <div class="student-past-questions-source-heading">
          <div>
            <span class="student-past-questions-source-tag">FREE, OPEN TEXTBOOKS</span>
            <h3 id="study-materials-siyavula-title">Siyavula Nigeria Open Textbooks</h3>
            <p>Free, openly licensed Nigerian-curriculum Mathematics textbooks for JSS1, JSS2 and JSS3. Students can read the books online or download available formats.</p>
          </div>
          <span class="student-past-questions-provider-mark official">JSS 1–3</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://ng.siyavula.com/read" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Browse JSS Mathematics Textbooks <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Original provider: Siyavula. The provider publishes the books and states the applicable open licences on its catalogue.</p>
      </section>

      <section class="student-past-questions-panel" aria-labelledby="study-materials-khan-title">
        <div class="student-past-questions-source-heading">
          <div>
            <span class="student-past-questions-source-tag">SUPPLEMENTARY INTERNATIONAL LEARNING</span>
            <h3 id="study-materials-khan-title">Khan Academy</h3>
            <p>A nonprofit learning platform offering free lessons, videos, articles and practice in Mathematics, Science, English language arts, computing, economics and other subjects.</p>
          </div>
          <span class="student-past-questions-provider-mark official">FREE</span>
        </div>
        <div class="student-past-questions-actions">
          <a href="https://www.khanacademy.org/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Explore Khan Academy Courses <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <p class="student-past-questions-source-note">Original provider: Khan Academy, a nonprofit educational organisation. This is supplementary international content and is not presented as a replacement for the Nigerian curriculum.</p>
      </section>

      <div class="student-past-questions-notice">
        <i class="fa-solid fa-circle-info"></i>
        <p><strong>Authentic external resources only.</strong> TUPS does not write, generate, reproduce or host these materials. Each link opens the original provider in a new browser tab. Keep this TUPS tab open and use the Back to TUPS button whenever you want to return. Availability, account requirements, downloads and usage terms are controlled by each provider.</p>
      </div>
    </section>
  `;

  const backButton = contentArea.querySelector("#student-study-materials-back");
  backButton?.addEventListener("click", () => {
    const homeButton = document.querySelector('.nav-button[data-page="home"]');
    if (homeButton) homeButton.click();
    else window.location.assign("/");
  });
}

\nexport { loadStudentPastQuestions, loadStudentStudyMaterials };\n