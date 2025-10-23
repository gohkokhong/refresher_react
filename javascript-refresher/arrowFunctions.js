const getRectangleArea = (width, height) => width * height;
const sayHello = () => console.log("Hello");

console.log(getRectangleArea(5, 10));
sayHello();

const numbers = [1, 2, 3, 4, 5];
const double = numbers.map((number) =>  number * 2);
console.log(double);

function regular() {
    console.log('Regular');
}

const arrow = () => console.log('Arrow');

// Referencing the object that calls them
const person = {
    name: 'Brad',
    sayHelloRegular: function () {
        console.log('Regular: ', this.name);
    },
    sayHelloArrow: () => console.log('Arrow:', this.name),
};

person.sayHelloRegular();
person.sayHelloArrow();