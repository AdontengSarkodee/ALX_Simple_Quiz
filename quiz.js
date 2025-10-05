// Detailed Instruction 1: Start with the Function Declaration
function checkAnswer() {
    // Detailed Instruction 2: Identify the Correct Answer
    const correctAnswer = "4";

    // Detailed Instruction 3: Retrieve the User’s Answer
    // Select the checked radio button with name="quiz"
    const selectedChoice = document.querySelector('input[name="quiz"]:checked');
    
    // Initialize userAnswer; will be empty string if no choice is selected
    let userAnswer = '';
    
    if (selectedChoice) {
        // Access the value property of the selected radio button
        userAnswer = selectedChoice.value;
    }

    // Get the feedback element
    const feedbackElement = document.getElementById('feedback');

    // Handle case where no answer is selected
    if (!userAnswer) {
        feedbackElement.textContent = "Please select an answer.";
        feedbackElement.style.color = "#ffc107"; // Orange/Warning color
        return;
    }
    
    // Detailed Instruction 4: Compare the User’s Answer with the Correct Answer
    if (userAnswer === correctAnswer) {
        // Correct answer branch
        feedbackElement.textContent = "Correct! Well done.";
        feedbackElement.style.color = "#28a745"; // Green for success

    } else {
        // Incorrect answer branch
        feedbackElement.textContent = "That's incorrect. Try again!";
        feedbackElement.style.color = "#dc3545"; // Red for error
    }
}

// Detailed Instruction 5: Add an Event Listener to the Submit Button
// Select the "Submit Answer" button
const submitButton = document.getElementById('submit-answer');

// Add a click event listener, passing the checkAnswer function (without parentheses)
submitButton.addEventListener('click', checkAnswer);