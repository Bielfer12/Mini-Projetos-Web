let computerNumber 
let userNumbers = []
let attempts = 0
let attempMax = 10

function init() {
    computerNumber = Math.floor(Math.random() * 100 + 1)
}

function compareNumbers() {
    const userNumber = Number(document.getElementById('inputBox').value)
    userNumbers.push(userNumber)
    
    document.getElementById('guesses').innerHTML = userNumbers
    if (attempts < attempMax) {
        if (userNumber > computerNumber) {
            document.getElementById('textOutput').innerHTML = 'your number is to High'
            document.getElementById('inputBox').value = '' 
        }else if (userNumber < computerNumber) {
            document.getElementById('textOutput').innerHTML = 'your number is to LOW'
            document.getElementById('inputBox').value = '' 
        }else {
            document.getElementById('textOutput').innerHTML = 'YEAAA YOU WIN'
            document.getElementById('inputBox').setAttribute('Readonly','Readonly')
        }
        attempts += 1
        document.getElementById('attempts').innerHTML = attempts
    } else {
        document.getElementById('textOutput').innerHTML = 'YTOU LOSE ! EXPIRED ATTEMPS : 10'
        document.getElementById('inputBox').setAttribute('Readonly','Readonly')
    }
    
}
