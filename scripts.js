const buttons = document.querySelectorAll('button');
const display = document.getElementById('result');

buttons.forEach(button => {
    button.addEventListener('click', () => {
            let value = button.textContent;

            if(value === 'CE'){
                currentValue = "";
                display.textContent = "0";
            }else if(value === '='){
                try {
                    let result = eval(currentValue);
                    display.textContent = result;
                }catch {
                    display.textContent = "Error";
                    currentValue = "";
                }
            }else{
                if(display.textContent === "0"){
                    currentValue = value;
                }
                else{
                    currentValue += value;
                }
                display.textContent = currentValue;
            }
    });
});































// function openCalc(){
//     const num1 = parseFloat(prompt("Enter first number: "));
//     const num2 = parseFloat(prompt("Enter second number: "));
//     const operator =promp("Enter operator (+, *, -,/): ");

//     if(num1 == NaN || num2 == NaN){
//         return;
//     }

//     let result = 0;
    
//     switch (operator){
//         case "+":
//             result = num1 + num2;
//             break;
//         case "-":
//             result = num1-num2;
//             break;
//         case "*":
//             result = num1*num2;
//             break;
//         case "/":
//             result = num2 === 0 ? "cannot divide by 0" : (num1/num2);
//             break;
//         default:
//             result = "You did not enter the correct operator"
//     }
//     alert("Your Calculated value is " +result);
// }