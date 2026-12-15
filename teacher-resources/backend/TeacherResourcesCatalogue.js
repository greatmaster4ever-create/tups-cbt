/* =========================================================
   TUPS TEACHER RESOURCES
   FULL CATALOGUE FOUNDATION
   Version 1.0

   PURPOSE
   - Seeds the complete Nursery, Primary, JSS and SSS catalogue.
   - Adds international-resource metadata fields.
   - Creates a source registry and automation settings.
   - Safe to run more than once: adds missing rows/columns only.
   - Does NOT delete, clear, or overwrite existing resource records.

   IMPORTANT
   Run this from the spreadsheet-bound Apps Script project
   connected to the TUPS Teacher Resources spreadsheet.
========================================================= */

const TR_CATALOGUE_SETUP = {
  RESOURCE_SHEET: "Resources",
  SUBJECTS_SHEET: "Subjects",
  CLASSES_SHEET: "Classes",
  CATEGORIES_SHEET: "Categories",
  SETTINGS_SHEET: "Settings",
  SOURCES_SHEET: "Sources",

  RESOURCE_HEADERS: [
    "Resource ID",
    "Title",
    "Education Level",
    "Class",
    "Subject",
    "Term",
    "Resource Type",
    "Topic",
    "Description",
    "File Name",
    "File URL",
    "Status",
    "Date Added",
    "Last Updated",
    "Source",
    "Contributor",
    "Copyright / Licence",
    "Featured",
    "Thumbnail URL",
    "Country of Origin",
    "Curriculum",
    "Original Grade / Class",
    "Nigerian Class Mapping",
    "Language",
    "Source Website",
    "Source Licence URL",
    "Licence Status",
    "Access Type",
    "Discovery Method",
    "Last Checked",
    "Content Fingerprint",
    "Quality Review",
    "Review Notes"
  ],

  SUBJECTS: [
    ["Literacy", "Nursery", "NUR-LIT"],
    ["Numeracy", "Nursery", "NUR-NUM"],
    ["Phonics", "Nursery", "NUR-PHO"],
    ["Basic Science and Discovery", "Nursery", "NUR-BSD"],
    ["Social Habits", "Nursery", "NUR-SH"],
    ["Creative Arts", "Nursery", "NUR-CA"],
    ["Rhymes and Songs", "Nursery", "NUR-RS"],

    ["English Studies", "Primary", "PRI-ENG"],
    ["Mathematics", "Primary", "PRI-MTH"],
    ["Basic Science and Technology", "Primary", "PRI-BST"],
    ["National Values Education", "Primary", "PRI-NVE"],
    ["Social Studies", "Primary", "PRI-SS"],
    ["Computer Studies / ICT", "Primary", "PRI-ICT"],
    ["Civic Education", "Primary", "PRI-CE"],
    ["CRS", "Primary", "PRI-CRS"],
    ["Islamic Studies", "Primary", "PRI-IS"],
    ["Cultural and Creative Arts", "Primary", "PRI-CCA"],
    ["Physical and Health Education", "Primary", "PRI-PHE"],

    ["English Language", "JSS", "JSS-ENG"],
    ["Mathematics", "JSS", "JSS-MTH"],
    ["Basic Science", "JSS", "JSS-BSC"],
    ["Basic Technology", "JSS", "JSS-BT"],
    ["Social Studies", "JSS", "JSS-SS"],
    ["Civic Education", "JSS", "JSS-CE"],
    ["Business Studies", "JSS", "JSS-BUS"],
    ["Computer Studies / ICT", "JSS", "JSS-ICT"],
    ["Agricultural Science", "JSS", "JSS-AGR"],
    ["Home Economics", "JSS", "JSS-HE"],
    ["CRS", "JSS", "JSS-CRS"],
    ["IRS", "JSS", "JSS-IRS"],
    ["Physical and Health Education", "JSS", "JSS-PHE"],

    ["English Language", "SSS", "SSS-ENG"],
    ["Mathematics", "SSS", "SSS-MTH"],
    ["Biology", "SSS", "SSS-BIO"],
    ["Chemistry", "SSS", "SSS-CHE"],
    ["Physics", "SSS", "SSS-PHY"],
    ["Economics", "SSS", "SSS-ECO"],
    ["Government", "SSS", "SSS-GOV"],
    ["Geography", "SSS", "SSS-GEO"],
    ["Literature-in-English", "SSS", "SSS-LIT"],
    ["Commerce", "SSS", "SSS-COM"],
    ["Financial Accounting", "SSS", "SSS-FA"],
    ["Agricultural Science", "SSS", "SSS-AGR"],
    ["Computer Studies / ICT", "SSS", "SSS-ICT"],
    ["Civic Education", "SSS", "SSS-CE"],
    ["CRS", "SSS", "SSS-CRS"],
    ["IRS", "SSS", "SSS-IRS"]
  ],

  CLASSES: [
    ["Nursery 1", "Nursery", 1],
    ["Nursery 2", "Nursery", 2],
    ["Nursery 3", "Nursery", 3],
    ["Primary 1", "Primary", 1],
    ["Primary 2", "Primary", 2],
    ["Primary 3", "Primary", 3],
    ["Primary 4", "Primary", 4],
    ["Primary 5", "Primary", 5],
    ["Primary 6", "Primary", 6],
    ["JSS 1", "JSS", 1],
    ["JSS 2", "JSS", 2],
    ["JSS 3", "JSS", 3],
    ["SSS 1", "SSS", 1],
    ["SSS 2", "SSS", 2],
    ["SSS 3", "SSS", 3]
  ],

  CATEGORIES: [
    ["Lesson Notes", 1],
    ["Schemes of Work", 2],
    ["Examination Questions and Answers", 3],
    ["Teaching Materials", 4],
    ["Worksheets", 5]
  ],

  SOURCES: [
    ["Federal Ministry of Education eLearn", "Nigeria", "Nigerian curriculum", "https://elearn.education.gov.ng/", "Official website discovery; connector to be verified", "Research", "Check each item's reuse terms and source conditions", "Local priority source; do not assume a public API exists."],
    ["NERDC", "Nigeria", "Nigerian curriculum", "https://nerdc.gov.ng/", "Official curriculum/document discovery", "Research", "Check publication terms and access restrictions", "Use as curriculum alignment reference; not assumed to be an open resource feed."],
    ["OER Commons", "International", "Multiple curricula", "https://www.oercommons.org/", "Repository search; production API to be verified", "Research", "Verify the individual resource licence", "Do not rely on an unverified staging API."],
    ["CK-12", "United States", "US and international K-12", "https://www.ck12.org/", "Website discovery; connector to be verified", "Research", "Verify terms for each resource and intended use", "Potential source for STEM and other school subjects."],
    ["OpenStax", "United States", "US and international", "https://openstax.org/", "Official catalogue discovery; connector to be verified", "Research", "Record exact licence; observe attribution and NC/SA conditions where applicable", "Potentially useful for secondary-level subjects."],
    ["PhET Interactive Simulations", "United States", "International science and mathematics", "https://phet.colorado.edu/", "Official catalogue discovery; connector to be verified", "Research", "Verify applicable simulation and website licence", "Useful interactive science and mathematics materials."],
    ["Khan Academy", "United States", "International; varies by course", "https://www.khanacademy.org/", "Website discovery; connector to be verified", "Research", "Link only unless reuse rights are clearly granted", "Useful as an external learning destination; do not copy or redistribute content without permission."]
  ],

  SETTINGS: [
    ["CATALOGUE_VERSION", "1.0", "Version of the catalogue structure."],
    ["DEFAULT_COUNTRY", "Nigeria", "Default country context for locally sourced materials."],
    ["DEFAULT_LANGUAGE", "English", "Default resource language; individual resources may differ."],
    ["DEFAULT_RESOURCE_STATUS", "Draft", "Newly discovered resources must remain Draft until reviewed."],
    ["AUTO_DISCOVERY_ENABLED", "FALSE", "Keep disabled until at least one production connector is verified and tested."],
    ["PUBLISH_REQUIRES_LICENCE_REVIEW", "TRUE", "Do not publish until source and licence/access conditions are checked."],
    ["PUBLISH_REQUIRES_QUALITY_REVIEW", "TRUE", "Do not publish until curriculum suitability and quality are checked."],
    ["DEFAULT_PAGE_SIZE", "12", "Public catalogue default page size."],
    ["MAX_PAGE_SIZE", "50", "Maximum public catalogue page size."],
    ["DISCOVERY_FREQUENCY_HOURS", "24", "Target interval after automated discovery is enabled."]
  ]
};


/**
 * MAIN SETUP
 * Run this function once. It is safe to run again.
 */
function setupTeacherResourcesFullCatalogue() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error("No active spreadsheet. Open the Teacher Resources spreadsheet and run this from its bound Apps Script project.");
  }

  const report = [];

  ensureCatalogueSheet_(ss, TR_CATALOGUE_SETUP.RESOURCE_SHEET,
    TR_CATALOGUE_SETUP.RESOURCE_HEADERS);
  report.push("Resources: checked all existing and international metadata columns.");

  const subjects = [["Subject", "Education Level", "Subject Code", "Status"]];
  TR_CATALOGUE_SETUP.SUBJECTS.forEach(function(item) {
    subjects.push([item[0], item[1], item[2], "Active"]);
  });
  upsertCatalogueRows_(ss, TR_CATALOGUE_SETUP.SUBJECTS_SHEET, subjects, [0, 1]);
  report.push("Subjects: " + TR_CATALOGUE_SETUP.SUBJECTS.length + " subject-level entries.");

  const classes = [["Class", "Education Level", "Sequence", "Status"]];
  TR_CATALOGUE_SETUP.CLASSES.forEach(function(item) {
    classes.push([item[0], item[1], item[2], "Active"]);
  });
  upsertCatalogueRows_(ss, TR_CATALOGUE_SETUP.CLASSES_SHEET, classes, [0]);
  report.push("Classes: " + TR_CATALOGUE_SETUP.CLASSES.length + " class entries.");

  const categories = [["Category", "Display Order", "Status"]];
  TR_CATALOGUE_SETUP.CATEGORIES.forEach(function(item) {
    categories.push([item[0], item[1], "Active"]);
  });
  upsertCatalogueRows_(ss, TR_CATALOGUE_SETUP.CATEGORIES_SHEET, categories, [0]);
  report.push("Categories: " + TR_CATALOGUE_SETUP.CATEGORIES.length + " resource categories.");

  const settings = [["Setting", "Value", "Description"]];
  TR_CATALOGUE_SETUP.SETTINGS.forEach(function(item) {
    settings.push(item);
  });
  upsertCatalogueRows_(ss, TR_CATALOGUE_SETUP.SETTINGS_SHEET, settings, [0]);
  report.push("Settings: automation and publishing safeguards configured.");

  const sources = [["Source / Provider", "Country", "Curriculum Coverage", "Website",
    "Discovery Method", "Connector Status", "Licence / Access Policy", "Notes"]];
  TR_CATALOGUE_SETUP.SOURCES.forEach(function(item) {
    sources.push(item);
  });
  upsertCatalogueRows_(ss, TR_CATALOGUE_SETUP.SOURCES_SHEET, sources, [0]);
  report.push("Sources: " + TR_CATALOGUE_SETUP.SOURCES.length + " source candidates registered for verification.");

  SpreadsheetApp.flush();

  const message = "Teacher Resources catalogue setup completed.\n\n" +
    report.join("\n") +
    "\n\nExisting resource records were not deleted or overwritten." +
    "\nAutomated discovery remains disabled until source connectors are verified.";
  Logger.log(message);
  SpreadsheetApp.getUi().alert(message);
}


/**
 * Create a sheet if missing and append any missing header columns.
 * Existing column order and data are preserved.
 */
function ensureCatalogueSheet_(ss, sheetName, requiredHeaders) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName);

  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const currentHeaders = sheet.getRange(1, 1, 1, lastColumn)
    .getDisplayValues()[0]
    .map(function(value) { return String(value).trim(); });

  if (!currentHeaders.some(Boolean)) {
    sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
  } else {
    requiredHeaders.forEach(function(header) {
      if (currentHeaders.indexOf(header) === -1) {
        const nextColumn = sheet.getLastColumn() + 1;
        sheet.getRange(1, nextColumn).setValue(header);
      }
    });
  }

  styleCatalogueHeader_(sheet);
}


/**
 * Upsert rows using one or more key-column indexes.
 * Header row is updated to the required schema without deleting other columns.
 * Existing matching rows are left untouched; only missing catalogue entries
 * are appended. Column indexes refer to the supplied schema.
 */
function upsertCatalogueRows_(ss, sheetName, requiredData, keyIndexes) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) sheet = ss.insertSheet(sheetName);

  const requiredHeaders = requiredData[0];
  ensureCatalogueSheet_(ss, sheetName, requiredHeaders);

  const lastRow = sheet.getLastRow();
  const lastColumn = sheet.getLastColumn();
  const existingHeaders = sheet.getRange(1, 1, 1, lastColumn)
    .getDisplayValues()[0]
    .map(function(value) { return String(value).trim(); });

  const keyColumns = keyIndexes.map(function(index) {
    const header = requiredHeaders[index];
    return existingHeaders.indexOf(header);
  });

  const existingKeys = new Set();
  if (lastRow >= 2) {
    const existingValues = sheet.getRange(2, 1, lastRow - 1, lastColumn).getValues();
    existingValues.forEach(function(row) {
      const keyParts = keyColumns.map(function(column) {
        return column >= 0 ? String(row[column] || "").trim().toLowerCase() : "";
      });
      if (keyParts.some(Boolean)) existingKeys.add(keyParts.join("||"));
    });
  }

  const missingRows = [];
  for (let i = 1; i < requiredData.length; i++) {
    const sourceRow = requiredData[i];
    const key = keyIndexes.map(function(index) {
      return String(sourceRow[index] || "").trim().toLowerCase();
    }).join("||");

    if (!existingKeys.has(key)) {
      const row = new Array(lastColumn).fill("");
      sourceRow.forEach(function(value, sourceIndex) {
        const destinationColumn = existingHeaders.indexOf(requiredHeaders[sourceIndex]);
        if (destinationColumn >= 0) row[destinationColumn] = value;
      });
      missingRows.push(row);
      existingKeys.add(key);
    }
  }

  if (missingRows.length) {
    sheet.getRange(sheet.getLastRow() + 1, 1, missingRows.length, lastColumn)
      .setValues(missingRows);
  }

  styleCatalogueHeader_(sheet);
}


/**
 * Apply consistent, minimal header formatting.
 */
function styleCatalogueHeader_(sheet) {
  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  sheet.getRange(1, 1, 1, lastColumn)
    .setFontWeight("bold")
    .setFontColor("#FFFFFF")
    .setBackground("#172554")
    .setWrap(true);
  sheet.setFrozenRows(1);
}
