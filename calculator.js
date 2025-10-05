// --- 1. Implement Arithmetic Functions ---

function add(number1, number2) {
    return number1 + number2;
}

function subtract(number1, number2) {
    return number1 - number2;
}

function multiply(number1, number2) {
    return number1 * number2;
}

function divide(number1, number2) {
    if (number2 === 0) {
        return "Error: Division by zero";
    }
    return number1 / number2;
}


// Function to get inputs and display result, avoiding repetition
function calculateAndDisplay(operationFunction) {
    // Get inputs and ensure Input Validation (parseFloat and default to 0)
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    
    // Perform calculation
    const result = operationFunction(number1, number2);
    
    // Display the result in the #calculation-result span
    document.getElementById('calculation-result').textContent = result;
}


// --- 2. Attach Event Listeners ---

document.getElementById('add').addEventListener('click', function() {
    calculateAndDisplay(add);
});

document.getElementById('subtract').addEventListener('click', function() {
    calculateAndDisplay(subtract);
});

document.getElementById('multiply').addEventListener('click', function() {
    calculateAndDisplay(multiply);
});

document.getElementById('divide').addEventListener('click', function() {
    calculateAndDisplay(divide);
});