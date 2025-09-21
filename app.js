// 1
let studentNames1 = [];

// 2
let studentNamesObj = new Array();

// 3
let strings = ["apple", "banana", "cherry"];

// 4
let numbers = [1, 2, 3, 4, 5];

// 5
let booleans = [true, false, true, false];

// 6
let mixed = ["hello", 123, true, null];

// 7
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h1>Qualifications:</h1>");
document.write("<ol>");
for (let i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
}
document.write("</ol>");

// 8
let studentNames = ["Ali", "Ahmed", "Usman"];
let scores = [350, 400, 450];
for (let i = 0; i < studentNames.length; i++) {
    let percentage = (scores[i] / 500) * 100;
    document.write(studentNames[i] + " scored " + scores[i] + " out of 500. Percentage: " + percentage + "%<br>");
}

// 9
let colors = ["red", "green", "blue"];
document.write("Initial colors: " + colors.join(", ") + "<br>");

// a
let color = prompt("Enter color to add to beginning:");
colors.unshift(color);
document.write("After adding color to beginning: " + colors.join(", ") + "<br>");

// b
color = prompt("Enter color to add to end:");
colors.push(color);
document.write("After adding color to end: " + colors.join(", ") + "<br>");

// c
colors.unshift("yellow", "orange");
document.write("After adding two colors to beginning: " + colors.join(", ") + "<br>");

// d
colors.shift();
document.write("After deleting first color: " + colors.join(", ") + "<br>");

// e
colors.pop();
document.write("After deleting last color: " + colors.join(", ") + "<br>");

// f
let index = prompt("Enter index to add color:");
color = prompt("Enter color:");
colors.splice(index, 0, color);
document.write("After adding color at index " + index + ": " + colors.join(", ") + "<br>");

// g
index = prompt("Enter index to delete color(s):");
let count = prompt("Enter number of colors to delete:");
colors.splice(index, count);
document.write("After deleting " + count + " color(s) at index " + index + ": " + colors.join(", ") + "<br>");

// 10
let studentScores = [450, 350, 400];
studentScores.sort(function(a, b) {
    return a - b;
});
document.write("Sorted scores: " + studentScores.join(", ") + "<br>");

// 11
let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
let selectedCities = cities.slice(0, 3);
document.write("Selected cities: " + selectedCities.join(", ") + "<br>");

// 12
let arr = ["This ", " is ", " my ", " cat"];
let str = arr.join("");
document.write("String: " + str + "<br>");

// 13
let fifo = [];
fifo.push("first");
fifo.push("second");
fifo.push("third");
document.write("FIFO: " + fifo.shift() + "<br>");
document.write("FIFO: " + fifo.shift() + "<br>");
document.write("FIFO: " + fifo.shift() + "<br>");

// 14
let lifo = [];
lifo.push("first");
lifo.push("second");
lifo.push("third");
document.write("LIFO: " + lifo.pop() + "<br>");
document.write("LIFO: " + lifo.pop() + "<br>");
document.write("LIFO: " + lifo.pop() + "<br>");

// 15
let manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");
for (let i = 0; i < manufacturers.length; i++) {
    document.write("<option>" + manufacturers[i] + "</option>");
}
document.write("</select>");