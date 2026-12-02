// Day 27: Activity titles in an array
const activityTitles = [
  "Star Gazing Night",
  "Morning Qi Gong",
  "Sunset Sketching",
];

console.log(activityTitles.length);
console.log(activityTitles[0]);
// Add a fourth title once
activityTitles.push("Community Garden Walk");
console.log(activityTitles.length);
// Select the list and status elements
const activityList = document.querySelector("#activity-list");
const activityStatus = document.querySelector("#activity-status");
// Render the titles as a list
function renderTitles(titles) {
  activityList.textContent = "";
  for (const title of titles) {
    const listItem = document.createElement("li");
    listItem.textContent = title;
    activityList.append(listItem);
  }
  activityStatus.textContent = "Showing " + titles.length + " activities.";
}
renderTitles(activityTitles);
renderTitles(activityTitles);
