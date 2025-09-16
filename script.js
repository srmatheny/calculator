
let termOne = 0;
let termTwo = 0;
let tempTerm = null;
let termString = "";
let operator = null;
let result = null;
let isChain = false;
let prevOper = null;
let currentTermString = "";
let previousTermString = "";

numberButtons = document.querySelectorAll(".number");
numberButtons.forEach(button => {
    button.addEventListener("click", () => makeTerm(button.dataset.value));
});

operatorButtons = document.querySelectorAll(".operator");
operatorButtons.forEach(button => {
    button.addEventListener("click", () => setOperator(button.dataset.value));
});

clearButton = document.getElementById("clear");
clearButton.addEventListener("click", clearDisplay);

clearACButton = document.getElementById("clearAC");
clearACButton.addEventListener("click", clearAC);

const equalsButton = document.getElementById('equals');
equalsButton.addEventListener('click', calculateResult);

function calculateResult()  {
    
    result = operate(operator, termOne, termTwo);
    display.value = "";
    display.value = result;

    result = 0;
    termOne = 0;
    termTwo = 0;

    isChain = false;            //these two flags are redundant indicators 
    prevOper = null;            //of a chain equation - reset to false or null
   
};

function setOperator(input) {
    console.log(input);
    operator = input;

    if (prevOper)   {
        result = operate(prevOper, termOne, termTwo);   
        termString = (result.toString());
        display.value = termString;
        termOne = result;
        tempTerm = termTwo;
        //do i need to reset the flags here...? then i would have to break out or 
        //move the flag setting to the else branch
    } else {
        //clearDisplay();
        termString = "";
        display.value = termString;
    };

    isChain = true;             //these two flags are redundant indicators 
    prevOper = input;           //of a chain equation
    termString = "";
};

function makeTerm(inputKey) {
    termString += inputKey;

    if (operator !== null)   {          //first term already exists, process this as term 2
        termTwo = parseInt(termString);
    } else  {
        termOne = parseInt(termString);
    };
    display.value = termString; 
};

function clearDisplay() {
    window.location.reload();
    //termString = "";
    //display.value = termString;
};

function clearAC()  {
    window.location.reload();
};

//console.log(add(2 , 6));
//console.log(sub(22 , 6));
//console.log(mult(2 , 6));
//console.log(div(12 , 6));

//console.log(operate("+", 3, 6));
//console.log(operate("-", 24, 6));
//console.log(operate("*", 5, 6));
//console.log(operate("/", 18, 3));

function operate(oper, num1, num2)    {
    if (oper === null)  {
        console.log("oper is null");
        //return;
    };

    if (oper === undefined)     {
        console.log("oper is undefined");
        return;
    };

    switch (oper)   {
        case "+": return add(num1, num2);
        case "-": return sub(num1, num2);
        case "*": return mult(num1, num2);
        case "/": 
            if (num2 === 0) {
                display.value = "Error";
                break;
                //return null;
            }
            return div(num1, num2);
    default: display.value = "error";
    //console.log(oper, num1, num2);  
    };
};



function add(num1, num2)    {
    return (num1 + num2);
}

function sub(num1, num2)    {
    return (num1 - num2);
}

function mult(num1, num2)    {
    return (num1 * num2);
}

function div(num1, num2)    {
    if (num2 === 0) return null;
    else return (num1 / num2);
}