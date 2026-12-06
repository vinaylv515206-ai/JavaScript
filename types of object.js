const food = {
    name:"biriyani",
    price:250
}
console.log(food)
//access the object 
console.log(food.name)
// we can also update the object
food.name="vegetables"
console.log(food)
//we can also add the property for an exsiting object
food.tax="10%"
console.log(food)
//delete existing property
delete food.tax
console.log(food)

// benefits of Object
// 1.creating , 2.accessing, 3.changing,4.adding,5.deleting
//looks very orgainsed and maintainable

const person={
    fullname:"abc",
    age:31,
    city:"abc city",
    job:"abc job",
    phone:12345678901
}
console.log(person)
// update the person object by city
person.city="cba city"
console.log(person)
//add new property into the exsting person property
person.color="color"
console.log(person)
// accesing the phone number 
console.log(person.phone)
// delete the phone number 
delete person.phone
console.log(person)


const phone =  {
    brand:"smasung",
    model:"s24",
    color:"black",
    price:79999,
    storage:"256GB",
    ram:"16GB",
    camera:"50MP",
    battery:"4000mah",
    screensize:"6.2inch",
    os:"Android",
    is5G:true,
    releaseYear:2024

}
console.log(phone)
// update the ram size
phone.ram="32GB"
console.log(phone)
// add another property
phone.available="YES"
console.log(phone)
// DELETE PPOPERTY
delete phone.is5G
console.log(phone)

const greet={
    name1q:"abc"
}
console.log(`hello ${greet.name1q}`)

const names={
    firstname:"abc",
    lastname:"cba"
}
let result =names.firstname+names.lastname
console.log(result)

const fruits={
    apple:50,
    banana:10,
    dragranfruits:100,
    kiwi:200
}
console.log(fruits.apple+fruits.banana+fruits.dragranfruits+fruits.kiwi)

// objects in detail
// bracket notation iit is same as dot notation
console.log(fruits["apple"])  // it prints it value and same operation are same as dot notation
fruits["apple"]="custard appple"
console.log(fruits)
// add anoother fruit name by bracket notation
fruits["mustard"]=50
console.log(fruits)
delete fruits["mustard"]
console.log(fruits)
// extra features of objects in javascript   i.e is nested object
// accessing nested objects 
const personProfile={
    name:"abc",
    age:"100",
    job:"abc job",
    address:{
        city:"HYD",
        roadNo:"colony A road no 100",
        dRNo:"100-1",
        eligibelTodrive:true
    }
}
console.log(personProfile)

personProfile.address.roadNo="colony A road no 200"
console.log(personProfile)
// add another nested objecct in person profile object
personProfile.address.havecar=true
console.log(personProfile)
//delete nested object
delete personProfile.address.eligibelTodrive
console.log(personProfile)
console.log(typeof fruits)

const objj1={
    x:10
}
const obj2={
    y:20
}

console.log(objj1.x+obj2.y)