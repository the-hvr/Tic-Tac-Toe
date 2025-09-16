

let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let h2 = document.querySelector("h2");

let turnO = true;                // if turnO is true , player O will be invoked
let count = 0;                  // for draw 


let winnerPatterns = [
    [0, 1, 2],                  //horizontal pattern
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],                  //vertical   pattern

    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],                  //diagonal   pattern
    [2, 4, 6]
]


// click event on boxes
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if (turnO) {
            box.style.color = "red";
            box.innerText = "O";
            turnO = false;
        } else {
            box.style.color = "blue";
            box.innerText = "X";
            turnO = true;
        } box.disabled = true;
        //   checkWinner ();
        count++;

        let isDraw = checkWinner();
        if (count === 9 && !isDraw) {
            console.log("Match is DRAW");
            h2.innerText = "MATCH  DRAW";
            disabledbtn();
        }
    })
})

let playerX = document.querySelector("#playerX");
let playerO = document.querySelector("#playerO");



let disabledbtn = () => {
    for (let box of boxes) {
        box.disabled = true;

    }
}

let X = "X";
// checking winner with patterns
let checkWinner = () => {
    for (let pattern of winnerPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("winner", pos1Val);
                if (pos1Val === X) {
                    console.log(" winner is X");
                    playerX.classList.add("winner");
                    playerO.classList.add("losser");
                    resetBtn.classList.add("over");
                } else {
                    console.log(" winner is O")
                    playerO.classList.add("winner");
                    playerX.classList.add("losser");
                    resetBtn.classList.add("over");
                }
                h2.innerText = `${pos1Val} Wins!`;
                disabledbtn();
                return true; // winner found
            }
        }
    }



}
//reset button working
resetBtn.addEventListener("click", () => {
    for (let box of boxes) {
        turnO = true;
        box.disabled = false;
        box.innerText = "";
        h2.innerText = "";
        count = 0;
    }
    playerX.classList.remove("winner");
    playerO.classList.remove("losser");
    resetBtn.classList.remove("over");
    playerO.classList.remove("winner");
    playerX.classList.remove("losser");
})


let items = [250, 645, 300, 900, 500,];

for (let i = 0; i < items.length; i++) {
    let offer = items[i] / 10;
    items[i] = items[i] - offer;
}
console.log(items);
