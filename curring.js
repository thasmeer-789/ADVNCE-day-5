// let multiply = function (x,y){
//     console.log(x*y)
// }
 let multiply =function(x){
      return function(y){
          console.log(x*y)
      }
 }
 multiply(5)(15);
   

// let multiplyByTwo=multiply(2);
// multiplyByTwo(5);
