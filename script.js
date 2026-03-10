console.log('Hi, this is BCA SDP');

//var name = 'varshini'; //var is not used
let city =' bengaluru';
const college = 'MSR';

console.log(city + college);

let age = 15;
if (age > 18) {
    console.log('Adult');

}else {
    console.log('minor');
}

//Functions
//functin greet() {
//  console.log('hello varshini');
// }
// greet()

function greet(){
    console.log('hello varshini');
}
greet()

function add(a,b){ //declaration function as it works before calling the fn before defining or after
    return a + b;
}

console.log(add(4,5));

function add(a,b){ //declaration function as it works before calling the fn before defining or after
    return a + b;
}

const multiply =  function(x,y) { //expression fumction 
    return x*y;
}

console.log(multiply(5,4));

const greet = () => {
    alert('this is arrow function');
};

greet()

// DOM - document object model
// HTML - document
// Elements in html - objects

let count = 0;

function increase() {
    count ++;
    document.getElementById('count').innerText = count;
}
function decrease(){
    count --;
    document.getElementById('count').innerText = count;
}

function changebg() {
    let r = Math.random() *255;
     let g = Math.random() *255;
    let b = Math.random() *255;

    const body_bg = document.querySelector('body');
    body_bg.style.cssText = `background-color: rgb(${r} ${g} ${b})`

    const h2_bg = document.querySelector('#rgb');
    h2_bg.innerHTML = 'RGB: (${r} ${g} ${b})';
}