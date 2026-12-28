/* =========================================================
   TUPS STUDENT ZONE — EXISTING JAMB & WAEC PAST QUESTIONS
   Links students to original providers. No questions are
   copied, generated, scraped, or republished by TUPS.
========================================================= */

const JAMB_PAST_QUESTION_SUBJECTS = [
  { name: "Use of English", slug: "english", lastYear: 2024 },
  { name: "Mathematics", slug: "mathematics", lastYear: 2024 },
  { name: "Physics", slug: "physics", lastYear: 2024 },
  { name: "Chemistry", slug: "chemistry", lastYear: 2024 },
  { name: "Biology", slug: "biology", lastYear: 2024 },
  { name: "Accounting", slug: "account", lastYear: 2023 },
  { name: "Geography", slug: "geography", lastYear: 2021 },
  { name: "Economics", slug: "economics", lastYear: 2023 },
  { name: "Commerce", slug: "commerce", lastYear: 2022 },
  { name: "Government", slug: "government", lastYear: 2022 },
  { name: "Literature in English", slug: "literature", lastYear: 2022 }
];

const WAEC_PAST_QUESTION_SUBJECTS = [
  { name: "Mathematics", url: "https://waeconline.org.ng/e-learning/Mathematics/mathsmain.html" },
  { name: "English Language", url: "https://waeconline.org.ng/e-learning/English/Englmain.html" },
  { name: "Biology", url: "https://waeconline.org.ng/e-learning/Biology/Biomain.html" },
  { name: "Chemistry", url: "https://waeconline.org.ng/e-learning/Chemistry/chemmain.html" },
  { name: "Physics", url: "https://waeconline.org.ng/e-learning/Physics/physmain.html" },
  { name: "Agricultural Science", url: "https://waeconline.org.ng/e-learning/Agriculture/Agricmain.html" },
  { name: "Financial Accounting", url: "https://waeconline.org.ng/e-learning/Financial/FAmain.html" },
  { name: "Economics", url: "https://waeconline.org.ng/e-learning/Economics/econsmain.html" },
  { name: "Geography", url: "https://waeconline.org.ng/e-learning/Geography/Geomain.html" },
  { name: "Government", url: "https://waeconline.org.ng/e-learning/Government/Govtmain.html" },
  { name: "Civic Education", url: "https://waeconline.org.ng/e-learning/Civic/Civicmain.html" },
  { name: "Literature in English", url: "https://waeconline.org.ng/e-learning/Literature/litEmain.html" },
  { name: "Hausa", url: "https://waeconline.org.ng/e-learning/Hausa/Hausamain.html" },
  { name: "Igbo", url: "https://waeconline.org.ng/e-learning/Igbo/Igbomain.html" },
  { name: "Yoruba", url: "https://waeconline.org.ng/e-learning/Yoruba/Yormain.html" }
];

function studentPastQuestionEscape(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function loadStudentPastQuestions() {
  const contentArea = document.getElementById("content-area");
  if (!contentArea) return;

  contentArea.innerHTML = `
    <section class="content-page student-past-questions-page">
      <header class="student-past-questions-header">
        <span class="student-past-questions-icon"><i class="fa-solid fa-file-circle-question"></i></span>
        <div>
          <h2>Past Questions</h2>
          <p>Find existing JAMB and WAEC examination questions from their original resource providers.</p>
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
        <p><strong>Original resources only.</strong> TUPS does not create or reproduce examination questions. Resources open on their original provider websites. We have not confirmed permission from these providers to embed their pages inside TUPS, so we use a new tab rather than bypassing their access or copyright controls.</p>
      </div>
    </section>
  `;

  const panel = contentArea.querySelector("#student-past-questions-panel");
  if (!panel) return;

  function renderJambPanel() {
    const subjects = JAMB_PAST_QUESTION_SUBJECTS;
    const subjectOptions = subjects.map((subject, index) =>
      `<option value="${index}">${studentPastQuestionEscape(subject.name)}</option>`
    ).join("");

    panel.innerHTML = `
      <div class="student-past-questions-source-heading">
        <div>
          <span class="student-past-questions-source-tag">JAMB RESOURCE PROVIDER</span>
          <h3>JAMB UTME Past Questions</h3>
          <p>Choose a subject and examination year to open the matching existing question paper.</p>
        </div>
        <span class="student-past-questions-provider-mark">Examkits</span>
      </div>

      <div class="student-past-questions-filters">
        <label>
          <span>Subject</span>
          <select id="student-jamb-subject">${subjectOptions}</select>
        </label>
        <label>
          <span>Year</span>
          <select id="student-jamb-year"></select>
        </label>
      </div>

      <div class="student-past-questions-actions">
        <button type="button" class="student-past-questions-primary" id="student-open-jamb">
          Open JAMB Past Questions <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </button>
        <a href="https://cbt.varsity.ng/jamb" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">
          Alternative provider: Varsity CBT <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <p class="student-past-questions-source-note">Examkits lists historical papers by subject and year. Some years or features may have access limits on the provider's website.</p>
    `;

    const subjectSelect = panel.querySelector("#student-jamb-subject");
    const yearSelect = panel.querySelector("#student-jamb-year");

    function updateYears() {
      const subject = subjects[Number(subjectSelect.value)];
      const years = [];
      for (let year = subject.lastYear; year >= 2000; year--) years.push(year);
      yearSelect.innerHTML = years.map(year => `<option value="${year}">${year}</option>`).join("");
    }

    subjectSelect.addEventListener("change", updateYears);
    updateYears();

    panel.querySelector("#student-open-jamb").addEventListener("click", () => {
      const subject = subjects[Number(subjectSelect.value)];
      const year = Number(yearSelect.value);
      const url = `https://examkits.com/jamb/past_questions/${subject.slug}/${year}/`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  function renderWaecPanel() {
    const subjectOptions = WAEC_PAST_QUESTION_SUBJECTS.map((subject, index) =>
      `<option value="${index}">${studentPastQuestionEscape(subject.name)}</option>`
    ).join("");

    panel.innerHTML = `
      <div class="student-past-questions-source-heading">
        <div>
          <span class="student-past-questions-source-tag">OFFICIAL EXAMINATION-BODY RESOURCE</span>
          <h3>WAEC WASSCE Past Questions</h3>
          <p>Choose a subject to view WAEC's existing examination papers and examiner feedback.</p>
        </div>
        <span class="student-past-questions-provider-mark official">WAEC</span>
      </div>

      <div class="student-past-questions-filters">
        <label>
          <span>Subject</span>
          <select id="student-waec-subject">${subjectOptions}</select>
        </label>
      </div>

      <div class="student-past-questions-actions">
        <button type="button" class="student-past-questions-primary" id="student-open-waec">
          Open WAEC Subject Papers <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </button>
        <a href="https://waeconline.org.ng/e-learning/" target="_blank" rel="noopener noreferrer" class="student-past-questions-secondary">
          Browse all WAEC subjects <i class="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>
      <p class="student-past-questions-source-note">WAEC's subject pages list the available examination years, sessions and papers. Select the required year on the official WAEC page.</p>
    `;

    const subjectSelect = panel.querySelector("#student-waec-subject");
    panel.querySelector("#student-open-waec").addEventListener("click", () => {
      const subject = WAEC_PAST_QUESTION_SUBJECTS[Number(subjectSelect.value)];
      window.open(subject.url, "_blank", "noopener,noreferrer");
    });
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
