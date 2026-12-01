// Select the three elements from the page
const welcomeForm = document.querySelector("#welcome-form");
const nicknameInput = document.querySelector("#nickname-input");
const welcomeMessage = document.querySelector("#welcome-message");
// Run when the form is submitted
function handleWelcomeSubmit(event) {
  event.preventDefault();
  const nickName = nicknameInput.value.trim();
  if (nickName === "") {
    welcomeMessage.textContent = "Enter a fictional nickname.";
    return;
  }
  welcomeMessage.textContent = "Welcome to the Learning Hub, " + nickName + "!";
}

// Listen for the form being submitted
welcomeForm.addEventListener("submit", handleWelcomeSubmit);
