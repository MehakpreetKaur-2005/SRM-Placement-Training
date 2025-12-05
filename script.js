function redlight(callback)  { 
    document.getElementsByClassName("red")[0].style.backgroundColor="red";
    document.getElementsByClassName("yellow")[0].style.backgroundColor="grey";
    document.getElementsByClassName("green")[0].style.backgroundColor="grey";
    setTimeout(callback, 4000);
}
function yellowlight(callback) {
    document.getElementsByClassName("red")[0].style.backgroundColor="grey";
    document.getElementsByClassName("yellow")[0].style.backgroundColor="yellow";
    document.getElementsByClassName("green")[0].style.backgroundColor="grey";
    setTimeout(callback, 2000);
}
function greenlight(callback) {
    document.getElementsByClassName("red")[0].style.backgroundColor="grey";
    document.getElementsByClassName("yellow")[0].style.backgroundColor="grey";
    document.getElementsByClassName("green")[0].style.backgroundColor="green";
    setTimeout(()=> trafficCycle(),3000);
}
function trafficCycle() {
    redlight(() => {
        yellowlight(() => {
            greenlight(() => {});
        });
    });
}

trafficCycle();

