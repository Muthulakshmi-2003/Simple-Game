
//Please click button
const button_1 = document.getElementById("btn_1");
const overlays = document.querySelector(".overlay");
const popup_box = document.querySelector(".popup");
const readyButton = document.getElementById("btn_2");
const gameStart = document.querySelector(".game_start");
const resultPage = document.getElementById("final")

const resultsDiv = document.querySelector(".result")
//User Input Selection
const inputForm = document.getElementById("input_form");
//comparson choice 
const computerOption = document.getElementById("computerChoice");
const yourOption = document.getElementById("yourChoice");
resultsDiv.style.textAlign = "center";
resultsDiv.style.color = "black";

//arrow back icon
const arrowImg = document.querySelector(".arrow_img");

function goBack(){
 window.location.href = "index.html"; 
}
//are you ready to play
const okbtn = document.getElementById("okbtn")
//button _1
button_1.addEventListener("click", function () {
  overlays.style.display = "block";
  popup_box.style.display = "block";
    arrowImg.style.display = "block";
 
})
//ready button
readyButton.addEventListener("click", function () {
  overlays.style.display = "block";
  gameStart.style.display = "block";
   popup_box.style.display = "none";
   
})

//emoji rain
   const emojis = ["👍","💖","😎","😍","🥰","🤩","🥳","😽","❤️‍🔥","❤️","💙"];
   function createEmoji(){
    const emo = document.createElement("div");
    emo.className = "emojii";
    emo.textContent =  emojis[Math.random()*emojis.length|0];
    emo.style.left = Math.random()*100+"%";
    emo.style.fontSize = (1+Math.random()*2)+"rem"
    emojiBox.appendChild(emo);
    setTimeout(()=>emo.remove(),5000);
   }
   setInterval(createEmoji,250);









  //   const emojiBox = document.getElementById("emojiBox");

  // // display emojis one below another
  // emojis.forEach(emoji => {
  //   let span = document.createElement("div"); // div makes it block → goes top to bottom
  //   span.textContent = emoji;
  //   emojiBox.appendChild(span);
  // });
    
  //  }


//main gaming code
okbtn.addEventListener("click", function () {

  overlays.style.display = "block";
  resultsDiv.style.display = "block";
  gameStart.style.display = "none";
  
const program = (computer)=>{
   let playerChoice = inputForm.value;
 if (playerChoice && playerChoice.trim() !== "") 
 {
  let playerOne = playerChoice.trim().toLowerCase();
 if (playerOne == "rock" || playerOne == "paper" || playerOne == "scissor") {
      let computerChoice = Math.floor(Math.random() * 3);
      let array = ["rock", "paper", "scissor"]
      let computer = array[computerChoice];
      // Check the game result
      let finalStage = "";
      if (playerOne === computer) {
        finalStage = "Tie Game";
         createEmoji()
      } else if (
        (playerOne === "scissor" && computer === "rock") ||
        (playerOne === "rock" && computer === "paper") ||
        (playerOne === "paper" && computer === "scissor")
      ) {
        finalStage = ` Computer Choice : ${computer}\n Your Choice: ${playerOne} \n Sorry!, Computer Win The Game .....`;
          createEmoji()
      } else {
          createEmoji()
        finalStage = ` Computer Choice : ${computer} \n   Your Choice : ${playerOne} \n Well Done You Win the Game.......` ;
      }
      resultPage.append(finalStage);
    }
    else{
      alert("Incorrect Statement .Fill correct statement!!");
       location.reload();
    }
 }
 else{
  alert("Fill the Input Box")
  location.reload();
 }
}
program(resultsDiv)
})





// const emoji = document.createElement("div");
//     emoji.className = "emoji";;
//     emoji.innerText = emojis[Math.floor(Math.random()*emojis.length)];
//       emoji.style.display = "flex";
//       emoji.style.flexDirection = "row";
//       emoji.style.gap = "10px";
//       emoji.style.fontSize = Math.random() * 50+ 50 + "px";
    
//     emoji.style.animationDuration = Math.random() * 3 + 2 + "s";
//     document.body.appendChild(emoji);
//     //set time interval
//     setTimeout (() => emoji.remove(),5000);

  //  function setEmojiRain(){
  //   const rain = setInterval(createEmoji,200);
  //   setTimeout(() => clearInterval(rain), 3000);
  //  }




