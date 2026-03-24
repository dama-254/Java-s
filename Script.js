function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return "Error: Division by zero";
    return a / b;
}
let history = [];
function calculate(num1, num2, operator) {
    let result;
    
    // Choose the right function based on the operator
    if (operator === "+") result = add(num1, num2);
    else if (operator === "-") result = subtract(num1, num2);
    else if (operator === "*") result = multiply(num1, num2);
    else if (operator === "/") result = divide(num1, num2);

    // Create a record and push it to the history array
    let record = {
        n1: num1,
        op: operator,
        n2: num2,
        res: result
    };
    history.push(record);

    return result;
}
function showHistory() {
    console.log("All Calculations:");
    console.table(history); // console.table makes it look very organized!
}
// Test the calculator
calculate(10, 5, "+");
calculate(50, 2, "/");
calculate(100, 10, "-");

// Show the results
showHistory();
function handleCalc(op) {
    // 1. Grab the values from the input boxes
    let val1 = parseFloat(document.getElementById('num1').value);
    let val2 = parseFloat(document.getElementById('num2').value);

    // 2. Run the calculation logic you already built
    let finalResult = calculate(val1, val2, op);

    // 3. Update the screen
    document.getElementById('result-display').innerText = "Result: " + finalResult;
    
    // 4. Update the history list on the page
    updateUIHistory();
}

function updateUIHistory() {
    let list = document.getElementById('history-list');
    list.innerHTML = ""; // Clear the old list
    
    history.forEach(item => {
        let li = document.createElement('li');
        li.innerText = `${item.n1} ${item.op} ${item.n2} = ${item.res}`;
        list.appendChild(li);
    });
}