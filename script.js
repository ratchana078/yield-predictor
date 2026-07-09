function showInputPage(){

document.getElementById("landing").style.display="none";

document.getElementById("inputPage").style.display="flex";

}

function calculateYield(){

let C=parseFloat(document.getElementById("carbon").value);

let N=parseFloat(document.getElementById("nitrogen").value);

let error=document.getElementById("error");

let result=document.getElementById("result");

error.innerHTML="";
result.innerHTML="";

if(isNaN(C)||isNaN(N)){

error.innerHTML="Please enter both values.";

return;

}

if(C<=0||N<=0){

error.innerHTML="Please enter positive values only.";

return;

}

let yieldValue=(17.97*C)+(0.069*C*N)-(0.51*N);

// Above 99%

if(yieldValue>99){

result.style.background="#ffebee";
result.style.color="red";

result.innerHTML="⚠️ Carbon and Nitrogen values are not correct.<br><br>Predicted Yield : "+yieldValue.toFixed(2)+"%";

return;

}

// Above 50%

if(yieldValue>50){

result.style.background="#E8F5E9";
result.style.color="green";

}

// 50 or below

else{

result.style.background="#FFEBEE";
result.style.color="red";

}

result.innerHTML="Predicted Yield : "+yieldValue.toFixed(2)+"%";

}