console.log(3 < 5)
console.log(3 > 5)
// comparison operators are >, < , >=,<=,===,!== here == also works but it use to automatic type  conversion
console.log(5 == "5")
// order of operations 

// if statements 
if (true) {
    console.log("IF STATEMENTS")
}
//  IT WILL PRINTS 

// IF WITH FALSE 
if (false) {  // WITH FALSE THE STATEMENTS CAN'T EXCUTED SO HERE WE USE THE ELSE BLOCK OF CODE
    console.log("if statements")
}
else {
    console.log("NOW PRINTS")
}

if (31 >= 18) {
    console.log("YOU CAN DRIVE A CAR")
} else { console.log("YOU CANT DRIVE A CAR") }

// else if statements
if(31>=1){
    console.log("YES YOU CAN DRIVE A CAR")
}
else if(32>=2){
    console.log("YES YOU CAN DRIVE A  CAR AS A PAST")
}
else{
console.log("YOU CANT DRIVE A CAR ")
}
// one if statements  problem
const number = -2
if(number>=0){
    console.log("THE NUMBER GREATER THAN ZERO")
}
else if (number<0){
    console.log("NUMBER IS LESS THAN A ZERO")
}
else{
    console.log("INVALID SELECTION")
}

//logical operators are &&, || , ! 

console.log(Math.random(1,100))






// discount get or not 
let ispremium = false
let customertotalspent =1000
if(ispremium || customertotalspent>100){
    console.log("YESN THE PERSON GETS THE DISCOUNT")
}
else{
    console.log("NO DISCOUNT")
}


let computerguess=Math.random()
if(computerguess<0.5){
    console.log("HEADS")
}
else{
    console.log("TAILS")
}
let userpassword="Vinay@123"
let securepassword

if(userpassword.length>=8){
    securepassword=true
}
else{
    securepassword=false
}
console.log(securepassword)

let day =  1
let dayys = ""
if(day===0){
    dayys = "WEEKEND"
}
else  if(day===6 || day<=6){
    dayys = "WEEKDAY"
}
else{
   dayys = "INVALID SELECTION"
}
console.log(dayys)

let studentsmarks=90
let result=""
if(studentsmarks>=90){
    result = "1ST RANK"
}
else if(studentsmarks>=80 && studentsmarks<90){
    result = "2ND RANK"
}
else if (studentsmarks>=70 && studentsmarks<80){
    result = "3RD RANK"
}
console.log(result)