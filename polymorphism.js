class Animal {
    speak() {
        console.log("Animal made a sound!");
    }
}

class Cat extends Animal {
    speak() {
        super.speak();
        console.log("Cat meowed!");
    }
};

const myPet = new Animal();
const myCat = new Cat();

myPet.speak();
myCat.speak();