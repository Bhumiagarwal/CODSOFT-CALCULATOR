const display=document.querySelector('.display-content');
let currentInput='0';
let shouldRestDisplay=false;

function updateDisplay(){
    display.textContent=currentInput;
}

function appendToDispla(value){
    if(currentInput==='0'|| shouldRestDisplay){
        currentInput=value;
        shouldRestDisplay=false;
    }else{
        currentInput+=value;
    }
    updateDisplay();
}

function clearDisplay(){
    currentInput='0';
    updateDisplay();
}

function calculate() {
    try {
        // Replace × with * for evaluation
        const expression = currentInput.replace(/×/g, '*');
        currentInput = eval(expression).toString();
        updateDisplay();
    } catch (error) {
        currentInput = 'Error';
        updateDisplay();
        setTimeout(clearDisplay, 1500);
    }
    shouldRestDisplay = true;
}
updateDisplay();
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        
        if (button.classList.contains('clear')) {
            clearDisplay();
        } else if (button.classList.contains('equals')) {
            calculate();
        } else if (button.classList.contains('operator')) {
            // Replace 'x' with '×' for multiplication
            appendToDispla(value === 'x' ? '×' : value);
        } else {
            appendToDispla(value);
        }
    });
});