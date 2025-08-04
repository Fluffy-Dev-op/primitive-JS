const fun = 'JavaScript is fun'
console.log('Есть ли fun в строке? - ' + fun.includes('fun'))


let str;
if (str === NaN || str === undefined || str === 0 || str === false || str === '' || str === null){
    console.log(`Строка имеет falsy значение`)
} else {
    console.log('Нет falsy значений')
}


const firstName = 'John';
const lastName = 'Doe';
const occupation = 'software';
console.log(`Hello, my name is ${firstName} ${lastName}. I am ${occupation} developer.`)


let nullStr = null;
let undefinedStr;
console.log(nullStr === undefinedStr) // При строгом сравнении также проверяется тип элементов, null имеет тип - object, undefined имеет тип - undefined. Из за этого и получаем false
console.log(nullStr == undefinedStr) // Получаем true потому что обе переменные обозначают пустое значение, но разных типов, но так как это нестрогое сравнение, то они приравниваются друг к другу


console.log(1 + '1') // Выводит 11, но не число, а строковое значение, в этом и заключается весь секрет. С помощью "+" мы склеиваем два значения, а из за того что одно значение строковое, то все преобразуется в строку (Так как javascript использует динамическую типизацию). В данном примере используется цифры чтобы запутать наш мозг как 1 + 1 = 11, но если мы немного изменим например так: console.log('Привет' + 'Дмитрий') то точно также склеится, так как это строки.
console.log('Привет' + 'Дмитрий')