
const input = document.querySelector('.input')
const clear = document.querySelector('.clear')
const btnSqrt = document.querySelector('.btnSqrt')
const porcentage = document.querySelector('.porcentage')
const multiply = document.querySelector('.multiply')
const equal = document.querySelector('.equal')
const numbers = document.querySelectorAll('.number')
const divide = document.querySelector('.divide')
const minus = document.querySelector('.minus')
const plus = document.querySelector('.plus')
const backspace = document.querySelector('.backspace')
const dot = document.querySelector('.dot')

clear.addEventListener('click', () => {
    input.value = ''
}
)
btnSqrt.addEventListener('click', () => {
    if (input.value !== '') {
        input.value = Math.sqrt(Number(input.value))
    }
})
porcentage.addEventListener('click', () => {
    input.value = Number(input.value) / 100
})
let firstNumber = ''
let operator = ''

multiply.addEventListener('click', () => {
    firstNumber = input.value
    operator = '*'
    input.value = ''
})

equal.addEventListener('click', () => {
    const secondNumber = input.value
    if (operator == '*') {
        input.value = Number(firstNumber) * Number(secondNumber)
    }
})

const number = {
    zero: 0,
    one: 1, two: 2, three: 3,
    fuor: 4, five: 5, six: 6,
    seven: 7, eigth: 8, nine: 9
}
numbers.forEach(button => {
button.addEventListener('click', () =>{
    input.value += button.textContent
})
})
divide.addEventListener('click', () => {
    firstNumber = input.value
    operator = '/'
    input.value = ''
})

equal.addEventListener('click', () => {
    const secondNumber = input.value
    if (operator == '/') {
        input.value = Number(firstNumber) / Number(secondNumber)
    }
})
minus.addEventListener('click', () => {
    firstNumber = input.value
    operator = '-'
    input.value = ''
})

equal.addEventListener('click', () => {
    const secondNumber = input.value
    if (operator == '-') {
        input.value = Number(firstNumber) - Number(secondNumber)
    }
})
plus.addEventListener('click', () => {
    firstNumber = input.value
    operator = '+'
    input.value = ''
})

equal.addEventListener('click', () => {
    const secondNumber = input.value
    if (operator == '+') {
        input.value = Number(firstNumber) + Number(secondNumber)
    }
})
backspace.addEventListener('click', () =>{
    if (input.value !== ''){
        input.value = input.value.slice (0, -1)
    }
})
dot.addEventListener('click', () =>{
    if (!input.value.includes('.')) {
        input.value += '.'
    }

})

