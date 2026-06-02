// Grab the display element from the HTML DOM
const display = document.getElementById("display");
// Adds the clicked button value onto the end of the current diplay value
function appendToDisplay(input) {
    display.value += input;
}
// Clears the display window entirely
function clearDisplay() {
    display.value = "";
}
// Evaluates the string on screen as a math problem 
function calculateResult() {
    try {
        // eval() takes string expressions (like "7+5*2") and evaluates them directly
        display.value = eval(display.value);
    } catch (error) {
        // Displays error if a user inputs something mathematically invalid (e.g., "7++*5")
        display.value = "Error";
    }
}