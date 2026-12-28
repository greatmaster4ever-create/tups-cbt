/* =========================================================
   TUPS STUDENT ZONE — EXISTING JAMB & WAEC PAST QUESTIONS
   Opens original provider pages in a separate browser tab.
   TUPS does not copy, generate, scrape, or host questions.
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
          <p>Access existing JAMB and WAEC examination resources from their original providers.</p>
        </div>
      </header>

      <div class="student-past-questions-tabs" role="tablist" aria-label="Choose examination">
        <button type="button" class="active" role="tab" aria-selected="true" data-student-exam="jamb">
          <i class="fa-solid fa-laptop"></i> JAMB UTME
        </button>
        <button type="button" role="tab" aria-selected="false" data-student-exam="waec">
          <i class="fa-solid fa-book-open"></i> WAEC WASSCE
        </button>
      </div>

      <div class="student-past-questions-panel" id="student-past-questions-panel"></div>

      <div class="student-past-questions-notice">
        <i class="fa-solid fa-circle-info"></i>
        <p><strong>Original resources only.</strong> TUPS does not create, copy, or republish examination questions. Each provider opens in a new browser tab. Keep this TUPS tab open and use the Back to TUPS button whenever you want to return.</p>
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
          <span class="student-past-questions-source-tag">JAMB RESOURCE PROVIDERS</span>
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

  const tabs = contentArea.querySelectorAll("[data-student-exam]");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (tab.dataset.studentExam === "waec") renderWaecPanel();
      else renderJambPanel();
    });
  });

  renderJambPanel();
}

export { loadStudentPastQuestions };
