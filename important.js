// Spread Operator
let arr=[1,2,4,4,5]


function avg(a,b,c ){
    return a+b+c/3
}

let a=avg(...arr)
console.log(a)

let array=[1,2,3,...arr,67,76]
console.log(array)

let copy=[...arr]
console.log(copy)


// creating objects with spread objects

let obj1={
    name:"Masood",
    age:77,
    fav_sub:"Python"
}

console.log(obj1)

// obj2={}
// obj2.name="Ali khan"
// obj2.age=obj1.age
// obj2.fav_sub="Javascript"

let obj2={...obj1,age:32}
console.log(obj2)