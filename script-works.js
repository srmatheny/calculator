
    const display = document.getElementById('display');
    const numberButtons = document.querySelectorAll('.number');
    const operatorButtons = document.querySelectorAll('.operator');
    const clearButton = document.getElementById('clear');
    const equalsButton = document.getElementById('equals');

    let currentInput = '';
    let previousInput = '';
    let operator = null;

    numberButtons.forEach(button => {
        button.addEventListener('click', () => appendNumber(button.dataset.value));
    });

    operatorButtons.forEach(button => {
        button.addEventListener('click', () => setOperator(button.dataset.value));
    });

    clearButton.addEventListener('click', clearDisplay);
    equalsButton.addEventListener('click', calculateResult);


    function appendNumber(num) {
        currentInput += num;
        display.value = currentInput;
    };

    function setOperator(op) {
        if (currentInput === '') return;
        if (previousInput !== '') calculateResult(); // Handle chained operations
        previousInput = currentInput;
        currentInput = '';
        operator = op;
    };

    function clearDisplay() {
        currentInput = '';
        previousInput = '';
        operator = null;
        display.value = '';
    };

    function calculateResult() {
        if (previousInput === '' || currentInput === '' || operator === null) return;

        const num1 = parseFloat(previousInput);
        const num2 = parseFloat(currentInput);
        let result;

        switch (operator) {
            case '+': result = num1 + num2; break;
            case '-': result = num1 - num2; break;
            case '*': result = num1 * num2; break;
            case '/': 
                if (num2 === 0) {
                    display.value = 'Error';
                    return;
                }
                result = num1 / num2; 
                break;
            default: return;
        }
        currentInput = result.toString();
        previousInput = '';
        operator = null;
        display.value = currentInput;
    };


