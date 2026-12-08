function greet(name){
    console.log(`Hi ${name}`)
}
greet("abc")  // normal functions 
// arrow functions 

const hi =  ()=>{
    console.log("hi")

}
hi()

// arrow function with parameters
const add =(a,b)=>{
    return a+b
}
let result=add(2,100)
console.log(result)


// function add1(a,b){
//     return a+b
// }
// let result1 = add1(1,100)
// console.log(result1)


// Q1. Create an arrow function that takes a name as a parameter and returns "Hello " + name.
const names = (name)=>{
    return `Hello ${name}`
}
let q=names("John")
console.log(q)

// arrow functions in map filter for each and 
const myarray=[1,2,3,4,5]
myarray.forEach((a)=>{
    console.log(a)
})
const even=myarray.filter((a)=>{
    if(a%2==0){
        return a 
    }
})
const odd=myarray.filter((b)=>{
    if(b%2!==0){
        return b 
    }
})
console.log(odd)
console.log(even)

// Q2. Create an arrow function that takes one number and returns its square.
const square = (a)=>{
    return a*a
}
let resultss=square(4)
console.log(resultss)

// Q3. Create an arrow function that takes a number and returns whether it is even.
const evens = (a)=>{
    if(a%2===0){
        return true
    }
    else{
        return false
    }
}
let iseven=evens(4)
console.log(iseven)

// Q4. Create an arrow function that takes three numbers and returns their average.
const average=(a,b,c)=>{
    return (a+b+c)/3
}
let Average=average(1,2,3)
console.log(Average)

// Q5. Create an arrow function that takes two numbers and returns the bigger number.
const bigger = (a,b)=>{
    if(a>=b){
        return a 
    }
    else{
        return b
    }
}
let Bigger = bigger(1,100)
console.log(Bigger)