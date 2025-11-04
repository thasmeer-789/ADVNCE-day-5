function add(a,b){
    console.log("calculating...");
    return a+b;
}

let cache={};
function memoAdd(a,b){
if(cache[key]){
    console.log("getting from cache...");
    return cache[key];
}else{
    let result = add(a,b);
    cache[key] = result;
    return result;
}
}

console.log(memoAdd(10,25));
console.log(memoAdd(10,25));
console.log(memoAdd(5,7));
