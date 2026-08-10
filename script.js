

let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");

let turn0 = true;

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box clicked");

        if (turn0) {
            box.innerText = "O";
            box.classList.add("text-yellow-300"); 
            turn0 = false;
        } else {
            box.innerText = "X";
            box.classList.add("text-white");
            turn0 = true;
        }

       box.disabled = true;

const winner = checkWinner();

if (!winner) {
    checkDraw();
}
    });
});

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (
            pos1Val !== "" &&
            pos1Val === pos2Val &&
            pos2Val === pos3Val
        ) {
            setTimeout(() => {
                alert(`Player ${pos1Val} wins!`);
            }, 100);

            return true;
        }
    }

    return false;
};

const checkDraw = () => {
    if (Array.from(boxes).every(box => box.innerText !== "")) {
        setTimeout(() => {
            alert("It's a draw!");
        }, 100);
    }
};

const resetGame = () => {
    turn0 = true;
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        // Clean up styling classes added during play
        box.classList.remove("text-yellow-300", "text-white");
    });
    console.log("Game Reset");
};

const newGame = () => {
    resetGame();
    console.log("New Game Started");
};

resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", newGame);
