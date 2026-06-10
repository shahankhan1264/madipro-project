
function textShow(){
   
let mh1= document.getElementById("mh1");
let text1 = document.getElementById("text1");


  if (text1.value === "") {
    mh1.innerText = "First you need to enter text";
  } else {
    mh1.innerText = text1.value;
  }
}