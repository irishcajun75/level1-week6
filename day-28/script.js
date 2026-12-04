// Day 28: 3 activity objects.
// Every object has the SAME 3 properties:
// title (text), topic (text), minutes (number)
const activities = [
  { title: "Reading Circle", topic: "Stories", minutes: 45 },
  { title: "Drawing Studio", topic: "Art", minutes: 60 },
  { title: "Garden Club", topic: "Nature", minutes: 30 },
];

// renderActivities: show a list of activities on the page.
// It clears the old rows first, so it never doubles up.
function renderActivities(items) {
  const list = document.getElementById("activity-list");
  const status = document.getElementById("activity-status");

  // Clear first — remove every old row
  list.replaceChildren();

  // Loop through each activity, one at a time
  for (const activity of items) {
    const row = document.createElement("li");
    // textContent is safe text — no innerHTML
    row.textContent =
      activity.title +
      " - " +
      activity.topic +
      ", " +
      activity.minutes +
      " minutes";
    list.append(row);
  }

  // Tell the user how many are showing
  status.textContent = "Activities found: " + items.length;
}

// Show all 3 when the page loads
renderActivities(activities);
