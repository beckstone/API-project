// ============================================
// FRONTEND JAVASCRIPT
// This file runs in the user's browser.
// It collects quiz answers and sends them to OUR backend.
// IMPORTANT: This file should NEVER contain your API key!
// ============================================


// TODO 1: Get references to the elements you'll need.
// Hint: use document.getElementById() for each.
// You'll need: form, submit button, result div, result content,
// loading div, error div, and reset button.
const form = document.getElementById("quiz-form");
const submitBtn = document.getElementById("submit-btn");
const resultDiv = document.getElementById("result");
const resultContent = document.getElementById("result-content");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");


// TODO 2: Listen for the form's submit event.
// Use form.addEventListener("submit", async (event) => { ... });
// Inside the listener:
//   a. Call event.preventDefault() to stop the page from refreshing
//   b. Hide the result and error divs
//   c. Show the loading div
//   d. Disable the submit button

// Listen for the form submission
form.addEventListener("submit", async (event) => {
    // Stop the form from refreshing the page
  event.preventDefault();

  // Hide any old results or errors
  resultDiv.classList.add("hidden");
  errorDiv.classList.add("hidden");

   // Show the loading message
  loadingDiv.classList.remove("hidden");
  submitBtn.disabled = true;


// TODO 3: Collect the user's answers from the form.
// Hint: use new FormData(form) and formData.get("name_of_field")
// Build an object like { experience: "...", goal: "...", etc. }
const formData = new FormData(form);
  const answers = {
    experience: formData.get("experience"),
    goal: formData.get("goal"),
    time: formData.get("time"),
    budget: formData.get("budget"),
  };

// TODO 4: Send the answers to your backend using fetch().
// - URL: "/api/recommend"
// - Method: "POST"
// - Headers: { "Content-Type": "application/json" }
// - Body: JSON.stringify(yourAnswersObject)
// Wrap this in a try/catch block.
try {
    const response = await fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(answers),
    });

    // If the backend returned an error, throw so we hit the catch block
    if (!response.ok) {
      throw new Error("Backend failed");
    }

// TODO 5: Handle the response.
// - Check if response.ok is true; if not, throw an error
// - Parse the JSON response with response.json()
const data = await response.json();
// - Display the recommendation in the #result-content div
// - Show the result div
    resultContent.textContent = data.recommendation;
    resultDiv.classList.remove("hidden");
  


// TODO 6: In the catch block, show the error div and log the error.
} catch (err) {
    console.error(err);
    errorDiv.classList.remove("hidden");


// TODO 7: In a finally block, hide the loading div and re-enable the button.
  } finally {
    loadingDiv.classList.add("hidden");
    submitBtn.disabled = false;
  }
});


// TODO 8: Add a click listener to the reset button that:
//   - Resets the form (form.reset())
//   - Hides the result div
   
// Let the user start over
resetBtn.addEventListener("click", () => {
  form.reset();
  resultDiv.classList.add("hidden");
});
