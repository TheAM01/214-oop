interface Animal {
    speak(): void;
}

class Dog implements Animal {
    speak(): void {
        console.log("Woof!");
    }
}