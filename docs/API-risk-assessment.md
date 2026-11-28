# API Risk Assessment – EventEtt

## 1. Purpose

The purpose of this document is to identify and classify potential risks related to the external API integration in EventEtt.

The risk assessment helps the team identify possible consequences, security vulnerabilities, necessary tests and areas that require human review before release.

## 2. Risk Classification

API changes are classified into three risk levels:

| Risk Level | Description |
|------------|-------------|
| 🟢 Green | Low risk. Changes have limited impact on the application. |
| 🟡 Yellow | Medium risk. Changes may affect functionality and require additional testing. |
| 🔴 Red | High risk. Changes may affect core functionality, security or data integrity and require careful human review. |

## 3. API Risk Assessment

### Risk 1 – Incorrect API Data

**Risk Level:** 🟢 Green

**Possible Consequences:**
- Event information may be displayed incorrectly.
- Missing information may affect the user experience.
- Incorrect data may appear in event cards or details.

**Potential Vulnerabilities:**
- Unexpected or missing API properties may cause application errors.
- External API data may not always have the expected format.

**Necessary Tests:**
- Verify that event titles, dates, categories and locations are displayed correctly.
- Test events with missing or incomplete information.
- Verify that API data is handled correctly.

**Human Review:**
- Review how API data is mapped and displayed in the frontend.
- Verify that unexpected values do not break the application.

### Risk 2 – API Error Handling

**Risk Level:** 🟡 Yellow

**Possible Consequences:**
- Users may not receive appropriate feedback when the API fails.
- Events may fail to load.
- The application may display an incorrect state.

**Potential Vulnerabilities:**
- Unexpected API responses may cause application errors.
- Technical error details could accidentally be exposed to users.

**Necessary Tests:**
- Test HTTP error responses.
- Test network failures.
- Test empty API responses.
- Verify loading, empty, success and error states.
- Verify that the application handles errors without crashing.

**Human Review:**
- Review error handling and status code checks.
- Ensure that sensitive technical information is not exposed.

### Risk 3 – External API Availability

**Risk Level:** 🟡 Yellow

**Possible Consequences:**
- Parts of the event list may become unavailable if the external API is down.
- Users may be unable to browse last chance events.

**Potential Vulnerabilities:**
- The application may not handle unavailable external services correctly.
- Repeated failed requests may affect the user experience.

**Necessary Tests:**
- Simulate an unavailable API.
- Verify that an appropriate error message is displayed.
- Test the retry functionality if available.

**Human Review:**
- Review how the application handles unavailable external services.
- Verify that users receive clear feedback.

### Risk 4 – API Security and Data Handling

**Risk Level:** 🔴 Red

**Possible Consequences:**
- Untrusted API data could affect the application.
- Incorrect handling of external data could introduce security problems.
- Sensitive information could accidentally be exposed.

**Potential Vulnerabilities:**
- Unsafe insertion of external API data into the DOM.
- Improper handling of unexpected input.
- Exposure of sensitive information in error messages or logs.

**Necessary Tests:**
- Verify that external data is safely handled.
- Test that user-provided and API-provided text cannot inject unwanted HTML or scripts.
- Check that sensitive information is not exposed.
- Review DOM manipulation and data validation.

**Human Review:**
- Review how external API data is inserted into the DOM.
- Check the use of safe DOM methods such as createElement and textContent.
- Review potential security issues before release.

## 4. API Change Risk Assessment

The risk level must be justified based on the potential impact of the change.
API requests, data mapping and user data handling are normally considered at least medium risk (yellow), since errors may affect multiple parts of the user flow.
Document the following for each API change:
- Risk level and justification for the classification.
- Possible consequences if something goes wrong.
- Uncertainties and potential vulnerabilities.
- Necessary tests before release.
- Which parts require special human review.

## 5. Review Before Release

Before an API change is released:

- The risk level has been assigned and justified.
- Possible consequences have been assessed.
- Potential vulnerabilities have been reviewed.
- Necessary tests have been completed.
- Human review has been performed where required.
- The risk assessment has been documented.

## 6. Conclusion

Each API-related Pull Request (PR) must be classified as green, yellow or red before release.

All API changes must be assessed before release.

Low-risk changes may require basic testing, while medium- and high-risk changes require more extensive testing and human review.

The team is responsible for verifying suggestions and making the final decisions regarding API risks and release readiness.
