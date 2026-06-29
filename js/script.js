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
            li.textContent = wishlistInputValue;

            button.addEventListener("click", function () {

                li.remove();

            });

            li.appendChild(button);
            //we append the list to the ul
            wishlistItems.appendChild(li);
            //finally we clear what the user typed in the input field
            wishlistInput.value = "";

        }

    });

    // case 6b - removing items from the wishlist
    let deleteButtons = document.querySelectorAll("#wishlistItems button");
    console.log(deleteButtons);
    //iterate a.ka. loop through the buttons
    deleteButtons.forEach(button => {
        //console.log ("delete button clicked");
        //how domwe get the first list item in an unordered list
        //given that ul has an id of #wishlistItems
        //#wishlistItems li
        //#wishlistItems>li
        //wishlistItems li:first

        //querySelectorAll returns the first matching element 
        //let first_li = document.querySelector("#wishlistItems li");// first one
        //first_li.remove();

        this.closest("li").remove();
        //button.parentElement.remove();
    } );
});
//case 7 - submit form / validation
//show what someone filled in the form
let submitButton = document.querySelector("#feedbackForm button");
let feedbackForm = document.querySelector("#feedbackForm");
feedbackForm.addEventListener("submit", event => {
    //prevent the form from being submitted formally
    event.preventDefault();
    //console.log("submit button clicked");

    //get the values filled in the form
    const name = document.querySelector("#fanName").value;
    const email = document.querySelector("#fanEmail").value;
    const message = document.querySelector("#fanMessage").value;

    feedbackOutput.innerHTML = 
    "<strong>  Fan Feedback submitted:</strong><br>" +
    "<p>Name: " + name + "</p>" +
    "<p>Email: " + email + "</p>" +
    "<p>Message: " + message + "</p>"
    ;
    //
    name.value = "";
    email.value = "";
    message.value = "";
    //
    feedbackOutput.classList.add("success-text");
});

//forgotten
let resetBtn = document.querySelector("#resetBtn");
resetBtn.addEventListener("click", event => {
         demoText.textContent =
            "click the button to modify this text using JS";

        demoText.style.color = "black";

        demoText.style.fontSize = "16px";
        //undo the highlight of sections
        //toggle will remove if present or add if absent
        document.querySelectorAll("section").forEach(function (section) {
            //section.classList.toggle("section-highlight");
            section.classList.remove("section-highlight");
});
});