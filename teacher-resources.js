/* TUPS Teacher Resources: public, read-only website module */
const TR_API = "https://script.google.com/macros/s/AKfycbx1uel6toNHRrT93F59y5FXpFO4V9KW4J_4yRXarJIWKkfXKOU5nWakHEdbGA8LZm9vsg/exec";
let trOptions = null;
let trViewToken = 0;

function trJsonp(params) {
  return new Promise(function(resolve, reject) {
    const callback = "tupsTR_" + Date.now() + "_" + Math.random().toString(36).slice(2);
    const script = document.createElement("script");
    const query = new URLSearchParams(params);
    let finished = false;
    query.set("callback", callback);

    function cleanup() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      script.remove();
      try { delete window[callback]; } catch (error) { window[callback] = undefined; }
    }

    const timer = setTimeout(function() {
      cleanup();
      reject(new Error("The Teacher Resources service did not respond in time."));
    }, 15000);

    window[callback] = function(data) {
      cleanup();
      resolve(data);
    };
    script.onerror = function() {
      cleanup();
      reject(new Error("Unable to connect to the Teacher Resources service."));
    };
    script.src = TR_API + "?" + query.toString();
    document.head.appendChild(script);
  });
}

function trEscape(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function(ch) {
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
  });
}

function trStyles() {
  if (document.getElementById("tups-tr-styles")) return;
  const style = document.createElement("style");
  style.id = "tups-tr-styles";
  style.textContent =
    ".tr-page{max-width:1200px;margin:0 auto;padding:8px 0 30px}" +
    ".tr-heading{margin-bottom:18px}.tr-heading h2{margin:0 0 8px}.tr-heading p{line-height:1.6;margin:0}" +
    ".tr-source-panel{margin:16px 0 20px;padding:16px;border:1px solid #dbeafe;border-radius:12px;background:#f8fbff}.tr-source-panel h3{margin:0 0 6px;color:#172554}.tr-source-panel>p{margin:0 0 12px;color:#475569;font-size:13px;line-height:1.5}.tr-source-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}.tr-source-card{display:block;padding:12px;border:1px solid #dbeafe;border-radius:9px;background:#fff;text-decoration:none!important;color:#172554!important}.tr-source-card strong{display:block;margin-bottom:5px}.tr-source-card span{display:block;color:#475569;font-size:12px;line-height:1.45}" +
    ".tr-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;padding:16px;margin:18px 0;border:1px solid #e2e8f0;border-radius:12px;background:#fff}" +
    ".tr-field{display:flex;flex-direction:column;gap:6px;min-width:0}.tr-field label{font-size:13px;font-weight:700;color:#263247}" +
    ".tr-field input,.tr-field select{width:100%;min-height:42px;padding:9px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#172033;font:inherit}" +
    ".tr-actions{display:flex;align-items:end;gap:8px;flex-wrap:wrap}.tr-btn{min-height:40px;padding:9px 14px;border:0;border-radius:8px;background:#172554;color:#fff;font-weight:700;cursor:pointer}.tr-btn:hover{background:#1d4ed8}" +
    ".tr-meta{margin:0 0 14px;color:#475569;font-size:14px}.tr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px}" +
    ".tr-card{display:flex;flex-direction:column;overflow:hidden;border:1px solid #e2e8f0;border-radius:12px;background:#fff;box-shadow:0 3px 12px rgba(15,23,42,.05)}" +
    ".tr-image{width:100%;height:155px;object-fit:cover;background:#f1f5f9}.tr-card-body{display:flex;flex:1;flex-direction:column;padding:16px}" +
    ".tr-card h3{margin:0 0 8px;color:#172554;font-size:18px}.tr-card p{margin:0 0 12px;color:#475569;line-height:1.55}" +
    ".tr-tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}.tr-tag{padding:4px 8px;border-radius:20px;background:#eff6ff;color:#1e40af;font-size:12px}" +
    ".tr-open{display:inline-flex;justify-content:center;align-items:center;margin-top:auto;min-height:40px;padding:9px 13px;border-radius:8px;background:#172554;color:#fff!important;text-decoration:none!important;font-weight:700}" +
    ".tr-state{padding:22px 16px;border:1px dashed #cbd5e1;border-radius:12px;background:#f8fafc;color:#475569;text-align:center;line-height:1.6}" +
    ".tr-pagination{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:22px;color:#475569;font-size:14px}@media(max-width:560px){.tr-filters{padding:12px}.tr-image{height:140px}}";
  document.head.appendChild(style);
}

function trOptionsHtml(values, placeholder, selected) {
  return '<option value="">' + trEscape(placeholder) + '</option>' +
    (Array.isArray(values) ? values : []).map(function(value) {
      const safe = trEscape(value);
      return '<option value="' + safe + '"' + (value === selected ? ' selected' : '') + '>' + safe + '</option>';
    }).join("");
}

function trInitialType(label) {
  const text = String(label || "").toLowerCase();
  if (text.includes("lesson")) return "Lesson Notes";
  if (text.includes("scheme")) return "Schemes of Work";
  if (text.includes("exam")) return "Examination Questions and Answers";
  if (text.includes("teaching")) return "Teaching Materials";
  return "";
}

function trCard(item) {
  const url = String(item.fileUrl || "");
  const image = String(item.thumbnailUrl || "");
  const safeUrl = url.startsWith("https://") || url.startsWith("http://") ? url : "";
  const safeImage = image.startsWith("https://") || image.startsWith("http://") ? image : "";
  const tags = [item.subject,item.class,item.term,item.resourceType].filter(Boolean)
    .map(function(value) { return '<span class="tr-tag">' + trEscape(value) + '</span>'; }).join("");
  return '<article class="tr-card">' +
    (safeImage ? '<img class="tr-image" src="' + trEscape(safeImage) + '" alt="" loading="lazy" decoding="async">' : '') +
    '<div class="tr-card-body"><h3>' + trEscape(item.title || "Untitled resource") + '</h3>' +
    (item.description || item.topic ? '<p>' + trEscape(item.description || item.topic) + '</p>' : '') +
    (tags ? '<div class="tr-tags">' + tags + '</div>' : '') +
    (safeUrl ? '<a class="tr-open" href="' + trEscape(safeUrl) + '" target="_blank" rel="noopener noreferrer">Open Resource</a>' : '<span class="tr-state">Resource link unavailable.</span>') +
    '</div></article>';
}

export async function loadTeacherResources(buttonLabel) {
  const area = document.getElementById("content-area");
  if (!area) return;
  trStyles();
  const token = ++trViewToken;
  const initialType = trInitialType(buttonLabel);

  area.innerHTML = '<section class="content-page tr-page"><div class="tr-heading"><h2>Teacher Resources</h2><p>Browse teaching and learning materials from the TUPS Teacher Resources Library.</p></div><div class="tr-state">Loading the resource library…</div></section>';

  try {
    if (!trOptions) {
      trOptions = await trJsonp({action:"options"});
      if (!trOptions || !trOptions.success) throw new Error((trOptions && trOptions.error) || "Could not load resource filters.");
    }
    if (token !== trViewToken) return;

    const levelOptions = Array.isArray(trOptions.educationLevels) && trOptions.educationLevels.length
      ? trOptions.educationLevels
      : ["Nursery", "Primary", "JSS", "SSS"];
    const levelField =
      '<div class="tr-field"><label for="tr-level">Education level</label><select id="tr-level" name="level">' +
      trOptionsHtml(levelOptions, "All levels", "") + '</select></div>';

    const sourceHubHtml =
      '<section class="tr-source-panel">' +
      '<h3>External Learning and Curriculum Portals</h3>' +
      '<p>Use these portals to find curriculum-related materials while the TUPS library is being populated. Some providers require teacher registration or sign-in. Follow each provider’s access and copyright terms.</p>' +
      '<div class="tr-source-grid">' +
      '<a class="tr-source-card" href="https://elearn.education.gov.ng/" target="_blank" rel="noopener noreferrer"><strong>Federal Ministry of Education eLearn</strong><span>Curriculum-aligned lesson plans, courses, practice questions, videos and other learning materials.</span></a>' +
      '<a class="tr-source-card" href="https://resources.trcn.gov.ng/" target="_blank" rel="noopener noreferrer"><strong>TRCN Lesson Resources</strong><span>Lesson notes searchable by subject, grade and term; for registered teachers.</span></a>' +
      '<a class="tr-source-card" href="https://nlp.education.gov.ng/secondaryeducation.html" target="_blank" rel="noopener noreferrer"><strong>Nigeria Learning Passport</strong><span>Junior and Senior Secondary subject learning content and supplementary resources.</span></a>' +
      '<a class="tr-source-card" href="https://nerdc.gov.ng/content_manager/new_curriculum_home.html" target="_blank" rel="noopener noreferrer"><strong>NERDC Curriculum</strong><span>Official Nigerian curriculum documents for checking subject and class alignment.</span></a>' +
      '<a class="tr-source-card" href="https://ng.siyavula.com/read" target="_blank" rel="noopener noreferrer"><strong>Siyavula Nigeria</strong><span>Openly licensed JSS 1–3 Mathematics textbooks; check the licence on each version.</span></a>' +
      '</div>' +
      '<h3>International Open Education Portals</h3>' +
      '<p>Explore additional teaching materials and open textbooks from international providers. These collections may include higher-education content; select materials suitable for your learners and check each item’s licence before copying, adapting or redistributing it.</p>' +
      '<div class="tr-source-grid">' +
      '<a class="tr-source-card" href="https://collection.bccampus.ca/" target="_blank" rel="noopener noreferrer"><strong>BCcampus Open Collection (Canada)</strong><span>Open textbooks, course packs, lesson plans, assessments and teaching materials. Check each item’s Creative Commons licence and attribution requirements.</span></a>' +
      '<a class="tr-source-card" href="https://libretexts.org/" target="_blank" rel="noopener noreferrer"><strong>LibreTexts (United States)</strong><span>Open educational textbooks and learning materials across science, mathematics, humanities and other subjects. The licence is shown on each resource page.</span></a>' +
      '<a class="tr-source-card" href="https://www.oercommons.org/" target="_blank" rel="noopener noreferrer"><strong>OER Commons (International)</strong><span>Searchable teaching and learning resources with item-level usage-rights labels. Check the specific licence before reuse.</span></a>' +
      '<a class="tr-source-card" href="https://open.umn.edu/opentextbooks/" target="_blank" rel="noopener noreferrer"><strong>Open Textbook Library (United States)</strong><span>Open textbooks across many subjects. Review the individual book’s licence and suitability for Nigerian classes.</span></a>' +
      '<a class="tr-source-card" href="https://openstax.org/k12/" target="_blank" rel="noopener noreferrer"><strong>OpenStax K–12 (United States)</strong><span>Free, openly licensed textbooks and standards-aligned secondary learning materials. Check the licence and grade-level fit for each title.</span></a>' +
      '<a class="tr-source-card" href="https://phet.colorado.edu/" target="_blank" rel="noopener noreferrer"><strong>PhET Interactive Simulations (United States)</strong><span>Interactive, research-based Mathematics and Science simulations that help learners explore concepts. Review the licence and attribution requirements for each simulation.</span></a>' +
      '<a class="tr-source-card" href="https://www.khanacademy.org/" target="_blank" rel="noopener noreferrer"><strong>Khan Academy (United States)</strong><span>Free video lessons, practice exercises and learning pathways across Mathematics, Science, computing and other subjects. Content is free to access; check terms before copying or redistributing it.</span></a>' +
      '<a class="tr-source-card" href="https://www.ck12.org/" target="_blank" rel="noopener noreferrer"><strong>CK-12 Foundation (United States)</strong><span>School-level digital textbooks, simulations, practice and adaptive learning materials, especially for STEM. Check the applicable terms and licence before reuse.</span></a>' +
      '<a class="tr-source-card" href="https://www.open.edu/openlearn/" target="_blank" rel="noopener noreferrer"><strong>OpenLearn – The Open University (United Kingdom)</strong><span>Free courses and learning materials across education, science, languages, history and skills. Individual resources may have different reuse permissions.</span></a>' +
      '<a class="tr-source-card" href="https://www.unesco.org/en/open-educational-resources" target="_blank" rel="noopener noreferrer"><strong>UNESCO Open Educational Resources (International)</strong><span>Global OER guidance, initiatives and information supporting open access to quality learning and teaching materials. Use it to discover OER programmes and understand open licensing.</span></a>' +
      '</div></section>';

    const classField = Array.isArray(trOptions.classes) && trOptions.classes.length
      ? '<div class="tr-field"><label for="tr-class">Class</label><select id="tr-class" name="class">' + trOptionsHtml(trOptions.classes,"All classes","") + '</select></div>'
      : "";

    area.innerHTML =
      '<section class="content-page tr-page">' +
      '<div class="tr-heading"><h2>Teacher Resources</h2><p>Browse teaching and learning materials from the TUPS Teacher Resources Library.</p></div>' +
      sourceHubHtml +

      '<form class="tr-filters" id="tr-filter-form">' +
      '<div class="tr-field"><label for="tr-search">Search resources</label><input id="tr-search" name="search" type="search" placeholder="Search title, topic or keyword"></div>' +
      levelField +
      '<div class="tr-field"><label for="tr-subject">Subject</label><select id="tr-subject" name="subject">' + trOptionsHtml(trOptions.subjects,"All subjects","") + '</select></div>' +
      classField +
      '<div class="tr-field"><label for="tr-term">Term</label><select id="tr-term" name="term">' + trOptionsHtml(trOptions.terms,"All terms","") + '</select></div>' +
      '<div class="tr-field"><label for="tr-type">Resource category</label><select id="tr-type" name="type">' + trOptionsHtml(trOptions.categories,"All categories",initialType) + '</select></div>' +
      '<div class="tr-actions"><button class="tr-btn" type="submit">Search</button><button class="tr-btn" type="reset">Clear filters</button></div>' +
      '</form><div class="tr-meta" id="tr-count" aria-live="polite">Loading resources…</div>' +
      '<div class="tr-grid" id="tr-results"><div class="tr-state">Loading resources…</div></div>' +
      '<div class="tr-pagination" id="tr-pagination"></div></section>';

    const form = document.getElementById("tr-filter-form");
    const results = document.getElementById("tr-results");
    const count = document.getElementById("tr-count");
    const pager = document.getElementById("tr-pagination");
    let page = 1;
    let listToken = 0;

    async function loadPage(nextPage) {
      const request = ++listToken;
      page = nextPage;
      const formData = new FormData(form);
      const params = {action:"list",page:String(page),limit:"12"};
      ["search","level","class","subject","term","type"].forEach(function(key) {
        const value = String(formData.get(key) || "").trim();
        if (value) params[key] = value;
      });
      results.innerHTML = '<div class="tr-state">Loading resources…</div>';
      count.textContent = "Loading resources…";
      pager.innerHTML = "";

      try {
        const response = await trJsonp(params);
        if (request !== listToken || token !== trViewToken) return;
        if (!response || !response.success) throw new Error((response && response.error) || "Unable to retrieve resources.");
        const items = Array.isArray(response.items) ? response.items : [];
        count.textContent = response.total + (response.total === 1 ? " resource found" : " resources found");
        results.innerHTML = items.length ? items.map(trCard).join("") :
          '<div class="tr-state"><strong>No published resources found.</strong><br>The library is connected, but there are currently no published resources matching this selection.</div>';

        if (response.page > 1) {
          const previous = document.createElement("button");
          previous.type = "button"; previous.className = "tr-btn"; previous.textContent = "Previous";
          previous.addEventListener("click",function(){loadPage(page-1);});
          pager.appendChild(previous);
        }
        const pageLabel = document.createElement("span");
        pageLabel.textContent = "Page " + response.page;
        pager.appendChild(pageLabel);
        if (response.hasMore) {
          const next = document.createElement("button");
          next.type = "button"; next.className = "tr-btn"; next.textContent = "Next";
          next.addEventListener("click",function(){loadPage(page+1);});
          pager.appendChild(next);
        }
      } catch(error) {
        if (request !== listToken) return;
        results.innerHTML = '<div class="tr-state">' + trEscape(error.message) + '</div>';
        count.textContent = "Unable to load resources";
      }
    }

    form.addEventListener("submit",function(event){event.preventDefault();loadPage(1);});
    form.addEventListener("reset",function(){
      setTimeout(function(){
        const type = document.getElementById("tr-type");
        if (type) type.value = "";
        loadPage(1);
      },0);
    });
    await loadPage(1);
  } catch(error) {
    if (token !== trViewToken) return;
    area.innerHTML = '<section class="content-page tr-page"><div class="tr-heading"><h2>Teacher Resources</h2></div><div class="tr-state" role="alert">' + trEscape(error.message || "The Teacher Resources service is temporarily unavailable.") + '</div></section>';
  }
}
