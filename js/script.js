let age = 20
var course = "BBIT"
const university = "Strathmore";

if(true){
    let time = "10:00 AM";
    var day = "4th";
    const year = 2026;
}
console.log(day);
/**
 * A function to calculate area of a rectangle 
 * @param {int} height 
 * @param {int} width 
 * @returns {int}area
 */

function calculateArea(height, width) {
    if (height == null) {
        console.log("Height missing!");
    } else if (width == null) {
        console.log("Width missing!");
    } else {
      area = height * width;
    }
            return area;
}

    //console.log("Calculating area...")
    //alert("fuction called/executed");
console.log(calculateArea(20, 3));//one output 50
console.log(calculateArea(20));//one output width
console.log(calculateArea());//height missing/??

// function expression
const add = function(number_1, number_2) {
    return number_1 + number_2 ;
}
console.log(add(4, 2));
//arrow function
const multiply = (x, y) => x * y;

console.log(multiply(2, 5));
/*javascript array*/
const scores = [45 ,56 , 67, 67 ,78];
//access array_name[index]
//78
console.log(scores[4]);
//67
console.log(scores[2]);
//45
console.log(scores[0]);
//56
console.log(scores[1])
let student_names = ["omondi", "wafula", "kiprotich", "nyambane", "toipan"];
//print out kiprotich on the console window
console.log(student_names[2]);
let governors = [
    [47, "Johnson Sakaja"],
    [1, "AbdullSwamad Sheriff"],
    [21, "Irungu Kangata"],
];
//print out the county numder 1 is AbdullSwamad Sheriff
console.log("The governnor of county number " + governors[1][0] + " is " + governors[1][1]);
//map (perform an operation on each element)
let double =scores.map(x => x *2); //multiply each score by 2
console.log(double );
//properties
//The class has students (student_names)
console.log("The class has " + student_names.length + " students");
//Kenya has b governors
console.log("Kenya has " + governors.length + " governors");
//for
for(let index in scores){
    console.log(scores[index]);
}
//for of
for(let score of scores){
    console.log(score);
}
//for each
scores.forEach(function(score){ 
    console.log("Score: " + score);
});
const student = {
    name: "Mark",
    age: 20,
    passed: true,
    grade: "A",
    "admission number": "222550", 
    course: "BBIT",
    group: "2A",                  
    attendance: 20,
    addAttendance: function(){
        this.attendance = this.attendance + 1;
    }
};

console.log('My name is',
    student.name, "from",
    student["admission number"],   
    "university"
);
//TODO
//a method in the object
student.addAttendance(); //add attendance by 1
console.log(student.attendance); //21

//array of objects
let bbit_2b_students = [
    {adm: 222550, name: "Mark"},
    {adm: 222551, name: "Eddie"},
    {adm: 222552, name: "Cyril"},
];
//print out the name of all students in bbit 2b using loop
bbit_2b_students.forEach(function(student) {
    console.log(student.name);
});
// getting the keys of an object as an array
console.log(Object.keys(student));
// getting the values of an object as an array
console.log(Object.values(student));
// getting the both  keys and values  of an object as an array
console.log(Object.entries(student));


/*DOM - Document Object Model*/
console.log(document);

// Elements on our page (variables)
const heading = document.querySelector("#mainHeading");
console.log(heading);

const previewImage = document.querySelector("img");
console.log(previewImage);

const aboutSection = document.getElementById("about");
console.log(aboutSection);

//all sections
const allSections = document.querySelectorAll("section");
console.log(allSections);

const allNavLinks = document.querySelectorAll("nav a");
console.log(allNavLinks);
//getting element
let aboutParagraph = document.querySelector("#about p");

//change its text 
aboutParagraph.textContent = "This text was changed!";
aboutParagraph.style.color = "blue";