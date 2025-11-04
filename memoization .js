// function add(a,b){
//     console.log("calculating...");
//     return a+b;
// }

// let cache={};
// function memoAdd(a,b){
//     let key = a+ ","+b;
// if(cache[key]){
//     console.log("getting from cache...");
//     return cache[key];
// }else{
//     let result = add(a,b);
//     cache[key] = result;
//     return result;
// }
// }

// console.log(memoAdd(10,25));
// console.log(memoAdd(10,25));
// console.log(memoAdd(5,7));



// function add(a, b) {                    // (1)
//   console.log("calculating...");        // (2)
//   return a + b;                         // (3)
// }

// let cache = {};                         // (4)

// function memoAdd(a, b) {                // (5)
//   let key = a + "," + b;                // (6)

//   if (cache[key]) {                     // (7)
//     console.log("getting from cache...");// (8)
//     return cache[key];                  // (9)
//   } else {
//     let result = add(a, b);             // (10)
//     cache[key] = result;                // (11)
//     return result;                      // (12)
//   }
// }

// console.log(memoAdd(10, 25));           // (13)
// console.log(memoAdd(10, 25));           // (14)
// console.log(memoAdd(5, 7));             // (15)


function square(n){
    console.log("calculating...");
    return n*n;
}

let cache={};

function memoSquare(n) {
    let key =n;
    if(cache[key]){
        console.log("getting from cache...");
        return cache[key];
    }else{
        let result = square(n);
        cache[key]=result;
        return result;
    }
}

console.log(memoSquare(5));
console.log(memoSquare(2));
console.log(memoSquare(6));
