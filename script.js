const canvas = document.querySelector("#container")
const button = document.querySelector("button")
const header = document.querySelector("header")

let vpWidth = window.innerWidth
let vpHeight = window.innerHeight - header.offsetHeight
let previousNum = 0

window.addEventListener('resize', () => {
    vpWidth = window.innerWidth
    vpHeight = window.innerHeight
})

function createColumn(num, div){
    for (let i = 0; i < num; i++){
        const column = document.createElement('div');
        column.classList.add('column');
        div.appendChild(column);
        createRow(num, column);
    }
}

function createRow(num, div){
    let pixelSize = Math.floor(((vpWidth < vpHeight) ? vpWidth : vpHeight)/num)
    for (let i = 0; i < num; i++){
        const pixel = document.createElement('div');
        pixel.classList.add('pixel');
        pixel.style.height = pixelSize +'px'
        pixel.style.width = pixelSize + 'px'
        div.appendChild(pixel);
    }
}

function changeColor(elem){
    let r = Math.floor(Math.random()*255)
    let g = Math.floor(Math.random()*255)
    let b = Math.floor(Math.random()*255)
    elem.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}

canvas.addEventListener('mouseover', function(e){
    const target = e.target;
    if (!target.classList.contains('pixel')) {
        return;
    }
    changeColor(target)
})

button.addEventListener('click', ()=> {
    num = +prompt("Enter number less than 100")
    if (!isNaN(num))
        canvas.replaceChildren()
        createColumn(num, canvas)
})

