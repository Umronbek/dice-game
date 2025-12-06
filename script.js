const player0 = document.querySelector('.player--0 '),
player1 = document.querySelector('.player--1'),

 
diceImg = document.querySelector('.dice'),
btnNew = document.querySelector('.btn--new'),
btnRoll = document.querySelector('.btn--roll'),
btnHold = document.querySelector('.btn--hold')
let currentScore = 0
let activePlayer = 0
let score = [0,0]

diceImg.style.display = 'none'

function currentPlayer(){
    currentScore = 0
        document.querySelector(`#current--${activePlayer}`).textContent = 0
        activePlayer = activePlayer == 1 ? 0 : 1
        player0.classList.toggle("player--active")
        player1.classList.toggle("player--active")
}

btnRoll.addEventListener("click", ()=>{
    diceImg.style.display = 'block'
    const random = Math.floor(Math.random()*6+1)
    diceImg.src = `./dice-${random}.png`
    if (random !== 1) {
       currentScore += random
       document.querySelector(`#current--${activePlayer}`).textContent = currentScore
    }else{
        currentPlayer()
    }
   

})


btnHold.addEventListener("click" , ()=>{
    if(score[activePlayer] >= 10){
        document.querySelector(`.player--${activePlayer}`).classList.add('player--winner')
    }
    score[activePlayer] += currentScore
    document.querySelector(`#score--${activePlayer}`).textContent = score[activePlayer]
    currentPlayer()
    
})