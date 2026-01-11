////////////////////  🟢 Section A: Counting & Printing  ///////////////////////
var x = "////////🟢 Section A: Counting & Printing////////"
console.log(x)
//////////// Write a program to print numbers from 1 to 10. ////////
var x = "//Write a program to print numbers from 1 to 10//"
console.log(x)
for (var i = 0; i < 11; i++) {
    console.log(i);
}

////////// Write a program to print numbers from 10 to 1.////////////
var x = "//Write a program to print numbers from 10 to 1//"
console.log(x)

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


///////////   Write a program to print numbers from 5 to 15.//////////////
var x = "//Write a program to print numbers from 5 to 15//"
console.log(x)
for (var i = 5; i < 16; i++) {
    console.log(i);
}

///////////// Write a program to print numbers from 0 to 20.///////////////
var x = "//Write a program to print numbers from 0 to 20//"
console.log(x)
for (var i = 0; i < 21; i++) {
    console.log(i);
}

////////////////////  🟡 Section B: Even & Odd Numbers ///////////////////////
var x = "////////🟡 Section B: Even & Odd Numbers////////"
console.log(x)
///////////// Write a program to print all even numbers from 1 to 20.///////////////
var x = "//Write a program to print all even numbers from 1 to 20.//"
console.log(x)

for (var i = 0; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
///////////// Write a program to print all odd numbers from 1 to 20.///////////////
var x = "//Write a program to print all odd numbers from 1 to 20.//"
console.log(x)
for (var i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}
///////////// Write a program to print numbers divisible by 5 from 1 to 50.///////////////
var x = "//Write a program to print numbers divisible by 5 from 1 to 50.//"
console.log(x)
for (var i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}
////////////////////  🟠 Section C: Calculations Using Loop ///////////////////////
var x = "////////🟠 Section C: Calculations Using Loop////////"
console.log(x)
///////////// Write a program to find the sum of numbers from 1 to 10.///////////////
var x = "//Write a program to find the sum of numbers from 1 to 10//"
console.log(x)
var sum = 0;
for (var i = 1; i <= 10; i++) {
    sum = sum + i;
}
console.log("Sum =", sum);

/////////////Write a program to find the sum of even numbers from 1 to 20.///////////////
var x = "//Write a program to find the sum of even numbers from 1 to 20.//"
console.log(x)
var sum = 0;

for (var i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        sum = sum + i;
    }
}
console.log("Sum of even numbers =", sum);

///////////// Write a program to print the square of numbers from 1 to 10.///////////////
var x = "// Write a program to print the square of numbers from 1 to 10.//"
console.log(x)
for (var i = 1; i <= 10; i++) {
    console.log(i + " square = " + (i * i));
}
////////////////////   🔵 Section D: Multiplication Tables ///////////////////////
var x = "//////// 🔵 Section D: Multiplication Tables////////"
console.log(x)
///////////// Write a program to print the table of 2..///////////////
var x = "//Write a program to print the table of 2.//"
console.log(x)
for (var i = 1; i <= 10; i++) {
    console.log("2 x " + i + " = " + (2 * i));
}
///////////// Write a program to print the table of 5.////////////////
var x = "//Write a program to print the table of 5.//"
console.log(x)
for (var i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}
///////////// Write a program to print the table of a given number (take input from the user)////////////////
var x = "//Write a program to print the table of a given number (take input from the user)//"
console.log(x)
var num = prompt("Enter a number to print its table:");
num = Number(num);
for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
////////////////////   🔴 Section E: Thinking Questions ///////////////////////
var x = "//////// 🔴 Section E: Thinking Questions////////"
console.log(x)
///////////// Write a program to count how many numbers between 1 and 50 are even.///////////////
var x = "//Write a program to count how many numbers between 1 and 50 are even.//"
console.log(x)
var count = 0;

for (var i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        count = count + 1;
    }
}
console.log("Total even numbers =", count);
///////////// Write a program to count how many numbers between 1 and 100 are divisible by 3.///////////////
var x = "//Write a program to count how many numbers between 1 and 100 are divisible by 3.//"
console.log(x)
var count = 0;

for (var i = 1; i <= 100; i++) {
    if (i % 3 === 0) {
        count = count + 1;
    }
}

console.log("Total numbers divisible by 3 =", count);