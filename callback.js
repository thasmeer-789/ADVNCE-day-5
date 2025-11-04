// callback = a function that is passed
//  as an argument to another function.

// used to handle asynchronus operations:
// 1.reading a file
// 2.network requests
// 3.interacting with databases

// "hey, when you're done ,call this next."

hello(leave);


function hello(callback){
    console.log("hello");
    callback();
    
}
function leave(){
    console.log("leave now"); 
}
function goodBye(){
    console.log("goodBye");
    
}
sum(displayInfo,5,5)


function sum(callback,x,y){
    let result =x+y;
    callback(result);
}
function displayInfo(result){
    console.log(result);
}


setTimeout(function(){
    console.log("timer");    
},5000);

function x(y) {
    console.log("x");
    y();
}

x(function y(){
    console.log("y");
});


function attach(){
let count=0;
document.getElementById("clickMe").addEventListener("click",function xyz(){
    console.log("button Clicked",++count);
})
}
attach();  