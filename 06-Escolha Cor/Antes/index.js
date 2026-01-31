let colors = ['Red','Blue','Purple','Yellow','Green']
let color = document.querySelector('.color')
let btn = document.getElementById('btn')

btn.addEventListener('click', function() {
    const randomColor = getRandom()

    document.body.style.background = colors[randomColor.toFixed(0)]

    color.textContent = colors[randomColor.toFixed(0)]

    console.log(randomColor.toFixed(0))
})

function getRandom() {
    return Math.random() * colors.length    
}
