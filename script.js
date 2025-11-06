
let n = prompt("Enter the value which is want to factorial: ")

let fact = 1;
for( i = 1; i <= n; i++){
    fact *= i;
    console.log("Factorial of " + i + " is = " + fact);
}