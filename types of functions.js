function vinay() {
    console.log(5 + 5)
}
vinay()
//Function benefits : 1.multiple times we can call the function by its name
let deliveryREsult = ""
function shoppingDiscount() {
    let useramount = 500
    if (useramount >= 500) {
        deliveryREsult = "FREE DELIVERY"
    }
    else {
        deliveryREsult = "DELIVERY CHARGES ARE APPLLY"
    }
    console.log(deliveryREsult)
}
shoppingDiscount()

function simpleCalculator() {
    let userinputs1 = 11
    let userinputs2 = 2
    let useroperator = "+"
    if (useroperator === "+") {
        console.log(userinputs1 + userinputs2)
    }
    else if (useroperator === "-") {
        console.log(userinputs1 - userinputs2)
    }
    else if (useroperator === "*") {
        console.log(userinputs1 * i + userinputs2)
    }
    else if (useroperator === "/") {
        console.log(userinputs1 / userinputs2)
    }
}
simpleCalculator()

let result11 = ""
function passwordcheck() {
    let userpassword = "rgjkku7t5e"
    const actualpassword = "rgjkku7t5e"
    if (userpassword === actualpassword) {
        result11 = "TES"
    }
    else {
        result11 = "NO"
    }
    console.log(result11)

}
passwordcheck()

//FUNCTIONS WITH RETURN STATEMENT

function passwordcheck() {
    let userpassword = "rgjkku7t5e"
    const actualpassword = "rgjkku7t5e"
    if (userpassword === actualpassword) {
        return "TES"
    }
    else {
        return "NO"
    }


}
let result1 = passwordcheck()
console.log(result1)

//Function with parameters
function ADD(a, b, c) {
    return a + b + c
}
let result = ADD(1, 10, 1)
console.log(result)

//default arguments
function add1(a, b, c = 1) {
    return a + b + c
}
let result100 = add1(1, 10)
console.log(result100)

function rectangleArea(l, b) {

    return l * b
}
let result101 = rectangleArea(5, 10)
console.log(result101)



// Write a function that takes a student's name and marks and returns their grade.
function studentGrade(name, marks) {
    if (marks >= 90) {
        return "PASS"
    }
    else {
        return "ABC"
    }


}

let result102 = studentGrade("abc", 90)
console.log(result102)

// return smallest number function
function smallestNumber(a, b, c) {
    if (a <= b && a <= c) {
        return a
    }
    else if (b <= a && b <= c) {
        return b
    }
    else {
        return c
    }
}
let result111 = smallestNumber(0, 0, 2)
console.log(result111)


// total salary function
function calculateSalary(salary, bonus) {
    return salary + bonus
}
let totalsalary = calculateSalary(30000, 10000)
console.log(totalsalary)
// age check
function Age(age) {
    if (age >= 18) {
        return 'A'
    }
    else {
        return 'NO'
    }
}
let resultq1 = Age(100)
console.log(resultq1)


// function greet(name){
//     console.log(`HELLO ${name}`)
// }
// greet("abc")


function greet(name) {
    if (!name) {
        return "HI there"
    }
    else {
        return `HELLO ${name}`
    }

}
console.log(greet("abc"))



const runs = function run() {  // // if function didnt have any name it is called as anonymous function
    console.log("Runs")
}
runs()
const object1 = {
    name: "object",
    x: function a() {
        console.log(5)
    }
}
object1.x()

// callback function [function inside the function]
function a(params) {
    console.log("A")
    params()
}
a(
    function b() {
        console.log("B")
    }

)

// 1 settimeout
setTimeout(function a(){
    console.log("Time out")  // it excutes after 3 seconds and it also async function 
}, 3000);

setInterval(function a (){
    console.log("Interval")   // it excutes for every 3 seconds 
},3000)
