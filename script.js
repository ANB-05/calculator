const display = document.getElementById('display');

function appendToDisplay(inp){
    display.value += inp;
}

function clearDisplay(){
    display.value = "";
}


function calculate(){
    try{
        display.value = eval(display.value);
        col = display.style.color = "red";
        setTimeout(() => {
            display.style.color = "black";
        }, 2000);
        
    }catch(e){
        display.value = "Error"
    }
    
}




