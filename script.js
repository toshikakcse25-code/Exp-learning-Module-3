function validateStep1(){

let name = document.querySelector("input[type='text']").value;
let phone = document.querySelector("input[type='tel']").value;

if(name.length < 5){
alert("Name must be at least 5 characters");
return false;
}

if(phone.length != 10){
alert("Phone must be 10 digits");
return false;
}

return true;
}


function validateForm(){

let card = document.getElementById("cardNumber").value;
let cvv = document.getElementById("cvv").value;

if(card.length != 16){
alert("Enter 16 digit card number");
return false;
}

if(cvv.length != 3){
alert("Enter 3 digit CVV");
return false;
}

alert("🎉 Registration Successful!");
return true;
}