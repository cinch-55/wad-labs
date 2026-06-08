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
        return;
    } else if (width == null) {
        console.log("Width missing!");
        return;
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