// Get the button that opens the modal
const detailViewButton = document.querySelectorAll('.detail-view-button');
// Get the <button> element that closes the modal
const close = document.getElementsByClassName("close")[0];

// Get modal
function openModal(id) {
  const modalWindow = document.querySelector(`.modal-window[data-id = "${id}"]`);
  // Do nothing if the modal doesn't exist or is already open
  if (!modalWindow || modalWindow.open) return;

  // Open modal (top layer + backdrop) and lock scrolling on the page behind it
  modalWindow.showModal();
  document.body.classList.add('modal-open');
}

// Close modal; the 'close' listener below then unlocks page scrolling
function closeModal(modalWindow) {
  modalWindow.close();
}

// When the user clicks on the button, open the modal
detailViewButton.forEach(button => {
  button.addEventListener('click', () => {
    openModal(button.dataset.id);
  });
});

// When any modal closes, allow the page to scroll again and clear the booking feedback.
document.addEventListener("close", (event) =>{
  if (event.target.matches(".modal-window")) {
    document.body.classList.remove('modal-open');

    // Clear any error/confirmation message so it doesn't show next time the modal opens
    const feedback = event.target.querySelector(".booking-feedback");
    if (feedback) {
      feedback.innerHTML = "";
      feedback.classList.remove("error", "success");
    }
  }
}, true);

// When any modal closes, allow the page to scroll again.
document.addEventListener("click", (event) => {
  // Close button
  const closeBtn = event.target.closest(".modal-window .close");
  if (closeBtn) {
    closeModal(closeBtn.closest(".modal-window"));
    return;
  }

  // Click on the backdrop (outside .modal-content)
  if (event.target.classList.contains("modal-window")) {
    closeModal(event.target);
  }
});

// Backup escape listener incase of nonstandard browser e.g. VS Code
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal-window[open]").forEach(closeModal);
  }
});

// -------- EVENT BOOKING FORM --------
// Listen for all form submissions via event delegation (works for both static and API modals)
document.addEventListener("submit", (event) => {
  const form = event.target.closest(".event-booking-form");
  if (!form) return;

  // Prevent page reload on submit
  event.preventDefault();
  
  // Get modal elements and event title
  const modalWindow = form.closest(".modal-window");
  const activityName = modalWindow.querySelector(".modal-header h2").textContent.trim();
  
  // Get and trim user input values
  const personName = form.querySelector('[name="personName"]').value.trim();
  const personEmail = form.querySelector('[name="personEmail"]').value.trim();
  const personPhoneNumber = form.querySelector('[name="personPhoneNumber"]').value.trim();
  const rawQuantity = form.querySelector('[name="bookingQuantity"]').value.trim();
  const bookingQuantity = Number(rawQuantity);
  const feedback = modalWindow.querySelector(".booking-feedback");

  // Helper function to display errors without repeating classList logic
  const showError = (message) => {
    feedback.textContent = message;
    feedback.classList.add("error");
    feedback.classList.remove("success");
  };

  // Check if name field is completely empty
  if (personName === "") {
      showError("Vänligen fyll i ditt namn.");
      form.querySelector('[name="personName"]').focus();
      return;
  }

  // Check if name is too short (at least 2 characters required)
  if (personName.length < 2) {
      showError("Namnet måste innehålla minst 2 bokstäver.");
      form.querySelector('[name="personName"]').focus();
      return;
  }

  // Validate email format
  if (personEmail === "" || !personEmail.includes("@")) {
      showError("Vänligen fyll i en giltig e-postadress.");
      form.querySelector('[name="personEmail"]').focus();
      return;
  }

  // Validate phone number (exactly 10 digits)
  if (!/^[0-9]{10}$/.test(personPhoneNumber)) {
      showError("Vänligen fyll i ett giltigt telefonnummer (10 siffror).");
      form.querySelector('[name="personPhoneNumber"]').focus();
      return;
  }

  // Validate ticket quantity (integer between 1 and 10)
  if (rawQuantity === "" || bookingQuantity < 1 || bookingQuantity > 10 || !Number.isInteger(bookingQuantity)) {
      showError("Välj mellan 1 och 10 biljetter.");
      form.querySelector('[name="bookingQuantity"]').focus();
      return;
  }
  // Format name (capitalize first letter) and ticket label
  const formattedName = personName.charAt(0).toUpperCase() + personName.slice(1);
  const ticketWord = bookingQuantity === 1 ? "plats" : "platser";

  // Display booking confirmation and reset form
  feedback.innerHTML = `
    <h3>Tack för din bokning, ${escapeHtml(formattedName)}!</h3>
    <p>Vi har reserverat dina biljetter för:</p>
    <ul>
      <li><b>Event:</b> ${escapeHtml(activityName)}</li>
      <li><b>Antal:</b> ${escapeHtml(bookingQuantity)} ${escapeHtml(ticketWord)}</li>
    </ul>
    <p>En bekräftelse har skickats till ${escapeHtml(personEmail)} och via SMS till ${escapeHtml(personPhoneNumber)}.</p>
    <p>Vid frågor, kontakta oss på info@event.se.</p>
  `;

  feedback.classList.add("success");
  feedback.classList.remove("error");

  form.reset();
});

// -------- API / RENDERING SECTION --------
// Endpoint that returns the list of events
const apiUrl = "http://localhost:5043/api/events";
// Container for the API event cards
const activityList = document.getElementById("activity-list");
// Container for the modals that belong to the API event cards
const apiModals = document.getElementById("api-modals")

// Escape special HTML characters in API data so it can't inject markup (XSS protection).
// Works by setting textContent on a temporary element and reading back the escaped innerHTML.
function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value ?? "";
  return div.innerHTML;
}

// Convert an ISO date string to Swedish format, e.g. "5 jul 2027 - Kl 18:00"
const DATE_FALLBACK = "Datum saknas";

function formatDate(iso) {
  try {
    const isValidType =
      (typeof iso === "string" && iso.trim() !== "") ||
      (typeof iso === "number" && Number.isFinite(iso));

    if (!isValidType) {
      console.warn("formatDate: invalid input", iso);
      return DATE_FALLBACK;
    }

    const d = new Date(iso);
    if (isNaN(d.getTime())) {
      console.warn("formatDate: could not parse date", iso);
      return DATE_FALLBACK;
    }

    const date = d.toLocaleDateString("sv-SE", {
      day: "numeric", month: "short", year: "numeric"
    }).replace(".", "");
    const time = d.toLocaleTimeString("sv-SE", {
      hour: "2-digit", minute: "2-digit"
    });
    return `${date} - Kl ${time}`;
  } catch (err) {
    console.warn("formatDate: unexpected error", err);
    return DATE_FALLBACK;
  }
}

// Build the HTML for one event card from an API event object
function createCard(activity) {
  return `
  <article class="activity-card">
    <h3>${escapeHtml(activity.title)}</h3>
    <p>${escapeHtml(activity.category)}</p>
    <p>${escapeHtml(activity.description)}</p>
    <p><b>Plats: </b>${escapeHtml(activity.venue)}</p>
    <p><b>Tid: </b>${escapeHtml(formatDate(activity.startsAt))}</p>
    <p><b>Arrangör: </b>${escapeHtml(activity.organizer)}</p>
    <button class="detail-view-button" data-id="${escapeHtml(activity.id)}">Läs mer och boka</button>
  </article>`;
}

// Build the HTML for one modal (<dialog>) with event details and the booking form
function createModal(activity) {
  return `
    <dialog class="modal-window" aria-labelledby="modal-title-${escapeHtml(activity.id)}" data-id="${escapeHtml(activity.id)}">
        <div class="modal-content">
            <div class="modal-header">
                <button type="button" class="close" aria-label="Stäng">&times;</button>
                <h2 id="modal-title-${escapeHtml(activity.id)}">${escapeHtml(activity.title)}</h2>
                <p>${escapeHtml(activity.category)}</p>
            </div>
            <div class="modal-body">
                <p>${escapeHtml(activity.description)}</p>
                <br>
                <p><b>Plats:</b> ${escapeHtml(activity.venue)}</p>
                <p><b>Tid:</b> ${escapeHtml(formatDate(activity.startsAt))}</p>
                <p><b>Arrangör:</b> ${escapeHtml(activity.organizer)}</p>
                <br>
                    <hr>
            </div>
            <div class="modal-footer">
              <div class="booking-card">
                <form class="event-booking-form">
                <h3>Boka event</h3>
                <div class="floating-group">
                    <input id="person-name-${escapeHtml(activity.id)}" name="personName" type="text" 
                    oninput="this.value = this.value.replace(/[^a-zA-ZÅÄÖåäö\s]/g, '')" placeholder=" ">
                    <label for="person-name-${escapeHtml(activity.id)}">Namn</label>
                </div>

                <div class="floating-group">
                    <input id="person-email-${escapeHtml(activity.id)}" name="personEmail" type="email" placeholder=" ">
                    <label for="person-email-${escapeHtml(activity.id)}">E-post</label>
                </div>

                <div class="floating-group">
                    <input id="person-phone-number-${escapeHtml(activity.id)}" name="personPhoneNumber" type="tel" inputmode="numeric" 
                    maxlength="10" oninput="this.value = this.value.replace(/[^0-9]/g, '')" placeholder=" ">
                    <label for="person-phone-number-${escapeHtml(activity.id)}">Telefonnummer</label>
                </div>

                    <div class="floating-group">
                        <input id="booking-quantity-${escapeHtml(activity.id)}" name="bookingQuantity" type="number" min="1" step="1" placeholder=" ">
                        <label for="booking-quantity-${escapeHtml(activity.id)}">Antal biljetter</label>
                    </div>
                        <button type="submit">Boka biljetter</button>
                    </form>
                        <p class="booking-feedback" role="status" aria-live="polite"></p>
              </div>
            </div>
        </div>
    </dialog>`
}

// Show a "loading" message and spinner while events are being fetched
function loadingState() {
  activityList.innerHTML = `
  <section class="loading-state" role="status">
  <p>Hämtar events...</p>
  <p class="loading-spinner" aria-hidden="true"></p>
  </section>`
}

// Show a message (and retry button) when the API returns no events
function emptyState() {
  activityList.innerHTML = `
  <div class="empty-state">
  <p>Det finns inga event att hitta just nu. Försök igen senare.</p>
  <button type="button" class="retry-button">
    <svg class="retry-icon" viewBox="0 0 24 24" width="18" height="18" fill="none"
     stroke="currentColor" stroke-width="2" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
    <span>Försök igen</span>
  </button>
  </div>`;
}

// Show an error message (and retry button) when loading fails
function errorState(message) {
  activityList.innerHTML = `
  <div class="error-state" role="alert">
  <p>${escapeHtml(message)}</p>
  <button type="button" class="retry-button">
    <svg class="retry-icon" viewBox="0 0 24 24" width="18" height="18" fill="none"
     stroke="currentColor" stroke-width="2" stroke-linecap="round"
     stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
    </svg>
    <span>Försök igen</span>
  </button>
  </div>`;
}

// Translate an error (with optional HTTP status) into a user-friendly Swedish message
function getErrorMessage(error) {
  // No status code means the request never reached the server (e.g. network error or server down)
  if (!error.status) {
    return "Servern kunde tyvärr inte nås just nu."
  }

  // Pick a message based on the HTTP status code
  switch (error.status) {
      case 404:
        return "Något gick fel. Vi kan inte hitta några events just nu.";
      default:
        if (error.status >= 500) {
          return "Oops... Något gick fel, försök igen senare!";
        }
        return "Något gick fel.";
  }
}

// Fetch events from the API and render the cards and modals
async function loadActivities() {
  loadingState();


  try {
    // Request the events
    const response = await fetch(apiUrl);

    // Treat non-2xx responses as errors and keep the status code for getErrorMessage()
    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}`);
      error.status = response.status;
      throw error;
    }

    // Parse the JSON body
    const data = await response.json();

    /* Normalise the response to an array: the API may return an array,
       an object with an 'items' array, or a single event object. */
    let activities;
    if (Array.isArray(data)) {
      activities = data;
    } else if (Array.isArray(data?.items)) {
      activities = data.items;
    } else if (data && typeof data === "object") {
      activities = [data];
    } else {
      activities = [];
    }

    // Checks if the response is empty
    if (activities.length === 0) {
      emptyState();
      return;
    }

    // Render a card and a modal for every event
    activityList.innerHTML = activities.map(createCard).join("");
    apiModals.innerHTML = activities.map(createModal).join("");
  } catch (error) {
    // Log the details for debugging and show a friendly message to the user
    console.error("ERROR", error);
    errorState(getErrorMessage(error));
  }
}

// Retry button (event delegation, since the button is re-created in every state)
activityList.addEventListener("click", (event) => {
  if (event.target.closest(".retry-button")) {
    loadActivities();
  }
});

// Load the events when the page loads
loadActivities();

/* Open the modal when a "Läs mer och boka" button on an API-rendered card is clicked
   (event delegation, since these cards are created after the page loads) */
activityList.addEventListener("click", (event) => {
  const button = event.target.closest(".detail-view-button");
  if (!button) return;
  openModal(button.dataset.id);
});


// -------- SEARCH & CATEGORY FILTER SECTION --------
const searchForm = document.getElementById("search-form");
const searchInput = searchForm ? searchForm.querySelector(".search-input") : null;
const inputWrapper = searchForm ? searchForm.querySelector(".input-wrapper") : null;
const categoryTagsContainer = document.querySelector(".category-tags");
const clearFiltersBtn = document.getElementById("clear-filters-btn");

// Tracks the selected category filter (empty string means all categories)
let activeCategory = "";



function hasActiveFilters() {
  const hasSearchText = searchInput ? searchInput.value.trim().length > 0 : false;
  const hasCategory = activeCategory.trim().length > 0;
  return hasSearchText || hasCategory;
}

function updateClearFiltersButton() {
  if (!clearFiltersBtn) return;
  clearFiltersBtn.hidden = !hasActiveFilters();
}

function clearAllFilters() {
  activeCategory = "";

  if (searchInput) {
    searchInput.value = "";
    searchInput.required = false;
  }

  if (categoryTagsContainer) {
    categoryTagsContainer.querySelectorAll(".category-tag").forEach((btn) => {
      btn.classList.remove("active");
    });
  }

  suggestionsBox.innerHTML = "";
  suggestionsBox.classList.remove("open");
  updateClearFiltersButton();
  filterActivityCards();
}

// Create suggestion dropdown element inside .input-wrapper
const suggestionsBox = document.createElement("div");
suggestionsBox.id = "search-suggestions-list"; // Unique ID required for aria-controls on the search input
suggestionsBox.className = "search-suggestions";
suggestionsBox.setAttribute("role", "listbox");
suggestionsBox.setAttribute("aria-label", "Sökförslag");
if (inputWrapper) {
  inputWrapper.appendChild(suggestionsBox);
  // Link the search input to the dropdown list so screen readers know which element it controls
  searchInput.setAttribute("aria-controls", "search-suggestions-list"); 
  // Indicate to screen readers whether the suggestions dropdown is currently open or closed (starts closed)
  searchInput.setAttribute("aria-expanded", "false"); 
}

// Extract searchable fields (title, venue, date, organizer, category) from a card element
function getCardSearchFields(card) {
  const title = (card.querySelector("h3")?.textContent || "").trim();
  const category = (card.querySelector("h3 + p")?.textContent || "").trim();
  const paragraphs = Array.from(card.querySelectorAll("p"));

  const venueLine = paragraphs.find((p) => p.textContent.includes("Plats:"))?.textContent || "";
  const dateLine = paragraphs.find((p) => p.textContent.includes("Tid:"))?.textContent || "";
  const organizerLine = paragraphs.find((p) => p.textContent.includes("Arrangör:"))?.textContent || "";
  
  
  const venue = venueLine.replace(/Plats:\s*/i, "").trim();
  const date = dateLine.replace(/Tid:\s*/i, "").trim();
  const organizer = organizerLine.replace(/Arrangör:\s*/i, "").trim();
 

  return [
    { label: "Titel", value: title },
    { label: "Plats", value: venue },
    { label: "Datum", value: date },
    { label: "Kategori", value: category },
    { label: "Arrangör", value: organizer }
  ].filter((field) => field.value.length > 0);
}

// Check if any word in a text value starts with the query prefix
function startsWithWord(text, prefix) {
  if (!text || !prefix) return false;

  const normalizedText = text.toLowerCase().trim();
  const normalizedPrefix = prefix.toLowerCase().trim();

  return normalizedText.startsWith(normalizedPrefix);
}

function matchesDigits(text, query) {
  if (!text || !query) return false;

  const digitsQuery = query.replace(/\D/g, "");
  const letterQuery = query.toLocaleLowerCase("sv-SE").trim();

  // Extract the date
  const datePart = text.split("- Kl")[0].trim();
  const day = datePart.match(/^(\d{1,2})/);

  // Extract the month name
  const month = datePart.match(/^\d{1,2}\s+([a-zåäö]+)/i);

  // Extract only the hour, not the minutes
  const time = text.match(/Kl\s*(\d{1,2}):\d{2}/i);

  // Match the beginning of the day or hour
  if (digitsQuery) {
    return (
      (day && day[1].startsWith(digitsQuery)) ||
      (time && time[1].startsWith(digitsQuery))
    );
  }

  // Match the beginning of the month name
  return !!month &&
    month[1].toLocaleLowerCase("sv-SE").startsWith(letterQuery);
}

function matchesField(field, query) {
  const normalizedQuery = query.toLocaleLowerCase("sv-SE").trim();
  const normalizedValue = (field.value || "").toLocaleLowerCase("sv-SE").trim();

  if (!normalizedQuery || !normalizedValue) return false;

  if (field.label === "Datum" || field.label === "Tid") {

    // Allow exact suggestions and full date matches
    if (normalizedValue.startsWith(normalizedQuery)) {
      return true;
    }

    // Match dates, hours and month initials
    return matchesDigits(field.value, normalizedQuery);
  }

  return normalizedValue.startsWith(normalizedQuery);
}

// Build and display suggestions where title, venue, date, category or organizer starts with query
function updateSuggestions() {
  if (!searchInput) return;

  const query = searchInput.value.trim().toLowerCase();
  if (query.length === 0) {
    suggestionsBox.innerHTML = "";
    suggestionsBox.classList.remove("open");
    // Inform screen readers that the suggestions list is now closed
    searchInput.setAttribute("aria-expanded", "false");
    return;
  }

  const cards = Array.from(document.querySelectorAll(".activity-card"));
  const seen = new Set();
  const matches = [];

  cards.forEach((card) => {
    const fields = getCardSearchFields(card);
      fields.forEach((field) => {
      if (matchesField(field, query)) {
        const key = `${field.label.toLowerCase()}::${field.value.toLowerCase()}`;
        if (!seen.has(key)) {
          seen.add(key);
          matches.push(field);
        }
      }
    });
  });

  if (matches.length === 0) {
    suggestionsBox.innerHTML = "";
    suggestionsBox.classList.remove("open");
    // Inform screen readers that the suggestions list is now closed
    searchInput.setAttribute("aria-expanded", "false");
    return;
  }

  // Render up to 8 clickable suggestion buttons
  suggestionsBox.innerHTML = matches
    .slice(0, 8)
    .map(
      (item) => `
      <button type="button" role="option" class="suggestion-item" data-value="${escapeHtml(item.value)}">
        <span>${escapeHtml(item.value)}</span>
        <span class="suggestion-meta">${escapeHtml(item.label)}</span>
      </button>`
    )
    .join("");

  suggestionsBox.classList.add("open");
  // Inform screen readers that the suggestions list is now open
  searchInput.setAttribute("aria-expanded", "true");
}

// Filters activity cards by both search query (matching title, venue, date, organizer) and category
 function filterActivityCards() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const normalizedCategory = activeCategory.trim().toLowerCase();
  const isFiltering = query.length > 0 || normalizedCategory.length > 0;
  updateClearFiltersButton();

  // Hide informational sections while searching or filtering by category
  document.querySelectorAll(".hide-on-search").forEach((section) => {
    section.style.display = isFiltering ? "none" : "";
  });

  //Filters category only with category
  const cards = document.querySelectorAll(".activity-card");
    cards.forEach((card) => {
  const fields = getCardSearchFields(card);
  const cardCategory = (card.querySelector("h3 + p")?.textContent || "")
    .trim()
   .toLowerCase();

const matchesCategory =
  normalizedCategory.length === 0 || cardCategory === normalizedCategory;

    const matchesQuery = 
      query.length === 0 || fields.some((field) => matchesField(field, query));
    card.style.display = matchesQuery && matchesCategory ? "" : "none";
  });

  // Hide outer cards that have zero visible activity cards
  document.querySelectorAll(".outer-card").forEach((box) => {
    if (box.contains(searchForm)) return;

    const cardsInside = box.querySelectorAll(".activity-card");
    if (cardsInside.length > 0) {
      const visibleCount = Array.from(cardsInside).filter(
        (card) => card.style.display !== "none"
      ).length;
      box.style.display = visibleCount === 0 ? "none" : "";
    }
  });
  const visibleCards = Array.from(cards).filter(
    (card) => card.style.display !== "none"
  );
  noResults.hidden = !(isFiltering && visibleCards.length === 0);

}

// Select a suggestion when clicked
suggestionsBox.addEventListener("click", (event) => {
 const item = event.target.closest(".suggestion-item");
  if (!item || !searchInput) return;

  activeCategory = "";
  if (categoryTagsContainer) {
    categoryTagsContainer.querySelectorAll(".category-tag").forEach((btn) => {
      const isAllCategory = (btn.dataset.category || "").trim() === "";
      btn.classList.toggle("active", isAllCategory);
      btn.setAttribute("aria-pressed", String(isAllCategory));
    });
  }

  searchInput.value = item.dataset.value || "";
  searchInput.required = searchInput.value.trim().length > 0;
  suggestionsBox.classList.remove("open");
  searchInput.setAttribute("aria-expanded", "false");
  filterActivityCards();
  searchInput.focus();
});

// Close suggestion dropdown when clicking outside the search input area
document.addEventListener("click", (event) => {
  if (!inputWrapper || !inputWrapper.contains(event.target)) {
    suggestionsBox.classList.remove("open");
    // Inform screen readers that the suggestions list is now closed when clicking outside
    if (searchInput) searchInput.setAttribute("aria-expanded", "false");
  }
});

// Close suggestion dropdown when tabbing out of the search input area
if (inputWrapper) {
  inputWrapper.addEventListener("focusout", (event) => {
    // Close suggestions if focus moves completely outside the search input wrapper
    if (!inputWrapper.contains(event.relatedTarget)) {
      suggestionsBox.classList.remove("open");
      if (searchInput) searchInput.setAttribute("aria-expanded", "false");
    }
  });
}

// Handle category tag clicks
if (categoryTagsContainer) {
  categoryTagsContainer.addEventListener("click", (event) => {
    const tag = event.target.closest(".category-tag");
    if (!tag) return;

    activeCategory = (tag.dataset.category || "").trim();

  categoryTagsContainer.querySelectorAll(".category-tag").forEach((btn) => {
    const isSelected = btn === tag;
    btn.classList.toggle("active", isSelected);
    // Sync aria-pressed so screen readers announce which category filter is active
    btn.setAttribute("aria-pressed", String(isSelected));
  });

    if (searchInput) {
      searchInput.value = "";
      searchInput.required = false;
    }

    suggestionsBox.classList.remove("open");
    // Inform screen readers that the suggestions list is now closed when switching category
    if (searchInput) searchInput.setAttribute("aria-expanded", "false");
    filterActivityCards();
  });
}

// Run filter on form submit and close suggestions
if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    suggestionsBox.classList.remove("open");
    // Inform screen readers that the suggestions list is now closed upon form submission
    if (searchInput) searchInput.setAttribute("aria-expanded", "false");
    filterActivityCards();
  });
}

// Update suggestions and filter cards live while typing
if (searchInput) {
  searchInput.addEventListener("input", () => {
    if (searchInput.value.trim().length > 0) {
      searchInput.required = true;
    }
    updateSuggestions();
    filterActivityCards();
  });

    // Clear (X) button: empties only the search text, leaves the category filter alone
  const searchClearBtn = document.getElementById("search-clear");
  if (searchClearBtn) {
    searchClearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchInput.required = false;
      updateSuggestions();      // empty query closes the dropdown and resets aria-expanded
      filterActivityCards();    // shows all cards again and updates the "Rensa filter" button
      searchInput.focus();
    });
  }

  // Show suggestions again if the field already has text when focused
  searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim().length > 0) {
      updateSuggestions();
    }
  });

  // Handle ArrowDown and Escape while focus is in the search input
  searchInput.addEventListener("keydown", (event) => {
    const items = Array.from(suggestionsBox.querySelectorAll(".suggestion-item"));
    if (!suggestionsBox.classList.contains("open") || items.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault(); // Prevent the text cursor from jumping in the field
      items[0].focus(); // Move focus to the first search suggestion
    } else if (event.key === "Escape") {
      event.preventDefault();
      suggestionsBox.classList.remove("open"); // Close the suggestions list
      // Inform screen readers that the suggestions list is now closed
      searchInput.setAttribute("aria-expanded", "false");
    }
  });

  // Handle ArrowUp, ArrowDown, and Escape inside the suggestions list
  suggestionsBox.addEventListener("keydown", (event) => {
    const items = Array.from(suggestionsBox.querySelectorAll(".suggestion-item"));
    const currentIndex = items.indexOf(document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      // Move to the next suggestion, wrapping back to the top (0) after the last item
      const nextIndex = (currentIndex + 1) % items.length;
      items[nextIndex].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (currentIndex <= 0) {
        searchInput.focus(); // Jump back up to the search input from the top item
      } else {
        items[currentIndex - 1].focus(); // Move up one step in the list
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      suggestionsBox.classList.remove("open"); // Close the list
      // Inform screen readers that the suggestions list is now closed
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.focus(); // Return focus to the search input
    }
  });
}

// "No results" message shown when search/category filters match no cards
const noResults = document.createElement("div");
noResults.id = "no-results";
noResults.className = "no-results outer-card error-state";
noResults.hidden = true;
noResults.setAttribute("role", "status");
noResults.innerHTML = `<p>Inga event matchade din sökning.</p>`;

const searchCard = searchForm ? searchForm.closest(".outer-card") : null;
if (searchCard) searchCard.insertAdjacentElement("afterend", noResults);

function clearFilterState() {
  activeCategory = "";

  if (searchInput) {
    searchInput.value = "";
    searchInput.required = false;
  }

  if (categoryTagsContainer) {
    categoryTagsContainer.querySelectorAll(".category-tag").forEach((btn) => {
      const isAllCategory = (btn.dataset.category || "").trim() === "";
      btn.classList.toggle("active", isAllCategory);
    });
  }

  suggestionsBox.classList.remove("open");
  filterActivityCards();
}

  function addResetFiltersButton(container) {
  if (!container || container.querySelector(".clear-filters-btn")) return;

  container.insertAdjacentHTML(
    "beforeend",
    `
    <button type="button" class="clear-filters-btn">
      <svg width="30" height="30" viewBox="0 0 512 512" aria-hidden:true>
        <path fill="currentColor" fill-rule="evenodd" d="M192
        389.333v-122l-149.334-182H384l-149.333 182v122zM132.864
        128h160.917l-80.448 98.048zM448 373.333C448 414.571 414.57 448
        373.333 448s-74.666-33.429-74.666-74.667s33.429-74.666 74.666-74.666S448
        332.096 448 373.333m21.333 0c0 53.02-42.98 96-96 96c-53.019
        0-96-42.98-96-96c0-53.019 42.981-96 96-96c53.02 0 96 42.981 96
        96m-62.057-48.923l15.085 15.085l-33.944 33.944l33.953 33.954l-15.085
        15.085l-33.953-33.954l-33.942
        33.942l-15.085-15.085l33.942-33.942l-33.957-33.957l15.085-15.085l33.957 33.957z"
        clip-rule="evenodd"/></svg>
      <span>Rensa filter</span>
    </button>
    `
  );
}

// Reset search query, suggestion dropdown, and active category tag back to default
function clearAllFilters() {
  activeCategory = "";

  if (categoryTagsContainer) {
    categoryTagsContainer.querySelectorAll(".category-tag").forEach((btn) => {
      const isAllTag = (btn.dataset.category || "") === "";
      btn.classList.toggle("active", isAllTag);
    });
  }

  if (searchInput) {
    searchInput.value = "";
    searchInput.required = false;
  }

  suggestionsBox.innerHTML = "";
  suggestionsBox.classList.remove("open");
  filterActivityCards();
}

if (clearFiltersBtn) {
  clearFiltersBtn.addEventListener("click", clearAllFilters);
}
addResetFiltersButton(noResults);

noResults.addEventListener("click", (event) => {
  if (event.target.closest(".clear-filters-btn")) {
    clearFilterState();
  }
});


// -------- REDUCED MOTION TOGGLE BUTTON --------
const toggleMotionBtn = document.getElementById("toggle-motion-btn");
const MOTION_STORAGE_KEY = "eventEtt_reduced_motion";

// Apply saved motion preference on page load if present
function applySavedMotionPreference() {
  const savedPreference = localStorage.getItem(MOTION_STORAGE_KEY);
  if (savedPreference === "true") {
    document.body.classList.add("reduced-motion");
  }
  updateMotionButtonState();
}

// Keep button label and aria-pressed attribute in sync with body class
function updateMotionButtonState() {
  if (!toggleMotionBtn) return;
  const isReduced = document.body.classList.contains("reduced-motion");
  toggleMotionBtn.setAttribute("aria-pressed", String(isReduced));
  toggleMotionBtn.textContent = isReduced
    ? "Minska animationer: På"
    : "Minska animationer: Av";
}

if (toggleMotionBtn) {
  toggleMotionBtn.addEventListener("click", () => {
    const isReduced = document.body.classList.toggle("reduced-motion");
    localStorage.setItem(MOTION_STORAGE_KEY, String(isReduced));
    updateMotionButtonState();
  });
}

applySavedMotionPreference();

// -------- HAMBURGER MENU (small screens) --------
const navToggle = document.getElementById("nav-toggle");
const siteHeader = document.querySelector(".site-header");

function setNavOpen(open) {
  siteHeader.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

if (navToggle && siteHeader) {
  navToggle.addEventListener("click", () => {
    setNavOpen(!siteHeader.classList.contains("nav-open"));
  });

  // Close after choosing a link, or on Escape
  siteHeader.addEventListener("click", (event) => {
    if (event.target.closest(".nav-list a")) setNavOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavOpen(false);
  });

  // Reset if the window grows back to desktop width
  window.matchMedia("(min-width: 700px)").addEventListener("change", (e) => {
    if (e.matches) setNavOpen(false);
  });
}
if (clearFiltersBtn) {
  clearFiltersBtn.addEventListener("click", clearAllFilters);
}

updateClearFiltersButton();

applySavedMotionPreference();

