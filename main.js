const choice = ["Rock","Paper","Scissors"];

function result(myChoice , comChoice){
    if ( myChoice=== comChoice){
        return {text:"Tied!!", class:"tie"};
    }
    if((myChoice +1 ) %3 === comChoice){
        return {text:"Computer Won!!", class:"lose"};   
    }else {
        return {text:"You Won!!", class:"win"};   

    }
}

function rpsGame(humanChoice){
    let myChoice = choice.indexOf(humanChoice);
    let comChoice = Math.floor(Math.random() *3);
    let final = result(myChoice,comChoice);
    document.getElementById('message').innerHTML = `Human Choice is ${choice[myChoice]} and Computer choice is ${choice[comChoice]} <br> 
    <span class="${final.class}">${final.text}</span>`;
}      