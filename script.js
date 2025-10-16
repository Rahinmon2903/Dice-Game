// var result =document.getElementById("player1-result");
// var player1 = document.getElementById("player1");
// var player2 = document.getElementById("player2");
// var player2result =document.getElementById("player2-result");
// var reset = document.getElementById("reset");
// var winningScoreSelect = document.getElementById("playto");

// // document.getElementById("1").innerHTML="10";
//  var id2 =document.getElementById("2");
// document.getElementById("1").dblclick=function(){
//     id2.innerHTML="Player 1 Wins";}


// function myFunction(input) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             var res=input+2;
//             resolve(res);
//             reject("Error");
//         }, 2000);
//     });
// }
// myFunction(10).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// });

// getting Elements From HTML


const playerMove = document.getElementById("player-move");
const player1Score = document.getElementById("player1-score");
const player2Score = document.getElementById("player2-score");
const player1Button = document.getElementById("player1-button");
const player2Button = document.getElementById("player2-button");
const dice = document.getElementById("dice");

//Start Function

const handleStart = () => {
  const playerStart = Math.floor(Math.random() * 2 + 1);
  //console.log(playerStart)
  updateMoves(playerStart === 1 ? "Player-1" : "Player-2");
};

//Update Moves Function

const updateMoves = (player) => {
  //update the player move value

  playerMove.innerText = `${player} To Play`;
  if(player=="Player-1"){
    player1Button.disabled = false;
     player2Button.disabled =true;
  }else{
    player1Button.disabled = true;
    player2Button.disabled =false;

  }
};
// dice roll logic
const buttonclick = (player) =>{
    dice.classList.add("rotate");
    setTimeout(()=> {
        dice.classList.remove("rotate");
        const score = Math.floor(Math.random() * 6 + 1);
        dice.src=`assests/${score}.png`;
        if(player=="Player-1"){
            updateMoves("Player-2");
            total(player,score,player1Score);

        }else{
              updateMoves("Player-1");
              total(player,score,player2Score);

        }

    },1000)
 }
    // scorelogic
    const total=(player,score,playerscore)=>{
        const currentvalue =playerscore.innerText;
        const totalscore = Number(currentvalue) + score;
        playerscore.innerText = totalscore;
        condition(totalscore,player);
        



    }
    // winning condition
    const condition=(scoree,player)=>{
        if(scoree>=10){
            playerMove.innerText=`${player} wins the game`
            player1Button.disabled=true;
              player2Button.disabled=true;



        };

    }
    // reset
    const reset=()=>{
         player1Score.innerText = 0;
        player2Score.innerText = 0;
        dice.src = "assests/1.png";
       handleStart();


    };


