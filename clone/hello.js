let mypromise= new Promise(function(resolve,reject){
    let a = true;
    if(a==true){
        resolve("success")
    }else{
        reject("failed")
    }
}
);
mypromise.then(function(successMessage){
    console.log(successMessage)

}).catch(function(failureMessage){
    console.log(failureMessage)
});
async function name(){
    return "hello world";
    
}
name().then(function(value){
    console.log(value);
}).catch(function(reject){
    console.log(reject);
});
function greet(callback) {
  console.log("Hello");
  callback();   
}

function bye() {
  console.log("Bye");
}

greet(bye);

  
