// ==================== VARIABLES ====================

let age = 20;
var course = "BBIT";
const university = "Strathmore";

// ==================== SCOPE EXAMPLE ====================

if (true) {
    let time = "10:00 AM";
    var day = "4th";
    const year = 2026;
}

console.log(day);

// ==================== FUNCTIONS ====================

function calculateArea(height, width) {

    if (height == null) {
        console.log("Height missing!");
        return null;
    }

    if (width == null) {
        console.log("Width missing!");
        return null;
    }

    return height * width;
}

console.log(calculateArea(20, 3));
console.log(calculateArea(20));
console.log(calculateArea());

// Function Expression
const add = function (number1, number2) {
    return number1 + number2;
};

console.log(add(4, 2));

// Arrow Function
const multiply = (x, y) => x * y;

console.log(multiply(2, 5));

// ==================== ARRAYS ====================

const scores = [45, 56, 67, 67, 78];

console.log(scores[0]);
console.log(scores[1]);
console.log(scores[2]);

let studentNames = [
    "Omondi",
    "Wafula",
    "Kiprotich",
    "Nyambane",
    "Toipan"
];

console.log(studentNames[2]);

let doubledScores = scores.map(score => score * 2);

console.log(doubledScores);

// For Of Loop
for (let score of scores) {
    console.log(score);
}

// forEach
scores.forEach(function (score) {
    console.log("Score:", score);
});

// ==================== OBJECT ====================

const student = {

    name: "Mark",
    age: 20,
    grade: "A",
    attendance: 20,

    addAttendance: function () {
        this.attendance++;
    }

};

student.addAttendance();

console.log(student.attendance);

// Array of Objects

let students = [

    {
        adm: 222550,
        name: "Mark"
    },

    {
        adm: 222551,
        name: "Eddie"
    },

    {
        adm: 222552,
        name: "Cyril"
    }

];

students.forEach(function (student) {

    console.log(student.name);

});

// Object Methods

console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));


// ==================================================
// DOM AND EVENTS
// ==================================================

document.addEventListener("DOMContentLoaded", function () {

    console.log(document);

    // ==================== SELECT ELEMENTS ====================

    const heading = document.querySelector("#mainHeading");

    const previewImage = document.querySelector("img");

    const aboutSection = document.getElementById("about");

    const allSections = document.querySelectorAll("section");

    const allNavLinks = document.querySelectorAll("nav a");

    // ==================== CHANGE PARAGRAPH ====================

    let aboutParagraph = document.querySelector("#about p");

    aboutParagraph.textContent =
        "GTA VI is expected to bring a larger map and better gameplay.";

    aboutParagraph.style.color = "blue";

    // ==================== IMAGE ATTRIBUTES ====================

    previewImage.setAttribute(
        "title",
        "This is GTA VI"
    );

    previewImage.setAttribute(
        "alt",
        "GTA VI image"
    );

    // ==================== CHANGE TEXT BUTTON ====================

    let changeTextBtn = document.querySelector("#changeTextBtn");

    let demoText = document.querySelector("#demoText");

    changeTextBtn.addEventListener("click", function () {

        demoText.textContent =
            "I have been changed when you clicked.";

        demoText.style.color = "orange";

        demoText.style.fontSize = "25px";

    });

    // ==================== HIGHLIGHT BUTTON ====================

    let highlightSectionsBtn =
        document.querySelector("#highlightSectionsBtn");

    highlightSectionsBtn.addEventListener("click", function () {

        document.querySelectorAll("section")
            .forEach(function (section) {

                section.classList.toggle("section-highlight");

            });

    });

    // ==================== LIVE INPUT ====================

    document.querySelector("#nameInput")
        .addEventListener("input", function () {

            let name = document.querySelector("#nameInput").value;

            document.querySelector("#nameOutput")
                .textContent = "Hello " + name + "!";

        });

    // ==================== CHARACTER COUNTER ====================

    let commentInput = document.querySelector("#commentInput");

    let charCount = document.querySelector("#charCount");

    commentInput.addEventListener("input", function () {

        let count = commentInput.value.length;

        charCount.textContent =
            "Characters typed: " + count;

        if (count > 60) {

            charCount.style.color = "red";

        } else {

            charCount.style.color = "black";

        }

    });

    // ==================== KEYBOARD EVENT ====================

    let keyOutputParagraph =
        document.querySelector("#keyOutput");

    document.addEventListener("keydown", function (event) {

        keyOutputParagraph.textContent =
            "You pressed: " + event.key;

    });

    // ==================== WISHLIST ====================

    let wishlistInput =
        document.querySelector("#wishlistInput");

    let wishlistButton =
        document.querySelector("#wishlistForm button");

    let wishlistItems =
        document.querySelector("#wishlistItems");

    wishlistButton.addEventListener("click", function (event) {

        event.preventDefault();

        let wishlistInputValue =
            wishlistInput.value.trim();

        if (wishlistInputValue !== "") {

            let li = document.createElement("li");

            let button =
                document.createElement("button");

            button.textContent = "Delete";

            button.addEventListener("click", function () {

                li.remove();

            });

            li.textContent = wishlistInputValue + " ";

            li.appendChild(button);

            wishlistItems.appendChild(li);

            wishlistInput.value = "";

        }

    });


    });