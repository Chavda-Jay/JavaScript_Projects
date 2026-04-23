let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options =["stone","paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
    //stone,paper,scissors
};

const drawgame = () => {
    console.log("game was draw.");
    msg.innerText = "Game Was Draw. Play Again !!!";
    msg.style.backgroundColor = "pink";
}

const showwinner = (userwin,userChoice,CompChoice) => {
    if(userwin)
    {
        userScore++;
        userScorepara.innerText = userScore;
        console.log("You Win !!!");
        msg.innerText = "You Win !!!";
        msg.style.backgroundColor = "Green";
    }
    else
    {
        compScore++;
        compScorepara.innerText = compScore;
        console.log("You Lose ...");
        msg.innerText = "You Lose...";
        msg.style.backgroundColor = "Red";
    }
};

const playgame = (userChoice) => {
    console.log("user choice = ",userChoice);
    //generate computer choice -> modular
    const CompChoice = genCompChoice();
    console.log("comp choice = ",CompChoice);

    if(userChoice === CompChoice)
        {
            //draw Game
            drawgame();
        }
        else
        {
            let userwin = true;
            if(userChoice === "stone")
            {
                //scissors,paper
               userwin = CompChoice === "paper" ? false : true;
            }
            else if(userChoice === "paper")
                {
                    //rock,scissors
                userwin = CompChoice === "scissors" ? false : true; 
                }
            else
            {
                //rock,paper
               userwin = CompChoice === "rock" ? false : true;
            }
              showwinner(userwin);
        }
};

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",() =>{
        const userChoice = choice.getAttribute("id");
        playgame(userChoice);
    });
});


