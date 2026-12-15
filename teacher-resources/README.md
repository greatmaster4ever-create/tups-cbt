# TUPS Teacher Resources

This folder contains the version-controlled source code and technical documentation for the TUPS Teacher Resources module.

## System boundaries

- The existing Teacher Resources Google Spreadsheet remains the live catalogue database.
- Google Apps Script remains the runtime for the backend, discovery engine, source connectors, validation, and scheduled jobs.
- The TUPS website consumes only approved, published resource records.
- This module must remain separate from Jobs & Vacancies, News, School Gist, and TUPS CBT functionality.

## Existing work to preserve

The following components have already been created and must be reviewed and brought under version control before they are replaced or consolidated:

- Teacher Resources backend (v1.0)
- Teacher Resources catalogue setup
- Source Verification and Discovery Log setup
- Multi-source framework (v1.0)
- FME eLearn importer (V5; 20 imported records remain Draft)
- LibreTexts connector diagnostic (V1)
- BCcampus connector diagnostic (V1)

The existing catalogue includes 47 subject entries and the existing resource records. Do not recreate, clear, or migrate the spreadsheet.

## Source policy

- Discovery is separate from publication.
- Newly discovered records enter as Draft.
- Verify source access, resource URL, curriculum relevance, quality, and item-level licence before publication.
- Do not bypass access controls, anti-bot protections, or provider restrictions.
- Do not download, copy, or rehost third-party materials without the necessary permission.
- TUPS Teacher Resources must remain free to teachers; provider terms must still be compatible with the website's operating model.

## Planned code layout

- `backend/` — stable Apps Script API and spreadsheet operations
- `discovery/` — scheduling, queue processing, deduplication, and validation
- `connectors/` — independent provider connectors
- `diagnostics/` — read-only provider and API diagnostics
- `documentation/` — deployment, permissions, and operating procedures

## Security and deployment

- Never commit passwords, OAuth tokens, API keys, Script Properties, or private admin keys.
- Keep deployment credentials and secrets in Google Apps Script Properties or an appropriate secret store.
- Do not deploy changes to the live Apps Script project until the current project has been backed up, reconciled with these files, and tested.
- Do not modify the existing spreadsheet schema or data as part of repository setup.

## Current status

Repository structure setup only. The live Apps Script project and Google Spreadsheet have not been changed by this README.
