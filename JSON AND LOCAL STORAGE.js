//json object is used in any programs 
//syntax
// {
//     "key":"value"
// }
//in json object format functions is not allowed 
//to convert javascript object into json object 
const product={
    name:"iphone",
    model:"17 pro max",
    rating:{
        stars:5
    },
    price:5555555
}
console.log(JSON.stringify(product))
// to its type 
console.log(typeof(JSON.stringify(product)))
//to convert json object into javascriptn object 
const javascriptobject=JSON.stringify(product)
console.log(JSON.parse(javascriptobject))

//local storage
// to store data in local storage 
localStorage.setItem('username','abc')   //  to store in local storage 
console.log(localStorage.getItem('username'))  // to retrive data from local storgae 
const userinfo={
    username:"abc",
    password:"abc@",
    address:"abc colony"
}
localStorage.setItem('infoofuser',JSON.stringify(userinfo))
console.log(JSON.parse(localStorage.getItem('infoofuser')))
localStorage.removeItem('infoofuser')  // it removes all items of localstorage
