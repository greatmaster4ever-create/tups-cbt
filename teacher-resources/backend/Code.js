
/**
 * TUPS TEACHER RESOURCES DATABASE
 * Initial database setup
 *
 * Creates:
 * 1. Resources
 * 2. Subjects
 * 3. Classes
 * 4. Categories
 * 5. Settings
 *
 * This script is independent of Jobs & Vacancies.
 */

const TUPS_RESOURCE_DB = {
  sheets: {
    resources: 'Resources',
    subjects: 'Subjects',
    classes: 'Classes',
    categories: 'Categories',
    settings: 'Settings'
  }
};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('TUPS Resources')
    .addItem('Set Up Database', 'setupTeacherResourcesDatabase')
    .addToUi();
}

function setupTeacherResourcesDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  createSheet_(ss, 'Resources', [
    'Resource ID',
    'Title',
    'Education Level',
    'Class',
    'Subject',
    'Term',
    'Resource Type',
    'Topic',
    'Description',
    'File Name',
    'File URL',
    'Status',
    'Date Added',
    'Last Updated',
    'Source',
    'Contributor',
    'Copyright / Licence',
    'Featured'
  ]);

  createSheet_(ss, 'Subjects', [
    'Education Level',
    'Subject',
    'Active'
  ]);

  createSheet_(ss, 'Classes', [
    'Education Level',
    'Class',
    'Active'
  ]);

  createSheet_(ss, 'Categories', [
    'Resource Type',
    'Description',
    'Active'
  ]);

  createSheet_(ss, 'Settings', [
    'Setting',
    'Value',
    'Description'
  ]);

  populateSubjects_();
  populateClasses_();
  populateCategories_();
  populateSettings_();

  applyResourceValidations_();
  formatAllSheets_();

  SpreadsheetApp.getUi().alert(
    'TUPS Teacher Resources Database has been set up successfully.'
  );
}

function createSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);

  if (!sheet) {
    sheet = ss.insertSheet(name);
  }

  // Do not overwrite an existing worksheet.
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
}

function populateSubjects_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('Subjects');

  if (sheet.getLastRow() > 1) return;

  const subjects = [];

  const add = (level, names) => {
    names.forEach(name => subjects.push([level, name, true]));
  };

  add('Nursery', [
    'Literacy',
    'Numeracy',
    'Phonics',
    'Basic Science and Discovery',
    'Social Habits',
    'Creative Arts',
    'Rhymes and Songs'
  ]);

  add('Primary', [
    'English Studies',
    'Mathematics',
    'Basic Science and Technology',
    'National Values Education',
    'Social Studies',
    'Computer Studies / ICT',
    'Civic Education',
    'Christian Religious Studies (CRS)',
    'Islamic Studies',
    'Cultural and Creative Arts',
    'Physical and Health Education'
  ]);

  add('JSS', [
    'English Language',
    'Mathematics',
    'Basic Science',
    'Basic Technology',
    'Social Studies',
    'Civic Education',
    'Business Studies',
    'Computer Studies / ICT',
    'Agricultural Science',
    'Home Economics',
    'Christian Religious Studies (CRS)',
    'Islamic Religious Studies (IRS)',
    'Physical and Health Education'
  ]);

  add('SSS', [
    'English Language',
    'Mathematics',
    'Biology',
    'Chemistry',
    'Physics',
    'Economics',
    'Government',
    'Geography',
    'Literature-in-English',
    'Commerce',
    'Financial Accounting',
    'Agricultural Science',
    'Computer Studies / ICT',
    'Civic Education',
    'Christian Religious Studies (CRS)',
    'Islamic Religious Studies (IRS)'
  ]);

  if (subjects.length) {
    sheet.getRange(2, 1, subjects.length, 3)
      .setValues(subjects);
  }
}

function populateClasses_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('Classes');

  if (sheet.getLastRow() > 1) return;

  const classes = [];

  ['Nursery 1', 'Nursery 2', 'Nursery 3'].forEach(c =>
    classes.push(['Nursery', c, true])
  );

  for (let i = 1; i <= 6; i++) {
    classes.push(['Primary', 'Primary ' + i, true]);
  }

  for (let i = 1; i <= 3; i++) {
    classes.push(['JSS', 'JSS ' + i, true]);
    classes.push(['SSS', 'SSS ' + i, true]);
  }

  sheet.getRange(2, 1, classes.length, 3).setValues(classes);
}

function populateCategories_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('Categories');

  if (sheet.getLastRow() > 1) return;

  const categories = [
    ['Lesson Notes', 'Structured lesson content for classroom teaching.', true],
    ['Schemes of Work', 'Termly or yearly teaching plans.', true],
    ['Examination Questions and Answers', 'Tests, examinations and marking guides.', true],
    ['Teaching Materials', 'Presentation slides, charts and teaching aids.', true],
    ['Worksheets', 'Class exercises, practice sheets and activities.', true]
  ];

  sheet.getRange(2, 1, categories.length, 3)
    .setValues(categories);
}

function populateSettings_() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('Settings');

  if (sheet.getLastRow() > 1) return;

  const settings = [
    ['Library Name', 'TUPS Teacher Resources Library', 'Public library name'],
    ['Default Status', 'Draft', 'New resources should initially be drafts'],
    ['Default Page Size', '12', 'Number of resources displayed per page'],
    ['Public Access', 'Published only', 'Only published resources should appear publicly'],
    ['Database Version', '1.0', 'Initial database structure version']
  ];

  sheet.getRange(2, 1, settings.length, 3)
    .setValues(settings);
}

function applyResourceValidations_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const resources = ss.getSheetByName('Resources');

  const levels = ['Nursery', 'Primary', 'JSS', 'SSS'];
  const terms = ['First Term', 'Second Term', 'Third Term'];
  const statuses = ['Draft', 'Published', 'Archived'];

  const levelRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(levels, true)
    .setAllowInvalid(false)
    .build();

  const termRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(terms, true)
    .setAllowInvalid(false)
    .build();

  const statusRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(statuses, true)
    .setAllowInvalid(false)
    .build();

  const featuredRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Yes', 'No'], true)
    .setAllowInvalid(false)
    .build();

  resources.getRange('C2:C1000').setDataValidation(levelRule);
  resources.getRange('F2:F1000').setDataValidation(termRule);
  resources.getRange('L2:L1000').setDataValidation(statusRule);
  resources.getRange('R2:R1000').setDataValidation(featuredRule);
}

function formatAllSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  Object.values(TUPS_RESOURCE_DB.sheets).forEach(name => {
    const sheet = ss.getSheetByName(name);
    if (!sheet) return;

    const lastColumn = sheet.getLastColumn();

    sheet.setFrozenRows(1);

    if (lastColumn > 0) {
      const header = sheet.getRange(1, 1, 1, lastColumn);
      header
        .setFontWeight('bold')
        .setWrap(true)
        .setBackground('#172554')
        .setFontColor('#ffffff');

      sheet.autoResizeColumns(1, lastColumn);
    }

    sheet.setRowHeight(1, 36);
  });

  const resources = ss.getSheetByName('Resources');
  resources.setColumnWidth(2, 240);
  resources.setColumnWidth(9, 300);
  resources.setColumnWidth(11, 280);

  const subjects = ss.getSheetByName('Subjects');
  subjects.setColumnWidth(2, 260);

  const categories = ss.getSheetByName('Categories');
  categories.setColumnWidth(2, 340);
}
