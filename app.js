let boxes= document.querySelectorAll(".box");
let resetgame = document.querySelector("#resetgame");
//X and O turn 
let turnO=true;
//to store winning sequence
const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const checkwinner=()=>{
    for(let pattern of winpattern){
      let pos1val=boxes[pattern[0]].innerText;
      let pos2val=boxes[pattern[1]].innerText;
      let pos3val=boxes[pattern[2]].innerText;
      
      if(pos1val!="" && pos2val!="" && pos3val!=""){
        if(pos1val===pos2val && pos2val===pos3val){
            console.log("winner",pos1val);
            alert(`Winner is: ${pos1val}`);
            disableBoxes();
        }
      }
    }
};

const resetGame = () => {
    turnO = true;
    for (let box of boxes) {
        box.innerText = "";
        box.disabled = false;
    }
};

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was print");
        if(turnO){
            box.innerText="O";
            turnO=false;
        
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});

resetgame.addEventListener("click", resetGame);