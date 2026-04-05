// Abstraction
class Car {
    constructor(make, model) {
        this.make = make;
        this.model = model;
    }

    start() {
        this.#igniteEngine();
        console.log(`${this.make} ${this.model} started!`);
    }

    #igniteEngine() {
        console.log("Engine running!");
    }

    stop() {
        console.log(`${this.make} ${this.model} stopped!`);
    }
}

const car = new Car("Toyota", "Corolla");

car.start();
