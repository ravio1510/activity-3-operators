// ════════════════════════════════════════════════════════════════════════════
// Activity 03 — Operators
// ════════════════════════════════════════════════════════════════════════════

console.log("Activity 03: Operators — keep DevTools (F12) open to see traces.");

// ════════════════════════════════════════════════════════════════════════════
// DEMO — Birth Year Calculator (reference example, read it)
// ════════════════════════════════════════════════════════════════════════════
var year = 2025;
var age = +prompt("What is your age?");
var birthYear = year - age;
alert("Your birth year is " + birthYear);
console.log("Demo:", { year, age, birthYear });

// ════════════════════════════════════════════════════════════════════════════
// EXERCISE 1 — BMI Calculator
// Wired: prompts, calculation, rounded BMI alert.
// TODO: After the BMI alert, alert the BMI category using if / else if / else.
//   - BMI < 18.5  → underweight
//   - 18.5–24.9   → normal weight
//   - 25–29.9     → overweight
//   - >= 30       → obese
// Verify: weight 60 / height 1.7 → "Normal weight". 50 / 1.7 → "Underweight". 90 / 1.7 → "Obese".
// ════════════════════════════════════════════════════════════════════════════
var weight = +prompt("Enter your weight in kg:");
var height = +prompt("Enter your height in meters:");
var BMI = weight / ((height / 100) * (height / 100));
alert("Your BMI is " + Math.round(BMI) + ".");
console.log("Exercise 1:", { weight, height, BMI: BMI.toFixed(1) });




// ════════════════════════════════════════════════════════════════════════════
// EXERCISE 2 — Age in Months (reference example, read it)
// ════════════════════════════════════════════════════════════════════════════
var ageForMonths = +prompt("What is your age?");
var birthMonth = +prompt("What is your birth month? (1-12)");
var curMonth = +prompt("What is the current month? (1-12)");
var months = (ageForMonths * 12) + (curMonth - birthMonth);
alert("You've lived " + months + " months! Live life to the fullest.");
console.log("Exercise 2:", { ageForMonths, birthMonth, curMonth, months });
 
// ════════════════════════════════════════════════════════════════════════════
// EXERCISE 3 — Time Converter
// Wired: hours from totalSeconds.
// TODO: Calculate minutes and seconds using % (modulo), round all three, then
//   alert: totalSeconds + " seconds is " + hrs + " hours, " + mins + " minutes, " + secs + " seconds."
// Verify: input 52000 → "52000 seconds is 14 hours, 27 minutes, 20 seconds."
// ════════════════════════════════════════════════════════════════════════════
var totalMinutes = +prompt("Enter total minutes:");
var hours = Math.floor (totalMinutes / 60);
var remainingMinutes = (totalMinutes % 60);
alert (hours + " hours " + remainingMinutes + " minutes" )

