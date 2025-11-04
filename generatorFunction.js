    
    function* seen(){
        for(let i=0;i<=5;i++){
            yield i;
        }
        console.log("loop finished");
    }
    
    for(let x of seen()){
        console.log(x);
    }
    
    // {
    //     yield "hi";
    //     yield "hello"
    //     yield "hy"
    // };
    // for(x of seen()){
    //     console.log(x)
    // }
    
    // let a=seen();
    // console.log(a.next())
    
    // console.log(a.next())
    
    // console.log(a.next())
    // console.log(a.next()) 
    
    
    