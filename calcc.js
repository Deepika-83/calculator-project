function appendToDisplay(value){
    document.getElementById("display").value +=value;

}
function outputDisplay(){
    let expression=document.getElementById("display").value;
    try{ 
    let res=eval(expression);
    document.getElementById("display").value=res;
    }
    catch(error){
        document.getElementById("display").value="Error";
    }
}
function backSpace(){
    let display=document.getElementById("display");
    display.value=display.value.slice(0,-1);
}
function clearDisplay(){
    document.getElementById("display").value="";
}