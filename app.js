
let nameA = prompt("What is your name?");

if (!nameA) {
    alert("Invalid Name");
} else {
    alert(`hello ${nameA} wellcome to our page`);
}

let name1 = prompt("whats your name");
if(name1){
    alert(`hello ${name1} wellcome to our page`);
}else{
    alert("Invalid Name");
}

// Age checker
let age  = prompt("how old are you?");
if (age <18){
    alert(`you are not eligible`);
}else{
    alert(`"Welcome!"`);
}

let  = prompt("Are you sure you want to delete this item? (yes/no)");

if (confirm.toLowerCase() === "yes") {
    alert("Item deleted successfully.");
} else {
    alert("Item deletion cancelled.");
}


let confirm =prompt("are you sure you want to delete this file?");
if ( confirm === "ok") {
    alert("item Deleted");

}else{
    alert("Action Cancelled");
}

let a = prompt("entr a fiset number");
let b = prompt("enter a second number");
let sum = a + b;
alert(`the sum of ${a} and ${b} is ${sum}`);


let username = prompt("entrr your username");
let password = prompt("enter your password");
if (username ==="admin" && password === "1234") {
    alert("Lodin Successful");
}else {
    alert("Invalid Credentials");
}

let num = prompt("check even or odd number");
if (num%2 ==0){
    alert(`${num} is an even number`);
}else{
    alert(`${num} is an odd number`);
}


let discount = prompt("enter your discount ");
if (discount == "yes"){
    alert("you get 10% discount");

}
else if(discount == "no"){
alert ("keep original price");
}

let question = prompt("what is the capital of india");
if(question ==="bhopal"){
    alert("correct answer");
}else{
    alert("Wrong Ansewer");
}


. Logout Confirmation
Simulate logout using a function
Use confirm()
• OK → “Logged out successfully”
• Cancel → “You are still logged in”

let logout = confirm("Are you sure you want to log out?");

if (logout) {
    alert("Logged out successfully");
} else {
    alert("You are still logged in");
}



let password1 = prompt("enter your password");
if(password1.length < 6){
    alert("Weak Password");}
else{
    alert("Strong Password");
}



let confirmation = prompt("Do you want to subscribe? (yes/no)");

if (confirmation.toLowerCase() === "yes") {
    alert("ask for email using prompt()");

}else if (confirmation.toLowerCase() === "no"){
    alert("maybe next time");
}





let name = prompt("ENTER YOUR NAME");
let age = prompt("ENTER YOUR AGE");
alert(`Hello ${name}, you are ${age} years old! confirm your details`);
