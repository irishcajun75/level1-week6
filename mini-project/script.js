// Mini-Project: Workshop Finder - array of workshop objects
const workshops = [
  // Workshop 1: Intro to JavaScript
  {
    id: 1,
    title: "Intro to JavaScript — Build Your First Interactive Page",
    topic: "Coding",
    level: "Beginner",
    length: "2 hours",
  },

  // Workshop 2: Resume and Job Search
  {
    id: 2,
    title: "Resume and Job Search for Career Changers",
    topic: "Careers",
    level: "Beginner",
    length: "90 minutes",
  },

  // Workshop 3: AI Ethics
  {
    id: 3,
    title: "AI Ethics — How to Fact-Check AI",
    topic: "AI Ethics",
    level: "Beginner",
    length: "2 hours",
  },
];

// Select the form, input, list, and status from the page
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const workshopList = document.querySelector("#workshop-list");
const resultStatus = document.querySelector("#result-status");
const clearButton = document.querySelector("#clear-button");

// Find: search the full workshop list, return a fresh list of matches
function findWorkshops(items, query) {
  // Normalize the query: trim spaces, lowercase, so case and spaces don't matter
  const normalizedQuery = query.trim().toLowerCase();
  // Start fresh every time, so old searches don't pile up
  const matches = [];

  // Check every workshop, one at a time
  for (const workshop of items) {
    // Normalize the title too, because .includes() is case-sensitive
    if (workshop.title.toLowerCase().includes(normalizedQuery)) {
      // This one matches, so put the whole object in matches
      matches.push(workshop);
    }
  }

  // Return AFTER the loop, so every workshop gets checked
  return matches;
}

// Render: clear the old list, then show just the workshops we were given
function renderWorkshops(items) {
  // Clear old rows first, so a second search doesn't double them
  workshopList.replaceChildren();

  // Build one list item per workshop
  for (const workshop of items) {
    const listItem = document.createElement("li");
    // Show title, topic, level, and length in one line
    listItem.textContent =
      workshop.title +
      " - " +
      workshop.topic +
      ", " +
      workshop.level +
      ", " +
      workshop.length;
    workshopList.append(listItem);
  }

  // Update the count last, from how many we were given
  resultStatus.textContent = "Workshops found: " + items.length;
}

// Handle: stop the reload, find the matches, show them
function handleSearchSubmit(event) {
  // Stop: don't let the form reload the page
  event.preventDefault();
  // Find: search the full workshop list, with what's in the box right now
  const matches = findWorkshops(workshops, searchInput.value);
  // Show: render just those matches
  renderWorkshops(matches);
}

// Handle Clear: empty the box, show all workshops again
function handleClearClick() {
  // Empty the search box
  searchInput.value = "";
  // Show the full list again, from the start
  renderWorkshops(workshops);
}
// Setup: wire the form and the Clear button, then show all workshops on load
searchForm.addEventListener("submit", handleSearchSubmit);
clearButton.addEventListener("click", handleClearClick);
renderWorkshops(workshops);
