// Day 29 — Search: Stop, Find, Show
// Data first: 3 activities, each one is an object with a title, a topic, and minutes
const activities = [
  { title: "Reading circle", topic: "Stories", minutes: 45 },
  { title: "Drawing studio", topic: "Art", minutes: 60 },
  { title: "Garden club", topic: "Nature", minutes: 30 },
];

// Select — grab the 4 pieces from the HTML by their id
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const activityList = document.querySelector("#activity-list");
const resultStatus = document.querySelector("#result-status");

// Find — search the full list, return a fresh list of matches only
function findActivities(items, query) {
  // Normalize: trim spaces off the sides, make it lowercase, so " STUDIO " still finds it
  const normalizedQuery = query.trim().toLowerCase();
  const matches = [];

  for (const activity of items) {
    // .includes() means part of the word is enough: "ing" finds Reading and Drawing
    if (activity.title.toLowerCase().includes(normalizedQuery)) {
      matches.push(activity);
    }
  }

  return matches;
}

// Show — clear the old list first, then build one <li> per match
function renderActivities(items) {
  activityList.replaceChildren();

  for (const activity of items) {
    const listItem = document.createElement("li");
    listItem.textContent =
      activity.title +
      " - " +
      activity.topic +
      ", " +
      activity.minutes +
      " minutes";
    activityList.append(listItem);
  }

  resultStatus.textContent = "Activities found: " + items.length;
}

// Handle — Stop, Find, Show, in that order
function handleSearchSubmit(event) {
  event.preventDefault(); // Stop: don't let the form reload the page
  const matches = findActivities(activities, searchInput.value); // Find
  renderActivities(matches); // Show
}

// Listen — don't run it now, run it when the form is submitted
searchForm.addEventListener("submit", handleSearchSubmit);

// First render — show all 3 when the page first loads
renderActivities(activities);
