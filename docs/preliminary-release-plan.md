# Preliminary Release Plan – EventEtt

## 1. Purpose

The purpose of this release plan is to prioritize the remaining work and define clear release criteria for EventEtt.

## 2. Remaining Work – Prioritization

### Must Be Completed

Tasks that are required to meet the mandatory project requirements and must be completed before release:

- Complete and test the event registration flow.
- Ensure that event search and category filtering work correctly.
- Ensure that all required event information is displayed.
- Ensure that the database follows Third Normal Form (3NF).
- Create reproducible database scripts for schema and test data.
- Complete required Git and Pull Request reviews.
- Complete last Sprint.
- Complete accessibility testing.
- Test the website on different screen sizes and browsers.
- Complete README.
- Create candidate branch.
- Classify API changes by risk level (green, yellow, red)
- Document possible consequences of API changes.
- Identify potential security vulnerabilities and parts of the API changes require special human review.
- Document the risk assessment in the docs folder and README.

### Should Be Completed

Tasks that improve quality, usability and reliability and should be completed if time allows.

- Review code structure and remove unnecessary code.
- Clear form response on close
- Risk classification of API change
- Contact form

### Can Be Moved to the Backlog

Tasks that are not necessary for the initial release and can be developed later.

- Header update
- Add additional search and filtering options.
- Add new features beyond the mandatory requirements.
- Add further animations and visual effects.
- Make additional design improvements.
- Implement optional functionality to improve the user experience.

## 3. Release Criteria

EventEtt is considered ready for release when the following criteria are met:

### Core Functionality
- Core user flow works, from browsing events to completing a registration.
- Event details are displayed correctly.
- Search and category filtering return correct results.
- Empty states and user feedback work as expected.

### Database
- Database can be recreated using the provided SQL scripts.
- Database follows Third Normal Form (3NF).
- Required JOIN, GROUP BY, VIEW, stored procedure and TRIGGER are implemented and tested.
- Database test cases are documented.

### API
- API integration works as expected.
- API error paths are tested.
- Loading, empty, success and error states work correctly.
- Endpoint, HTTP method and expected response are documented.

### Code Quality and Git
- Critical bugs are resolved.
- Critical Pull Request comments are resolved.
- Pull Requests have been reviewed by another team member.
- AI-assisted code reviews are documented.
- No direct changes have been made to main outside the agreed workflow.

### Accessibility and Documentation
- Accessibility check is completed.
- Keyboard navigation and visible focus indicators work.
- Responsive design is tested.
- README is up to date.
- Required project documentation is completed.

### Project Delivery
- Sprint activities are documented.
- Individual reflections are completed.
- All mandatory project requirements are fulfilled.

### API Risk Assessment
- API changes are classified as green, yellow or red.
- Possible consequences and vulnerabilities are documented.
- Necessary tests have been performed.
- Areas requiring human review have been identified.
- Risk assessment is documented in the docs folder and README.

## 4. Release Decision

The team will review the release criteria together before delivery.

EventEtt is ready for release when all mandatory requirements are completed, tested and documented.

Any remaining tasks that are not essential to the initial release can be moved to the backlog.
