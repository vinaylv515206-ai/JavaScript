const myarray = [1, 2, 3, 4, 5]
// for (let i = 0; i <= myarray.length - 1; i += 1) {
//     console.log(myarray[i])
// }

// for each 
myarray.forEach(itearte)
function itearte(i,index) {  /// second parameter is index
    console.log(index ,i)
}

myarray.forEach(evenNumber)
function  evenNumber(a){
    if(a%2===0){
        console.log(a)
    }
}

//short cut for "for each" method
myarray.forEach(
    function itearte(i){
        console.log(i)
    }
)


myarray.forEach(
    function even(a){
        if(a%2===0){
            console.log(a)
        }
    }


)

// // access every element in array and multiply with 10 and display
const emptyArray=[]
myarray.forEach(
    function mul(a){
      emptyArray.push(a*10)

    }
)

console.log(emptyArray)

// map method 
const myarray = [1, 2, 3, 4, 5]   // map and filter  creates a new array default
const emptyArray=myarray.map(
    function(a){
        console.log(a)
    }
)


const evenArray=myarray.map(
    function evenArray(a){
        if(a%2===0){
            console.log(a)
        }
    }
)

const mul=myarray.map(
    function mul(a){ 
        console.log(a*10)
    }
)
// filter checks conditions 
const myarray = [1, 2, 3, 4, 5]
const newArray=myarray.filter(
    function(a){
        console.log(a*10)
    }
)

// even numbers with filter 
const evenArray=myarray.filter(
    function(a){
        if(a%2===0){
            return a 
        }
    }
)
console.log(evenArray)   // in this way also  access the result 


// reduce method

const myarray = [1, 2, 3, 4, 5]
let sum = 0
for (let i = 0; i <= myarray.length - 1; i += 1) {
    sum += myarray[i]
}
console.log(sum)

// reduce takes 2 arguments 1 .accumulator 2.arrray values one by one and reduce only accespts return 
const sumArray=myarray.reduce(
    function sum(sum,number){
          return sum+number
    },0
)
console.log(sumArray)


const evenArray=myarray.filter(
    function(a){
        if(a%2===0){
            return a 
        }
    }
)
const oddArray=myarray.filter(
    function(b){
        if(b%2!=0){
            return b
        }
    }
)
console.log(evenArray)
console.log(oddArray)



//  Print numbers using forEach 
 myarray.forEach(
    function printall(a){      // for each does nopt take return 
        console.log(a)
    }
)

let sum=0
myarray.forEach(
    function sums(a){
        sum+=a
       
    }
)
 console.log(sum)


const squareArray=myarray.map(
    function sqaure(a){
        return a*a
    }
)
console.log(squareArray)


const numbers=[10,20,55,44,66,88,100]
const greaterThan50=numbers.filter(
    function gt50(a){
        if(a>50){
            return a 
        }
    }
)
console.log(greaterThan50)

// const Max=numbers.reduce(
//     function maximum(a,b){
//          if(a>b){
//             return b
//          }
//     }
//     return a
// )


// count vowels and consonants 
const s  ="nccjncijkcdnjln"
let v=0
let vowels=[]
let consonants=[]
let c=0
for(let i=0;i<=s.length-1;i+=1){
  if("aeiou".includes(s[i])){
    v+=1
    vowels.push(s[i])
    
  }
  else{
    c+=1
    consonants.push(s[i])
  }
}

console.log(v)
console.log(c)
console.log("vowels count : ", v , "and they are ",`${vowels}`)
console.log("consonats count : ", c, "and they are ",`${consonants}`)

for(let i=0;i<=15;i+=1){
    if(i%2===0){
        console.log("quizz")
    }
    if(i%2===0&&i%3===0){
        console.log("buzz")
    }
    else{
        console.log("quizz buzz")
    }
}

// when we try to copy this file some errors raises because of the duplicate variable names and same array names. So please change the variable names and array names to avoid errors.
