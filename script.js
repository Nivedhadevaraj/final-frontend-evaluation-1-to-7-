let count = 0;

function updateDisplay(){

document.getElementById("count").innerText = count;

let message = document.getElementById("message");

if(count < 0){
message.innerText = "Low Count";
}
else if(count > 10){
message.innerText = "High Count";
}
else{
message.innerText = "";
}

}

function increase(){
count++;
updateDisplay();
}

function decrease(){
count--;
updateDisplay();
}

function reset(){
count = 0;
updateDisplay();
}




// task 5
document.getElementById("userForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    document.getElementById("result").innerHTML =
    "Name: " + name + "<br>Email: " + email;

});



