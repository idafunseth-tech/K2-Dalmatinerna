 [Svenska](README_sv.md)

# eventEtt

**Last updated:** `📆 2026-11-30`\
**Created:** `📆 2026-10-05`\
**Author:** [`idafunseth-tech`](https://github.com/idafunseth-tech), [`JohannesTallberg`](https://github.com/JohannesTallberg), [`iapostolaki`](https://github.com/iapostolaki)

## Project Overview

eventEtt is an event platform where users can explore events, search and filter activities by category, and view event information.

The project uses HTML, CSS and JavaScript for the frontend, an external API provided by the instructor for event data, and a Microsoft SQL Server database.

## Technologies Used

- HTML
- CSS
- JavaScript
- External API (provided by the instructor)
- Microsoft SQL Server
- SQL Server Management Studio (SSMS)
- Visual Studio Code
- Git and GitHub

## Getting Started

### 1. Clone the Repository

Clone the project from GitHub:
```bash
git clone -b release-v1.0 https://github.com/idafunseth-tech/K2-Dalmatinerna.git
```
Open the downloaded project folder in Visual Studio Code.

### 2. Clone the API Repository

Before starting eventEtt, you must first clone the external API repository provided for the project.

Open a terminal and run:

```bash
git clone https://github.com/m-lindberg/eventflow-api.git
```
### Start the External API

The external API is provided by the instructor and must be running before using the application.

Open a terminal and run:

```bash
dotnet run --urls http://localhost:5043
```
Make sure the API is available before starting the frontend.

### 3. Start the Frontend

The frontend consists of:

- `index.html`
- `style.css`
- `app.js`

To start the frontend:

1. Open the project folder in Visual Studio Code.
2. Open `index.html`.
3. Start the application using Live Server.
4. The application will open in your browser.

## Database Setup

eventEtt includes a relational SQL Server database called `EventDB`.

### Requirements

- Microsoft SQL Server
- SQL Server Management Studio (SSMS)

### Recreate the Database

1. Open SQL Server Management Studio.
2. Connect to your local SQL Server instance.
3. Open `Schema.sql` from the database folder.
4. Execute the script to create the `EventDB` database and its tables.
5. Open and execute `02-data.sql` to insert the sample data.
6. Execute `01-views.sql`, `store procedure.sql` and `triggers.sql` to create views, stored procedures and triggers.
7.  Use `views-tests.sql`, `store-procedure-tests.sql`, `trigger-tests.sql` and `01-Queries.sql` to test the database queries, views, stored procedures and triggers.

### Database Tables

The database contains the following tables:

- `Person` – Stores information about people making bookings.
- `Category` – Stores event categories.
- `Organizer` – Stores organizer information.
- `Location` – Stores event locations.
- `Activity` – Stores event information.
- `Booking` – Stores booking information.
- `CancellationLog` – Stores cancellation records.

### Explore the Database

After executing the SQL scripts:

1. Refresh the Databases folder in SSMS.
2. Expand `EventDB`.
3. Explore the tables, relationships, views, stored procedures and triggers.

## Troubleshooting

- If the frontend does not load correctly, check that Live Server is running.
- If event information is not displayed, check that the instructor-provided API is running at `http://localhost:5043`.
- If the database cannot be created, check that SQL Server is running and that the SQL scripts have been executed in the correct order.

## API Risk Assessment

API changes are classified according to their risk level:

- Green – Low risk
- Yellow – Medium risk
- Red – High risk

The risk assessment includes possible consequences, potential vulnerabilities, necessary tests and areas requiring human review.

For the complete assessment, see ([API RISK Assessment](https://github.com/idafunseth-tech/K2-Dalmatinerna/blob/main/docs/API-risk-assessment.md)).

## Git Workflow

We use a branch-based workflow with a main branch and feature branches to manage development and ensure that changes are reviewed before being merged.

### Branching Strategy

- `main` – Contains the stable version of the project.
- `feature branches` – Used for developing new features, fixing bugs and making improvements.

### Development Process

1. Create a feature branch from `main` for each task or feature.
2. Make changes and commit regularly using clear and descriptive commit messages.
3. Push the feature branch to GitHub.
4. Create a Pull Request (PR) to merge the changes into `main`.
5. At least one teammate reviews the Pull Request.
6. Address feedback and make any necessary changes.
7. Merge the Pull Request into `main` once it has been reviewed.

### Team Guidelines

- Never commit directly to `main`.
- Use descriptive branch names.
- Keep commits focused and meaningful.
- Every Pull Request must be reviewed by at least one teammate.
- Link Pull Requests to relevant user stories or tasks when possible.
