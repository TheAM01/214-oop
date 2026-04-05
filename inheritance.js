class Animal {
    constructor(name) {
        this.name = name;
    }

    eat() {
        console.log(`${this.name} is eating!`);
    }

    speak() {
        console.log(`${this.name} made a sound!`);
    }
}

// Inheritance

class Cat extends Animal {
    // override
    speak() {
        console.log(`${this.name}: Meow~`)
    }
}
class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
}

const myPet = new Cat("Fluffy");
const myOtherPet = new Dog("Buddy", "Golden Retriever");

myOtherPet.name = "Max";

myPet.speak();
myOtherPet.speak();

myPet.eat();
myOtherPet.eat();