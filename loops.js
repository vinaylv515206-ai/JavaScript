while loop 
let i = 1 
while(i<=5){
    console.log(i)
    i+=1
}
// for loop 
for(i=1;i<=5;i+=1){
    console.log(i)
}
let a=[1,4,6,'a','b']
for(let i=0; i<=a.length-1; i+=1){
     console.log(a[i])
}
let b =[1,2,4,5,7,3,6,66,77,889,34]
for(let i = 0; i<=b.length-1;i+=1){
    if(b[i]%2===0){
        console.log(b[i],"is divisible by 2 ")
    }
    else{
        console.log(b[i],"not divisbile by 2 ")
    }
}
let a=[1,2,10]
let total=0
for(let i=0;i<=a.length-1;i+=1){
    total+=a[i]
    
}
console.log(total)

let a=[1,2,22,33,255,6543,566,88,44,6,978,23,564]
let evenset=[]
let oddset=[]
for(let i = 0 ; i<=a.length-1;i+=1){
    if(a[i]%2===0){
        evenset.push(a[i])
    }
    else{
        oddset.push(a[i])
    }
}
console.log(evenset)
console.log(oddset)

let b =[1,2,3]
let mul=[]
for(i=0;i<=b.length-1;i+=1){
    mul.push(b[i]*2)
}
console.log(mul)

let numbers = [10, 20, 30, 40, 50]
for(let i =0; i<=numbers.length-1;i+=1){
    if(i===0){
        console.log(numbers[i])
    }
    if(i===2){
        console.log(numbers[i])
    }
    if(i===numbers.length-1){
        console.log(numbers[i])
    }
}

let animals = ["Dog", "Cat", "Lion", "Tiger", "Elephant"]
let v =0
for(let i=0;i<=animals.length-1;i+=1){
    v+=1
}
console.log(v)
  

let students = ["Ram", "Sam", "John", "David"]
students[1]="kiran"
students[3]="Ravi"
console.log(students)

let numbers = [5, 15, 8, 20, 25, 3, 30]
total=0
let g10=[]
for(let i = 0 ; i<=numbers.length-1;i+=1){
    if(numbers[i]>10){
        total+=1
        g10.push(numbers[i])
    }
}
console.log(total)
console.log(g10)

let colors = ["Red", "Blue", "Green", "Yellow"]
for(let i = 0 ; i<=colors.length-1;i+=1){
    if(colors[i]===colors.length){
    }
}
console.log(colors[i])

let c = [12, 45, 7, 89, 23, 56]
let largest=c[0]
for(let i =0 ; i<=c.length-1;i+=1){
    if(c[i]>largest){
       largest=c[i]
    }
}
console.log(largest)


const qq=[10,20,30]
for(let i = 0;i<=qq.length-1;i+=1){
    if(i===qq.length-1){
        qq[i]=99
    }
}
console.log(qq)

const qw=[1,2,3,4,5]
for(let i = 0 ; i<=qw.length-1;i+=1){
    if(qw[i]===qw.length-1)
}
console.log(qw[i])

const qw=[1,2,3,4,5]
a=[]
for(let i = 0 ; i<=qw.length-1;i+=1){
    if(qw[i]===qw.length)
      a=qw[i]
}
console.log(a)

let w=[1,2,3,4]
let first=w[0]
for(let i=0;i<=w.length-1;i+=1){
    if(w[]===first)
}


let aa=[1,2,3]
for(let i=0;i<=aa.length-1;i+=1){
    aa[i]+=1 
}
console.log(aa)


for(let i =0; i<=10;i+=2){
    console.log(i)
}


let x=[1,2,3]
let x[0]=
for(let i =0 ; x.length-1;i+=1){}


// Find the sum of positive numbers in an array.
let a=[1,50,-5,2,]
let sum=0
for(let i=0;i<=a.length-1;i+=1){
    if(a[i]>0){
        sum+=a[i]
    }
}
console.log(sum)


// Find the sum of negative numbers in an array.
const c=[-2,-4,1,4]
let d=0
for(let i =0 ; i<=c.length-1;i+=1){
    if(c[i]<0){
        d+=c[i]
    }
}
console.log(d)

// Find the sum of elements at even indexes.

const e=[1,2,3,6,7]
let f=0
for(let i=0;i<=e.length-1;i+=1){
    if(i%2===0){
        f+=e[i]
    }
}
console.log(f)

// Find the sum of the first and last elements.
const q=[1,2,3,5]
let sums =0
for(let i =0 ; i<=q.length-1;i+=1){
    if(i===0||i===q.length-1){
        sums+=q[i]
    }
    // if(i===q.length-1){
    //     sums+=q[i]
    // }
}

console.log(sums)

// Find the sum of all numbers greater than 10.

const w=[1,2,3,4,577,6,6,10,4,11]
let greaterThan10=0
let smallerThan10=[]
for(let i=0;i<=w.length-1;i+=1){
    if(w[i]>10){
        greaterThan10+=w[i]
    }
    else if(w[i]<=10){
        smallerThan10.push(w[i])
    }
}

console.log(greaterThan10)
console.log(`This elements less than or equal to 10 ${smallerThan10}`)


const t=[1,2,2,1,4,5,6,7]
let o=[]
let s=0
for(let i=0;i<=t.length-1;i+=1){
    if(!o.includes(t[i])){
        o.push(t[i])
        
    }
    
}
for(let i =0;i<=o.length-1;i+=1){
    s+=o[i]
}

console.log(s)

// find the sum of duplicate elemnts 
const t=[1,2,2,1,4,5,6,7]
let x=[]
let z=[]
let y=0
for(let i=0;i<=t.length-1;i+=1){
    if(z.includes(t[i])){
        x.push(t[i])
    }                                      // check this code 
}

for(let i=0;i<=x.length-1;i+=1){
        y+=x[i]
}
console.log(y)

const a=[1,2,1,2,34]
const b=[33,44,22]
let d=0
c=a.concat(b)
console.log(c)
for(let i =0;i<=c.length-1;i+=1){
    d+=c[i]
}
console.log(d)

// Find the sum of elements greater than the average of an array.
const a=[1,23,4,5,2]
let c=0
for(let i=0;i<=a.length-1;i+=1){
    c+=a[i]
}

let avg=c/a.length
console.log(c)
console.log(avg)
let greaterThanAvg=0
for(let i=0;i<=a.length-1;i+=1){
    if(a[i]>avg){
         greaterThanAvg+=a[i]
    }
}

console.log(greaterThanAvg)

const a = [5, 12, 25, 8, 40, 55, 30, 60]
let sumq=0
for(let i=0;i<=a.length-1;i+=1){
     if(a[i]>10&&a[i]<50){
        sumq+=a[i]
     }
}

console.log(sumq)



// find the sum of smalllest and largest numbers 
const a1 = [15, 3, 45, 8, 22, 1, 60, 10]
let smallest=a1[0]
let largest=a1[0]
for(let i =0 ; i<=a1.length-1;i+=1){
    if(a1[i]>largest){
        largest=a1[i]
    }
    if(a1[i]<smallest){
        smallest=a1[i]
    }
}

console.log(smallest)
console.log(largest)
let sum = smallest+largest
console.log(sum)
/

// if you clone this file then some errors raises because of the duplicate variable names and same array names. So please change the variable names and array names to avoid errors.
