// // Spread Operator
// let arr=[1,2,4,4,5]


// function avg(a,b,c ){
//     return a+b+c/3
// }

// let a=avg(...arr)
// console.log(a)

// let array=[1,2,3,...arr,67,76]
// console.log(array)

// let copy=[...arr]
// console.log(copy)


// // creating objects with spread objects

// let obj1={
//     name:"Masood",
//     age:77,
//     fav_sub:"Python"
// }

// console.log(obj1)

// // obj2={}
// // obj2.name="Ali khan"
// // obj2.age=obj1.age
// // obj2.fav_sub="Javascript"

// let obj2={...obj1,age:32}
// console.log(obj2)


// // Async Javascript Example
// console.log("Hi this is me!");

// setTimeout(() => {
//    console.log("Print after 3 sec") 
// }, 3000);

// console.log("Masood From Peshawar")

// // Call back function

// // Call back function is that function which is passed as an argument in another function.

// function greet(name,callback){
//    console.log("Hello " + name)

//    callback();
// }

// function saybye(){
//     console.log("Good Bye!")
// }

// greet("Masood",saybye)


// function UploadPhoto(callback){
//     setTimeout(() => {
//        console.log("Photo uploaded") 
//     }, 2000);
//     callback();
// }

// UploadPhoto(()=>{
//     console.log("Post Created")
// });

//  promises



// function fetchuser(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("Masood")
//         },2000);

//     })
// }

// fetchuser()
//     .then((user)=>{
//         console.log(user)
//     })
// .catch((error)=>{
//     console.log(error)
// })



//  javascript  map 

let array=[1,2,3,45,6]

array.map((value)=>{
    console.log(value * 3)
})


let a=[1,2,3,4,5]
// Filter Javascript
let a2=a.filter((value)=>{
    return value>3
})
console.log(a2)


let a3=a.reduce((value1,value2)=>{
    return value1 + value2
})
console.log(a3)



if (1==="1"){
    console.log("I am True")
}
else {
    console.log("I am False")
}