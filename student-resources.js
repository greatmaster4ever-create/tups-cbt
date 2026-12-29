/* =========================================================
   TUPS STUDENT ZONE — PAST QUESTIONS DIRECTORY
   Uses original external providers; TUPS does not copy,
   generate, scrape, or host examination questions.
========================================================= */

const WAEC_PAST_QUESTION_SUBJECTS = [
  {
    name: "English Language",
    url: "https://waeconline.org.ng/e-learning/English/Englmain.html"
  },
  {
    name: "Mathematics",
    url: "https://waeconline.org.ng/e-learning/Mathematics/mathsmain.html"
  }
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
          <i class="fa-solid fa-arrow-left"></i>
          Back to TUPS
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
  if (backButton) {
    backButton.addEventListener("click", () => {
      const homeButton = document.querySelector('.nav-button[data-page="home"]');
      if (homeButton) homeButton.click();
      else window.location.assign("/");
    });
  }

  function renderJambPanel() {
    panel.innerHTML = `
      <div class="student-past-questions-source-heading">
        <div>
          <span class="student-past-questions-source-tag">NIGERIAN EXAMINATION</span>
          <h3>JAMB UTME Past Questions</h3>
          <p>Open the providers' existing JAMB past-question collections and follow their subject, year and access options.</p>
        </div>
        <span class="student-past-questions-provider-mark">JAMB</span>
      </div>

      <div class="student-past-questions-actions">
        <a href="https://www.examkits.com/jamb/index.php" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">
          Open Examkits JAMB Past Questions <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
        <a href="https://cbt.varsity.ng/jamb" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">
          Open Varsity CBT JAMB Questions <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <p class="student-past-questions-source-note">Subject and year selection takes place on the provider's own website. Any registration, subscription or usage limits are controlled by that provider.</p>
    `;
  }

  function renderWaecPanel() {
    const subjectLinks = WAEC_PAST_QUESTION_SUBJECTS.map(subject => `
      <a href="${subject.url}" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">
        ${subject.name} <i class="fa-solid fa-arrow-up-right-from-square"></i>
      </a>
    `).join("");

    panel.innerHTML = `
      <div class="student-past-questions-source-heading">
        <div>
          <span class="student-past-questions-source-tag">OFFICIAL EXAMINATION-BODY RESOURCE</span>
          <h3>WAEC WASSCE Past Questions</h3>
          <p>Open WAEC's existing subject pages, which provide historical examination papers and examiner feedback.</p>
        </div>
        <span class="student-past-questions-provider-mark official">WAEC</span>
      </div>

      <div class="student-past-questions-actions">
        ${subjectLinks}
        <a href="https://waeconline.org.ng/e-learning/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">
          Browse All WAEC Subjects <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <p class="student-past-questions-source-note">The official WAEC directory provides access to additional subjects. Select the examination year and paper on WAEC's website.</p>
    `;
  }

  function renderNecoPanel() {
    panel.innerHTML = `
      <div class="student-past-questions-source-heading">
        <div>
          <span class="student-past-questions-source-tag">NIGERIAN EXAMINATION</span>
          <h3>NECO SSCE Past Questions</h3>
          <p>Practise NECO subjects using an existing online question collection with answers and CBT practice options.</p>
        </div>
        <span class="student-past-questions-provider-mark">NECO</span>
      </div>

      <div class="student-past-questions-actions">
        <a href="https://cbt.varsity.ng/neco" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">
          Open NECO Past Questions on Varsity CBT <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <p class="student-past-questions-source-note">Varsity CBT currently lists NECO SSCE practice questions for available subjects. More subjects may be added by the provider. Account and access requirements are managed by Varsity CBT.</p>
    `;
  }

  function renderSatPanel() {
    panel.innerHTML = `
      <div class="student-past-questions-source-heading">
        <div>
          <span class="student-past-questions-source-tag">OFFICIAL SAT PRACTICE</span>
          <h3>SAT Practice Tests and Questions</h3>
          <p>Prepare with official practice materials from the College Board, including full-length digital practice tests through its Bluebook application.</p>
        </div>
        <span class="student-past-questions-provider-mark official">SAT</span>
      </div>

      <div class="student-past-questions-actions">
        <a href="https://satsuite.collegeboard.org/practice/practice-tests" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">
          Open Official SAT Practice Tests <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
        <a href="https://satsuite.collegeboard.org/practice" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">
          Explore All SAT Practice Resources <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <p class="student-past-questions-source-note">Full-length digital practice tests are accessed through Bluebook and require the College Board's supported setup. Free paper practice tests and other preparation resources are also available on the official website.</p>
    `;
  }

  function renderIgcsePanel() {
    panel.innerHTML = `
      <div class="student-past-questions-source-heading">
        <div>
          <span class="student-past-questions-source-tag">OFFICIAL CAMBRIDGE INTERNATIONAL RESOURCE</span>
          <h3>Cambridge IGCSE Past Papers</h3>
          <p>Find subject-specific past papers, specimen papers, mark schemes and examiner reports published by Cambridge International.</p>
        </div>
        <span class="student-past-questions-provider-mark official">IGCSE</span>
      </div>

      <div class="student-past-questions-actions">
        <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/subjects/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">
          Browse IGCSE Subjects and Resources <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
        <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/qualification/" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">
          About the IGCSE Qualification <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <p class="student-past-questions-source-note">Choose the relevant subject and syllabus. Cambridge provides a selection of past papers and specimen papers with mark schemes and examiner reports; availability varies by syllabus.</p>
    `;
  }

  const renderers = {
    jamb: renderJambPanel,
    waec: renderWaecPanel,
    neco: renderNecoPanel,
    sat: renderSatPanel,
    igcse: renderIgcsePanel
  };

  function renderExamGroup(category, selectedExam) {
    const exams = STUDENT_EXAM_GROUPS[category] || [];
    const examTabs = exams.map(exam => `
      <button
        type="button"
        class="${exam.id === selectedExam ? "active" : ""}"
        role="tab"
        aria-selected="${exam.id === selectedExam ? "true" : "false"}"
        data-student-exam="${exam.id}"
      >
        <i class="fa-solid ${exam.icon}"></i> ${exam.label}
      </button>
    `).join("");

    panel.innerHTML = `
      <div class="student-past-questions-exam-tabs" role="tablist" aria-label="Choose examination">
        ${examTabs}
      </div>
      <div id="student-past-questions-exam-content"></div>
    `;

    const examContent = panel.querySelector("#student-past-questions-exam-content");
    const renderSelectedExam = exam => {
      panel.querySelectorAll("[data-student-exam]").forEach(tab => {
        const active = tab.dataset.studentExam === exam;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });
      const render = renderers[exam];
      if (render) render();
    };

    panel.querySelectorAll("[data-student-exam]").forEach(tab => {
      tab.addEventListener("click", () => renderSelectedExam(tab.dataset.studentExam));
    });

    // Render the selected exam into the dedicated content area.
    const originalPanel = panel;
    const targetPanel = examContent;
    const renderIntoTarget = renderers[selectedExam];
    if (renderIntoTarget) {
      const currentPanel = panel;
      // The exam renderers use the panel reference; temporarily direct output
      // into the nested exam content container without changing page structure.
      const renderMarkup = {
        jamb: () => {
          const subjectLinks = "";
          targetPanel.innerHTML = `
            <div class="student-past-questions-source-heading">
              <div><span class="student-past-questions-source-tag">NIGERIAN EXAMINATION</span><h3>JAMB UTME Past Questions</h3><p>Open the providers' existing JAMB past-question collections and follow their subject, year and access options.</p></div>
              <span class="student-past-questions-provider-mark">JAMB</span>
            </div>
            <div class="student-past-questions-actions">
              <a href="https://www.examkits.com/jamb/index.php" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Open Examkits JAMB Past Questions <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
              <a href="https://cbt.varsity.ng/jamb" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">Open Varsity CBT JAMB Questions <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
            <p class="student-past-questions-source-note">Subject and year selection takes place on the provider's own website. Any registration, subscription or usage limits are controlled by that provider.</p>`;
        },
        waec: () => {
          targetPanel.innerHTML = `
            <div class="student-past-questions-source-heading">
              <div><span class="student-past-questions-source-tag">OFFICIAL EXAMINATION-BODY RESOURCE</span><h3>WAEC WASSCE Past Questions</h3><p>Open WAEC's existing subject pages, which provide historical examination papers and examiner feedback.</p></div>
              <span class="student-past-questions-provider-mark official">WAEC</span>
            </div>
            <div class="student-past-questions-actions">
              ${WAEC_PAST_QUESTION_SUBJECTS.map(subject => `<a href="${subject.url}" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">${subject.name} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>`).join("")}
              <a href="https://waeconline.org.ng/e-learning/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Browse All WAEC Subjects <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
            <p class="student-past-questions-source-note">The official WAEC directory provides access to additional subjects. Select the examination year and paper on WAEC's website.</p>`;
        },
        neco: () => {
          targetPanel.innerHTML = `
            <div class="student-past-questions-source-heading">
              <div><span class="student-past-questions-source-tag">NIGERIAN EXAMINATION</span><h3>NECO SSCE Past Questions</h3><p>Practise NECO subjects using an existing online question collection with answers and CBT practice options.</p></div>
              <span class="student-past-questions-provider-mark">NECO</span>
            </div>
            <div class="student-past-questions-actions"><a href="https://cbt.varsity.ng/neco" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Open NECO Past Questions on Varsity CBT <i class="fa-solid fa-arrow-up-right-from-square"></i></a></div>
            <p class="student-past-questions-source-note">Varsity CBT currently lists NECO SSCE practice questions for available subjects. More subjects may be added by the provider. Account and access requirements are managed by Varsity CBT.</p>`;
        },
        sat: () => {
          targetPanel.innerHTML = `
            <div class="student-past-questions-source-heading">
              <div><span class="student-past-questions-source-tag">OFFICIAL SAT PRACTICE</span><h3>SAT Practice Tests and Questions</h3><p>Prepare with official practice materials from the College Board, including full-length digital practice tests through its Bluebook application.</p></div>
              <span class="student-past-questions-provider-mark official">SAT</span>
            </div>
            <div class="student-past-questions-actions">
              <a href="https://satsuite.collegeboard.org/practice/practice-tests" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Open Official SAT Practice Tests <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
              <a href="https://satsuite.collegeboard.org/practice" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">Explore All SAT Practice Resources <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
            <p class="student-past-questions-source-note">Full-length digital practice tests are accessed through Bluebook and require the College Board's supported setup. Free paper practice tests and other preparation resources are also available on the official website.</p>`;
        },
        igcse: () => {
          targetPanel.innerHTML = `
            <div class="student-past-questions-source-heading">
              <div><span class="student-past-questions-source-tag">OFFICIAL CAMBRIDGE INTERNATIONAL RESOURCE</span><h3>Cambridge IGCSE Past Papers</h3><p>Find subject-specific past papers, specimen papers, mark schemes and examiner reports published by Cambridge International.</p></div>
              <span class="student-past-questions-provider-mark official">IGCSE</span>
            </div>
            <div class="student-past-questions-actions">
              <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/subjects/" target="_blank" rel="noopener noreferrer" class="student-past-questions-primary">Browse IGCSE Subjects and Resources <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
              <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/qualification/" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">About the IGCSE Qualification <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
            <p class="student-past-questions-source-note">Choose the relevant subject and syllabus. Cambridge provides a selection of past papers and specimen papers with mark schemes and examiner reports; availability varies by syllabus.</p>`;
        }
      };
      renderMarkup[selectedExam]?.();
    }
  }

  function renderCategory(category) {
    const selectedExam = STUDENT_EXAM_GROUPS[category]?.[0]?.id;
    if (!selectedExam) return;

    contentArea.querySelectorAll("[data-student-category]").forEach(tab => {
      const active = tab.dataset.studentCategory === category;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });

    renderExamGroup(category, selectedExam);
  }

  contentArea.querySelectorAll("[data-student-category]").forEach(tab => {
    tab.addEventListener("click", () => renderCategory(tab.dataset.studentCategory));
  });

  renderCategory("nigerian");
}

export { loadStudentPastQuestions };
