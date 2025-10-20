// Function to add number or operator to display
function addToDisplay(value) {
  document.getElementById("display").value += value;
}

// Function to calculate the result
function calculate() {
  let display = document.getElementById("display");
  let expression = display.value;

  // Check if expression is not empty
  if (expression === "") {
    return;
  }

  try {
    // Calculate the result using eval
    let result = eval(expression);
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}

// Function to clear the display
function clearDisplay() {
  document.getElementById("display").value = "";
}
