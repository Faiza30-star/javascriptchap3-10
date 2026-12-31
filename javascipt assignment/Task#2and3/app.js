
// Chap#3

// Q1
var age = 35;
alert("I am " + age + " years old");

// Q2
var visitCount = 14;
alert("You have visited this site " + visitCount + " times");

// Q3
var birthYear = 1990;
document.write("My birth year is " + birthYear + "<br>");
document.write("Data type of my declared variable is number");
//Q4
var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5;
document.write(visitorName + " ordered " + productTitle + "(s) on XYZ Clothing store.");

//chap4
//Q1
var name = "Faiza", age = 35, city = "Karachi";
//Q2
//Legal variable names
var username;
var myAge;
var first_name;
var $price;
var marks123;
//illegal variable name
// var 123name;
// var my-name;
// var first name;
// var @email;
//Q3

document.write("<h1>Rules for naming JS variables</h1>");

document.write("Variable names can only contain numbers, $ signs, underscores and letters.<br>");

document.write("Variables must begin with a letter, $ sign or underscore. For example $name, _name or name.<br>");

document.write("Variable names are case sensitive.<br>");

document.write("Variable names should not be JS keywords.");

//Chap5
//Q1
var num1 = 20;
var num2 = 10;

var sum = num1 + num2;

document.write("Addition: " + sum);
//Q2
var num1 = 20;
var num2 = 10;

// Subtraction
var subtraction = num1 - num2;
document.write("Subtraction: " + subtraction + "<br>");

// Multiplication
var multiplication = num1 * num2;
document.write("Multiplication: " + multiplication + "<br>");

// Division
var division = num1 / num2;
document.write("Division: " + division + "<br>");

// Modulus
var modulus = num1 % num2;
document.write("Modulus: " + modulus + "<br>");


//Q3
// a. Declare a variable
var number;

// b. Show variable value
document.write("Value after variable declaration is: " + number + "<br>");

// c. Initialize variable
number = 5;

// d. Show initial value
document.write("Initial value: " + number + "<br>");

// e. Increment variable
number++;

// f. Show value after increment
document.write("Value after increment is: " + number + "<br>");

// g. Add 7
number = number + 7;

// h. Show value after addition
document.write("Value after addition is: " + number + "<br>");

// i. Decrement variable
number--;

// j. Show value after decrement
document.write("Value after decrement is: " + number + "<br>");

// k. Remainder after dividing by 3
var remainder = number % 3;

// l. Show remainder
document.write("The remainder is: " + remainder);

//Q4
var ticketPrice = 600;
var buyingTickets = 5;

var totalCost = ticketPrice * buyingTickets;

document.write("Total cost of buying 5 tickets is: " + totalCost + " PKR");

//Q5
var number = 5;

document.write("Multiplication Table of " + number + "<br><br>");

document.write(number + " x 1 = " + number * 1 + "<br>");
document.write(number + " x 2 = " + number * 2 + "<br>");
document.write(number + " x 3 = " + number * 3 + "<br>");
document.write(number + " x 4 = " + number * 4 + "<br>");
document.write(number + " x 5 = " + number * 5 + "<br>");
document.write(number + " x 6 = " + number * 6 + "<br>");
document.write(number + " x 7 = " + number * 7 + "<br>");
document.write(number + " x 8 = " + number * 8 + "<br>");
document.write(number + " x 9 = " + number * 9 + "<br>");
document.write(number + " x 10 = " + number * 10 + "<br>");


//Q6
// Celsius to Fahrenheit
var celsius = 25;

var fahrenheit = (celsius * 9/5) + 32;

document.write(celsius + "°C is " + fahrenheit + "°F<br>");

// Fahrenheit to Celsius
var tempFahrenheit = 77;

var tempCelsius = (tempFahrenheit - 32) * 5/9;

document.write(tempFahrenheit + "°F is " + tempCelsius + "°C");

//Q7
// Price of items
var priceItem1 = 500;
var priceItem2 = 1000;

// Ordered quantities
var quantityItem1 = 2;
var quantityItem2 = 3;

// Shipping charges
var shippingCharges = 250;

// Calculate total cost
var totalCost = (priceItem1 * quantityItem1) + (priceItem2 * quantityItem2) + shippingCharges;

// Display receipt
document.write("<h2>Shopping Cart Receipt</h2>");
document.write("Price of Item 1: " + priceItem1 + "<br>");
document.write("Quantity of Item 1: " + quantityItem1 + "<br>");
document.write("Price of Item 2: " + priceItem2 + "<br>");
document.write("Quantity of Item 2: " + quantityItem2 + "<br>");
document.write("Shipping Charges: " + shippingCharges + "<br>");
document.write("Total Cost: " + totalCost);
//Q8
var totalMarks = 1100;
var marksObtained = 825;

var percentage = (marksObtained / totalMarks) * 100;

document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%");

//Q9
var usDollars = 10;
var saudiRiyals = 25;

var totalPKR = (usDollars * 104.80) + (saudiRiyals * 28);

document.write("Total Currency in Pakistani Rupees: " + totalPKR + " PKR");


//Q10
var number = 5;

var result = ((number + 5) * 10) / 2;

document.write("Final Result: " + result);
//Q11
var currentYear = 2026;
var birthYear = 2000;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("They are either " + age1 + " or " + age2 + " years old.");

//Q12
var radius = 5;
var pi = 3.142;

// Circumference
var circumference = 2 * pi * radius;

// Area
var area = pi * radius * radius;

document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area);

//Q13
var favoriteSnack = "Chips";
var currentAge = 20;
var maximumAge = 80;
var amountPerDay = 2;

// Calculate lifetime supply
var totalSnacks = (maximumAge - currentAge) * 365 * amountPerDay;

document.write("Favorite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Maximum Age: " + maximumAge + "<br>");
document.write("Amount Per Day: " + amountPerDay + "<br>");

document.write("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maximumAge);

//CHAP6-9
//Q1

var a = 10;

document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("........................................<br><br>");

// Pre-Increment
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Post-Increment
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Pre-Decrement
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// Post-Decrement
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a);

//Q2
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
//Q3
var userName = prompt("Enter your name");

alert("Welcome " + userName);
//Q4

//Q5
var number = prompt("Enter a number");

if (number === "" || number === null) {
    number = 5;
}

number = Number(number);

document.write("Multiplication Table of " + number + "<br><br>");

document.write(number + " x 1 = " + number * 1 + "<br>");
document.write(number + " x 2 = " + number * 2 + "<br>");
document.write(number + " x 3 = " + number * 3 + "<br>");
document.write(number + " x 4 = " + number * 4 + "<br>");
document.write(number + " x 5 = " + number * 5 + "<br>");
document.write(number + " x 6 = " + number * 6 + "<br>");
document.write(number + " x 7 = " + number * 7 + "<br>");
document.write(number + " x 8 = " + number * 8 + "<br>");
document.write(number + " x 9 = " + number * 9 + "<br>");
document.write(number + " x 10 = " + number * 10);

//Q6
// a. Subject names
var subject1 = prompt("Enter first subject name");
var subject2 = prompt("Enter second subject name");
var subject3 = prompt("Enter third subject name");

// b. Total marks
var totalMarks = 100;

// c, d. Obtained marks
var marks1 = Number(prompt("Enter obtained marks in " + subject1));
var marks2 = Number(prompt("Enter obtained marks in " + subject2));
var marks3 = Number(prompt("Enter obtained marks in " + subject3));

// e. Calculate total and percentage
var obtainedMarks = marks1 + marks2 + marks3;
var total = totalMarks * 3;
var percentage = (obtainedMarks / total) * 100;

// Display result
document.write("<h2>Marks Sheet</h2>");

document.write(subject1 + " = " + marks1 + " / 100<br>");
document.write(subject2 + " = " + marks2 + " / 100<br>");
document.write(subject3 + " = " + marks3 + " / 100<br>");

document.write("Total Marks = " + total + "<br>");
document.write("Obtained Marks = " + obtainedMarks + "<br>");
document.write("Percentage = " + percentage + "%");


//Task3: Student report card

 // Student Information
var studentName = prompt("Enter Student Name");
var studentClass = prompt("Enter Class");
var rollNumber = prompt("Enter Roll Number");

// Subject Information
var totalSubjects = 3;
var totalMarks = 100;

var subject1 = prompt("Enter First Subject Name");
var subject2 = prompt("Enter Second Subject Name");
var subject3 = prompt("Enter Third Subject Name");

// Obtained Marks
var marks1 = Number(prompt("Enter marks for " + subject1));
var marks2 = Number(prompt("Enter marks for " + subject2));
var marks3 = Number(prompt("Enter marks for " + subject3));

// Calculate Result
var obtainedMarks = marks1 + marks2 + marks3;
var maximumMarks = totalSubjects * totalMarks;
var percentage = (obtainedMarks / maximumMarks) * 100;

// Pass or Fail (assuming 40% passing marks)
var result;

if (percentage >= 40) {
    result = "Pass";
} else {
    result = "Fail";
}

// Display Report Card
document.write("<h1>Student Report Card</h1>");

document.write("Student Name: " + studentName + "<br>");
document.write("Class: " + studentClass + "<br>");
document.write("Roll Number: " + rollNumber + "<br>");
document.write("Total Number of Subjects: " + totalSubjects + "<br><br>");

document.write("<h3>Subject Marks</h3>");

document.write(subject1 + ": " + marks1 + "<br>");
document.write(subject2 + ": " + marks2 + "<br>");
document.write(subject3 + ": " + marks3 + "<br><br>");

document.write("Total Marks Obtained: " + obtainedMarks + "<br>");
document.write("Maximum Total Marks: " + maximumMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Examination Result: " + result);


