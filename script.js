const container = document.querySelector('#container')
function createGrid(size){
    const cellSize = 640 / size

    for (let i = 0; i < size * size; i++){
    const cell = document.createElement('div')
    cell.classList.add('cell')

    cell.style.width = `${cellSize}px`
    cell.style.height = `${cellSize}px`

    cell.addEventListener('mouseover', ()=>{
       cell.style.backgroundColor = getRandomColor();
    })
    container.appendChild(cell)
 }
}

createGrid(16)


const resizeBtn = document.getElementById('resize-btn')

resizeBtn.addEventListener('click', ()=>{
    const userInput = prompt('Enter number of squares for side (from 1 to 100)')
    const newSize = Number(userInput)

    if(newSize >= 1 && newSize <= 100){
        container.innerHTML = ''
        createGrid(newSize)
    } else if (userInput !== null){
        alert('enter numbers between 1 and 100')
    }
})

function getRandomColor(){
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)

    return `rgb(${r}, ${g}, ${b})`;
}
const clearBtn = document.querySelector('#clear-btn')
clearBtn.addEventListener('click', ()=>{
    const cells = document.querySelectorAll('.cell')
    cells.forEach((cell)=>{
        cell.style.backgroundColor = ''
    })
})