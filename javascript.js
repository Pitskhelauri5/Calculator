const displayEl = document.querySelector("#display");
const buttons = document.querySelectorAll("#buttons button");
let firstNumber = "";
let secondNumber = "";
let operator = null;

function calculate (a, b, op) {
    const num1 = Number(a);
    const num2 = Number(b);

    if (op === "+") return num1 + num2;
    if (op === "-") return num1 - num2;
    if (op === "*") return num1 * num2;
    if (op === "/") return num2 === 0 ? "Error" : num1 / num2; 
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        //1.Numbers
        if (button.dataset.num !== undefined) {
            if (operator === null) {
                firstNumber += button.dataset.num;
                displayEl.textContent = firstNumber;
            } else {
                secondNumber += button.dataset.num;
                displayEl.textContent = secondNumber;
            }
            return;
        }
        //2.Operators
        if (button.dataset.op !== undefined) {
            if (firstNumber === "") return;
            operator = button.dataset.op;
            return; 
        }
        //3.Clear
        if (button.id === "clear") {
            firstNumber = "";
            secondNumber = "";
            operator = null;
            displayEl.textContent = "0";
            return;
        }
        //4.Equals
        if (button.id === "equals") {
            if (firstNumber === "" || secondNumber === "" || operator === null) return;
            const result = calculate(firstNumber, secondNumber, operator);
            displayEl.textContent = result;

            firstNumber = result === "Error" ? "" : String(result);
            secondNumber = "";
            operator = null;
        }
    });
});
