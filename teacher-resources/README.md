# TUPS Teacher Resources

This directory holds the version-controlled Apps Script source and operating documentation for the TUPS Teacher Resources module.

## Purpose and system boundary

Teacher Resources is a separate TUPS website module. Its current catalogue database is a Google Spreadsheet, and its backend runtime is Google Apps Script.

Keep this module functionally separate from Jobs & Vacancies, News, School Gist, and TUPS CBT. Do not move or copy their data into this module, and do not change their website or Supabase functionality while maintaining Teacher Resources.

The website-facing integration must expose only resources approved for public display. In the current Apps Script backend, public listing filters records to `Status = Published`.

## Current repository layout

```text
teacher-resources/
├── README.md
├── MAINTENANCE.md
├── backend/
│   ├── appsscript.json
│   ├── Code.js
│   ├── SourceVerification.js
│   ├── TeacherResourcesBackend.js
│   └── TeacherResourcesCatalogue.js
└── research/
    ├── TUPS_BCcampus_Connector_Diagnostic_v1.js
    ├── TUPS_FME_CardStructure_Inspector.js
    ├── TUPS_FME_Connector_Test.js
    ├── TUPS_FME_Resource_Importer_v1.js
    ├── TUPS_FME_Resource_Importer_v2.js
    ├── TUPS_FME_Resource_Importer_v3.js
    ├── TUPS_FME_Resource_Importer_v4.js
    ├── TUPS_FME_Resource_Importer_v5.js
    └── TUPS_Multi_Source_Teacher_Resources_Framework_v1.js
```

- `backend/` contains the five Apps Script files currently selected as the maintained backend/catalogue foundation.
- `research/` contains diagnostics, connector experiments, and versioned importer/framework work. These are reference and development files; they are not automatically active production code.
- The Apps Script project binding file `.clasp.json` is deliberately excluded because it identifies a specific Apps Script project. Do not add it to Git.
- No website frontend source was included in this backend backup, so frontend integration details must be confirmed against the actual website code before changing the API contract.

## Backend responsibilities

### Public GET API

`TeacherResourcesBackend.js` implements `doGet(e)`:

- No action, or `action=list`, returns a paginated list of published resources.
- `action=options` returns subject, class, category, and term options.
- List filters include `search`, `level`, `class`, `subject`, `term`, and `type`.
- Default page size is 12; maximum page size is 50.
- The response is JSON.

Important: the current `doGet` calls `ensureResourceHeaders_()`. That helper appends missing header columns to the Resources sheet. Therefore, a GET request can change the sheet's header structure if required columns are missing. Do not treat the endpoint as strictly read-only until the headers have been checked.

### Admin POST API

`doPost(e)` supports these actions:

- `add` — creates a resource with status `Draft`.
- `update` — updates editable resource fields.
- `status` — changes a resource to `Draft`, `Published`, or `Archived`.

Requests are checked against the Apps Script Script Property named `TUPS_RESOURCES_ADMIN_KEY`. The secret itself must never be stored in this repository, website source, a spreadsheet cell, or a public URL.

The backend validates document and thumbnail URLs as HTTP/HTTPS URLs. It does not, by itself, implement a full licence or quality-review approval workflow before a status is changed to Published. Human review and the source-verification policy remain essential.

### Spreadsheet setup and catalogue

- `Code.js` contains the original database setup routine and the initial Resources, Subjects, Classes, Categories, and Settings layouts.
- `TeacherResourcesCatalogue.js` contains the expanded catalogue foundation, including Nigerian education levels, subjects, classes, categories, source registry, and publishing/discovery settings. Its setup routine adds missing headers and missing catalogue rows rather than clearing existing resource records.
- `SourceVerification.js` creates/updates the Source Verification and Discovery Log sheets. Its current configuration explicitly keeps automated discovery and auto-publication disabled. Its readiness run records that approval is required; it does not fetch or scrape provider websites.

These setup scripts are not interchangeable. Their historical sheet layouts differ. Review `MAINTENANCE.md` before running any setup function against the live spreadsheet.

## Content and source safeguards

1. Discovery and publication are separate operations.
2. Newly added backend records start as Draft.
3. Review source access, item-level licence, attribution requirements, curriculum relevance, quality, and the intended use on the TUPS website before publication.
4. Do not bypass logins, access controls, anti-bot protections, or provider restrictions.
5. Do not copy, download, embed, or rehost third-party content unless the relevant rights and terms permit that use.
6. Do not assume that a publicly accessible page or a link is permission to scrape or redistribute its content.
7. Keep automated discovery and auto-publication disabled unless a source-specific method has been approved, implemented, and tested.

## Security

- Never commit admin keys, passwords, OAuth tokens, access tokens, private keys, or Script Properties.
- Keep the admin key in Apps Script Script Properties under `TUPS_RESOURCES_ADMIN_KEY`.
- Keep `.clasp.json` out of Git.
- Do not place secrets in browser JavaScript or website configuration that is delivered to visitors.
- Review every staged change before committing it.

## Current backup status

The backend and research source files were committed to the `main` branch of the TUPS repository. This repository backup does not itself deploy code to Apps Script, change a Google Spreadsheet, or publish website changes.

For operational steps and cautions, see [MAINTENANCE.md](./MAINTENANCE.md).
