// Variables
let age = 20;
var course = "BBIT";
const university = "Strathmore";

// Scope Example
if (true) {
    let time = "10:00 AM";
    var day = "4th";
    const year = 2026;
}

console.log(day);

// Function to calculate area of a rectangle
function calculateArea(height, width) {

    if (height == null) {
        console.log("Height missing!");
        return null;
    }

    if (width == null) {
        console.log("Width missing!");
        return null;
    }

    let area = height * width;
    return area;
}

console.log(calculateArea(20, 3));
console.log(calculateArea(20));
console.log(calculateArea());

// Function Expression
const add = function (number_1, number_2) {
    return number_1 + number_2;
};

console.log(add(4, 2));

// Arrow Function
const multiply = (x, y) => x * y;

console.log(multiply(2, 5));

// Arrays
const scores = [45, 56, 67, 67, 78];

console.log(scores[4]);
console.log(scores[2]);
console.log(scores[0]);
console.log(scores[1]);

let student_names = [
    "omondi",
    "wafula",
    "kiprotich",
    "nyambane",
    "toipan"
];

console.log(student_names[2]);

let governors = [
    [47, "Johnson Sakaja"],
    [1, "AbdullSwamad Sheriff"],
    [21, "Irungu Kangata"]
];

console.log(
    "The governor of county number " +
    governors[1][0] +
    " is " +
    governors[1][1]
);

// Map
let double = scores.map(score => score * 2);
console.log(double);

// Array Properties
console.log("The class has " + student_names.length + " students");
console.log("Kenya has " + governors.length + " governors");

// Loops
for (let index in scores) {
    console.log(scores[index]);
}

for (let score of scores) {
    console.log(score);
}

scores.forEach(function (score) {
    console.log("Score: " + score);
});

// Object
const student = {
    name: "Mark",
    age: 20,
    passed: true,
    grade: "A",
    "admission number": "222550",
    course: "BBIT",
    group: "2A",
    attendance: 20,

    addAttendance: function () {
        this.attendance++;
    }
};

console.log(
    "My name is",
    student.name,
    "from",
    student["admission number"],
    "university"
);

// Call object method
student.addAttendance();
console.log(student.attendance);

// Array of Objects
let bbit_2b_students = [
    { adm: 222550, name: "Mark" },
    { adm: 222551, name: "Eddie" },
    { adm: 222552, name: "Cyril" }
];

// Print all student names
bbit_2b_students.forEach(function (student) {
    console.log(student.name);
});

// Object Methods
console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));

/* DOM - Document Object Model */

console.log(document);

// Select Elements
const heading = document.querySelector("#mainHeading");
console.log(heading);

const previewImage = document.querySelector("img");
console.log(previewImage);

const aboutSection = document.getElementById("about");
console.log(aboutSection);

const allSections = document.querySelectorAll("section");
console.log(allSections);

const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks);

// About Paragraph
let aboutParagraph = document.querySelector("#about p");

aboutParagraph.textContent = "This text was changed!";
aboutParagraph.style.color = "blue";

// Update Image Attributes
previewImage.setAttribute("title", "This is the title of the image");
previewImage.setAttribute("alt", "This is the alternate text of the image");

console.log(previewImage.alt);
console.log(previewImage.title);


let changeTextBtn = document.querySelector("#changeTextBtn");
let demoText = document.querySelector("#demoText");

changeTextBtn.addEventListener("click", function () {
    console.log("Someone clicked me");
    demoText.textContent ="I have been changed when you clicked";
    demoText.style.color = "orange";
    demoText.style.fontSize = "10px";
});

// use case 2
let highlightSectionBtn = document.querySelector("#highlightSectionBtn");
highlightSectionBtn.addEventListener("click", function () {
    //one
    document.querySelectorAll("section").classList.toggle("section-highlight");
    //highlight all the section
    //document.querySelectorAll("section").classList.toggle("section-highlight");
    document.querySelectorAll("section").forEach(function (section) {
        section.classList.toggle("section-highlight");
    });
})
//get the textbox with id nameInput
document.querySelector("#nameInput").addEventListener("input", function (event) {
    
    document.querySelector("#LiveOutput").textContent = 
    "Hello " + document.querySelector("#nameInput").value + "!";
});