// // // arrays represents set of  any type of values 
 let a = [10, 100, 1000, 10000] // same as indices
 console.log(a)
 console.log(a[0])
 //updateing value in an array
 console.log(a[0] = 1)
// console.log(a)
let b = [1, 'abc', true, { name: "abc" }, [1, 2]]
// console.log(b)
//array properties 
// console.log(b.length)
b.push('a')
console.log(b)
// splice removes values with respective to its index 
b.splice(0,1)    // if we replace 1 with 2 then it removes first two values and so on ....
console.log(b)
b.pop()  // to delete the last element and it didnt take any arguments 

// to do list pratice for arrays
let todo = []
function todoadd(){
todo.push('node.js')
todo.push('javascript')
todo.push('express.js')
todo.push('mongodb')
console.log('Your to do is here :',todo,'and number of tasks ',todo.length)
}
todoadd()

const todo=[]
// add tasks
function todoadd(task){
    todo.push(task)
    console.log(todo)
}

//update to do 
function updatetodo(index,task){
    todo[index]=task
    console.log(todo)
}

// delete to do
function deletetodo(index){

    todo.splice(index,1)
    console.log(todo)
}

function todolasttask(){
    todo.pop()
    console.log(todo)
}
// display to do 
function displaytodo(){
    console.log("Your todo is here: ",todo , " and number of tasks to do : ", todo.length)
}
displaytodo()

todoadd("javascript")
todoadd("node.js")
todoadd("express.js")
todoadd("mongodb")
updatetodo(0,".js")
deletetodo(0,1)
todolasttask()




// const todo=[]
// // add tasks
// function todoadd(){
//     todo.push('javascript')
//     todo.push('node.js')
//     todo.push('express.js')
//     todo.push('mongodb')
//     console.log(todo)
// }
// todoadd()
// //update to do 
// function updatetodo(){
//     todo[0]='javascript.js'
//     console.log(todo)
// }
// updatetodo()
// // delete to do
// function deletetodo(){
//     todo.pop()
//     todo.splice(0,1)
//     console.log(todo)
// }
// deletetodo()
// // display to do 
// function displaytodo(){
//     console.log("Your todo is here: ",todo , " and number of tasks to do : ", todo.length)
// }
// displaytodo()

// arrays in detail
// let a=[1,2,3]
// a.push(4)   // adding element at end 
// a.unshift(100)  //adding elemnt at starting postion 
// a.splice(0,1) // delete particular by jusing index 
// a.pop()  // deleting element from end
// a.shift()  // deleting elemnt from starting position
// a[1]=1000 update using index
// a.splice(1,1,"ABC")  update single elemrnt using splice 
// a.splice(1,2,"abc","//") update mutliple elemrnts by using splice
// console.log(a.includes(2))  find a elemnt in a array 
// console.log(a.includes(100))
// console.log(a.indexOf(2)) returns the index position of element in a array
// console.log(a.indexOf(100))  if the value didnt exsist return -1
// let b =[4,5,6]
// console.log(a.concat(b))  combines two arrays
///
// console.log(eval(a.join("+"))) //it separates the array of elements by user defined and also do adddition
// copy of the array 
// let b = a
// b.push(12) here two arrays are changes 
// let b=a.slice() while copy the arrays create slices and update only one 
// b.push(12)
// give artificial indixes for array of elements 
// let  [b,c,d]=a // give reequired indices 
// console.log(a) //prints the original array
// console.log(b)
// console.log(c)
// console.log(d)
// let  [b, ,d]=a 
// console.log(b)
// console.log(d)
// let [b,...d]=a  // index conatains 1 and d index contains 2 , 3
// console.log(b)
// console.log(d)



const fr=["apple",'pomegranate','guava',"orange"]
fr.push("Abc","Cba")
console.log(fr)
fr.pop()
console.log(fr)

const ar=["b,","c"]
ar.unshift("a")
console.log(ar)
ar.shift()
console.log(ar)

const sp=["a","b","c",'d']
sp.splice(1,2,"x","y")
console.log(sp)
sp.splice(2,2)
console.log(sp)

const nr=["start","next","next","end"]
nr.splice(2,1 ,"middle")
console.log(nr)

const na=[10,20,30,100]
console.log(na.includes(100))

const ae = ["hi", "hello", "hey"]
console.log(ae.indexOf("hello"))

const ar=[1,2]  
const br=[3,4]
console.log(ar.concat(br))

const a=["a"]
const b=["b","c"]
const c =["d"]
console.log(a.concat(b).concat(c))


const a=["javascript","is","joy"]
console.log(a.join())
const nq=[1,2,3,4]
console.log(nq.join("-"))

const aw=[1,2,3,4]
const bw=aw.slice()
bw.push("q")
console.log(bw)
console.log(aw)

const nu=[10,20,30]
const[a,b]=nu
console.log(a)
console.log(b)

const fw=[1,2,3,4]
const[a,,c,d]=fw
console.log(c)

const[x,...y]=fw
console.log(x)
console.log(y)


// here one varaible used many times so that errors occurs so we can use different variable names to avoid errors
// and b are used many times so we can use different variable names to avoid errors
// like that we can use different variable names to avoid errors