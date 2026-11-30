[English](README.md) 

# eventEtt

**Senast uppdaterad:** `📆 2026-11-30`  
**Skapad:** `📆 2026-10-05`  
**Författare:** [`idafunseth-tech`](https://github.com/idafunseth-tech), [`JohannesTallberg`](https://github.com/JohannesTallberg), [`iapostolaki`](https://github.com/iapostolaki)

## Projektöversikt

eventEtt är en evenemangsplattform där användare kan utforska evenemang, söka och filtrera aktiviteter efter kategori samt ta del av information om olika evenemang.

Projektet använder HTML, CSS och JavaScript för frontend, ett externt API som tillhandahålls av läraren för evenemangsdata samt en Microsoft SQL Server-databas.

## Tekniker och verktyg

- HTML
- CSS
- JavaScript
- Externt API (tillhandahålls av läraren)
- Microsoft SQL Server
- SQL Server Management Studio (SSMS)
- Visual Studio Code
- Git och GitHub

## Kom igång

### 1. Klona projektet

Klona projektet från GitHub:

```bash
git clone https://github.com/idafunseth-tech/K2-Dalmatinerna.git
```

Öppna den nedladdade projektmappen i Visual Studio Code.

### 2. Klona API-repot

Innan du startar eventEtt måste du först klona det externa API-repo som tillhandahålls av läraren.

Öppna en terminal och kör:

```bash
git clone https://github.com/m-lindberg/eventflow-api.git
```
### 3. Starta frontend

Frontend består av följande filer:

- `index.html`
- `style.css`
- `app.js`

Så här startar du frontend:

1. Öppna projektmappen i Visual Studio Code.
2. Öppna `index.html`.
3. Starta applikationen med hjälp av Live Server.
4. Applikationen öppnas i webbläsaren.

## Databasinstallation

eventEtt innehåller en relationsdatabas i SQL Server som heter `EventDB`.

### Förutsättningar

- Microsoft SQL Server
- SQL Server Management Studio (SSMS)

### Återskapa databasen

1. Öppna SQL Server Management Studio.
2. Anslut till din lokala SQL Server-instans.
3. Öppna `Schema.sql` från databasmappen.
4. Kör skriptet för att skapa databasen `EventDB` och dess tabeller.
5. Öppna och kör `01-data.sql` för att lägga in testdata.
6. Kör `01-views.sql`, `store procedure.sql` och `triggers.sql` för att skapa vyer, lagrade procedurer och triggers.
7. Använd `views-tests.sql`, `store-procedure-tests.sql`, `trigger-tests.sql` och `01-Queries.sql` för att testa databasens frågor, vyer, lagrade procedurer och triggers.

### Databastabeller

Databasen innehåller följande tabeller:

- `Person` – Lagrar information om personer som gör bokningar.
- `Category` – Lagrar evenemangskategorier.
- `Organizer` – Lagrar information om arrangörer.
- `Location` – Lagrar information om evenemangsplatser.
- `Activity` – Lagrar information om evenemang.
- `Booking` – Lagrar information om bokningar.
- `CancellationLog` – Lagrar information om avbokningar.

### Utforska databasen

När SQL-skripten har körts:

1. Uppdatera mappen Databases i SSMS.
2. Expandera `EventDB`.
3. Utforska tabeller, relationer, vyer, lagrade procedurer och triggers.

## Felsökning

- Om frontend inte laddas korrekt, kontrollera att Live Server är igång.
- Om evenemangsinformation inte visas, kontrollera att API:et som tillhandahålls av läraren är igång på `http://localhost:5043`.
- Om databasen inte kan skapas, kontrollera att SQL Server är igång och att SQL-skripten har körts i rätt ordning.

## Riskbedömning av API

API-ändringar klassificeras utifrån risknivå:

- Grön – Låg risk
- Gul – Medelhög risk
- Röd – Hög risk

Riskbedömningen omfattar möjliga konsekvenser, potentiella sårbarheter, nödvändiga tester och områden som kräver mänsklig granskning.

För den fullständiga riskbedömningen, se [Riskbedömning av API](https://github.com/idafunseth-tech/K2-Dalmatinerna/blob/main/docs/API-risk-assessment.md).

## Git-arbetsflöde

Vi använder ett branchbaserat arbetsflöde med en main-branch och separata feature branches för att organisera utvecklingen och säkerställa att ändringar granskas innan de slås ihop.

### Branch-strategi

- `main` – Innehåller den stabila versionen av projektet.
- `feature branches` – Används för att utveckla nya funktioner, åtgärda buggar och göra förbättringar.

### Utvecklingsprocess

1. Skapa en feature branch från `main` för varje uppgift eller funktion.
2. Gör ändringarna och skapa regelbundna commits med tydliga och beskrivande commit-meddelanden.
3. Pusha feature-branchen till GitHub.
4. Skapa en Pull Request (PR) för att slå ihop ändringarna med `main`.
5. Minst en teammedlem granskar Pull Requesten.
6. Hantera eventuell feedback och gör nödvändiga ändringar.
7. Slå ihop Pull Requesten med `main` när den har granskats.

### Gemensamma riktlinjer

- Gör aldrig commits direkt till `main`.
- Använd beskrivande namn på branches.
- Håll commits fokuserade och meningsfulla.
- Varje Pull Request ska granskas av minst en teammedlem.
- Koppla gärna Pull Requests till relevanta user stories eller uppgifter när det är möjligt.
