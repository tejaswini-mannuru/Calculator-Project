let inputbox = document.getElementById("input-box");

function insertvalue(input){
    inputbox.value += input;
}

function clearResponse(){
    inputbox.value = "";
}

function deleteResponse(){
    inputbox.value = inputbox.value.slice(0,-1);
}

function calculate(){
    try{
        inputbox.value = eval(inputbox.value);
    }

    catch{
        inputbox.value = "Error";
    }
}