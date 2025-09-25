// 1. Positive, Negative, Zero
let num = -5;
let result1 = num > 0 ? "Positive" : num < 0 ? "Negative" : "Zero";
console.log(result1);


// 2. Larger of Two Numbers
let a = 15, b = 20;
let result2 = a > b ? `${a} is larger` : a < b ? `${b} is larger` : "Both are equal";
console.log(result2);


// 3. Even or Odd
let number = 7;
let result3 = number % 2 === 0 ? "Even" : "Odd";
console.log(result3);


// 4. Age Group Identifier
let age = 25;
let result4 = age < 13 ? "Child" : age <= 19 ? "Teenager" : age <= 59 ? "Adult" : "Senior Citizen";
console.log(result4);


// 5. Employee Bonus Calculator
let salary = 75000;
let result5 = salary < 50000
  ? `Your bonus is: $${(salary * 0.2).toFixed(2)}`
  : salary <= 100000
  ? `Your bonus is: $${(salary * 0.1).toFixed(2)}`
  : `Your bonus is: $0.00`;
console.log(result5);


// 6. Nested Condition for Discount
let customerType = "member";
let purchase = 200;

let result6 = customerType === "member"
  ? purchase < 100
    ? `Discount: $${(purchase * 0.05).toFixed(2)}\nFinal Price: $${(purchase * 0.95).toFixed(2)}`
    : purchase <= 500
    ? `Discount: $${(purchase * 0.1).toFixed(2)}\nFinal Price: $${(purchase * 0.9).toFixed(2)}`
    : `Discount: $${(purchase * 0.2).toFixed(2)}\nFinal Price: $${(purchase * 0.8).toFixed(2)}`
  : purchase < 500
  ? `Discount: $${(purchase * 0.02).toFixed(2)}\nFinal Price: $${(purchase * 0.98).toFixed(2)}`
  : `Discount: $${(purchase * 0.05).toFixed(2)}\nFinal Price: $${(purchase * 0.95).toFixed(2)}`;
console.log(result6);


// 7. Rock, Paper, Scissors
let userChoice = "rock";
let choices = ["rock", "paper", "scissors"];
let computerChoice = choices[Math.floor(Math.random() * 3)];

let result7 = userChoice === computerChoice
  ? "It's a draw!"
  : userChoice === "rock" && computerChoice === "scissors"
  ? "You win!"
  : userChoice === "scissors" && computerChoice === "paper"
  ? "You win!"
  : userChoice === "paper" && computerChoice === "rock"
  ? "You win!"
  : "You lose!";
console.log(`You chose: ${userChoice}`);
console.log(`Computer chose: ${computerChoice}`);
console.log(`Result: ${result7}`);


// 8. Traffic Signal Action
let signal = "Yellow";
let result8 = signal === "Red" ? "Stop" : signal === "Yellow" ? "Get ready" : signal === "Green" ? "Go" : "Invalid signal";
console.log(result8);


// 9. Largest of Three Numbers
let x = 10, y = 25, z = 15;
let result9 = x > y && x > z ? `${x} is largest` : y > z ? `${y} is largest` : `${z} is largest`;
console.log(result9);


// 10. Leap Year
let year = 2024;
let result10 = year % 400 === 0 ? "Leap Year" : year % 100 === 0 ? "Not a Leap Year" : year % 4 === 0 ? "Leap Year" : "Not a Leap Year";
console.log(result10);


// 11. Validate User Input
let input = "abc";
let result11 = isNaN(input) ? "Invalid input" : input > 0 ? "Positive number" : input < 0 ? "Negative number" : "Zero";
console.log(result11);


// 12. Password Validation
let password = "mypassword123";
let result12 = password.length < 6 ? "Weak password" : password.length <= 10 ? "Moderate password" : "Strong password";
console.log(result12);


// 13. Number Type
let checkNum = 12;
let result13 = checkNum % 2 === 0 && checkNum % 3 === 0 ? "Divisible by both" : checkNum % 2 === 0 ? "Divisible by 2" : checkNum % 3 === 0 ? "Divisible by 3" : "Not divisible by 2 or 3";
console.log(result13);


// 14. Student Performance
let attendance = 60;
let marks = 30;
let result14 = attendance < 75 && marks < 40 ? "Fail due to both" : attendance < 75 ? "Poor attendance" : marks < 40 ? "Fail" : "Pass";
console.log(result14);
