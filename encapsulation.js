class BankAccount {
    #balance = 0;
    bankName = "TS Bank";

    deposit(amount) {
        this.#balance += amount;
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            console.log("Insufficient funds!");
            return;
        }
        this.#balance -= amount;
    }

    getBalance() {
        return this.#balance;
    }
}

const myAccount = new BankAccount();

myAccount.deposit(100);
myAccount.withdraw(50);

// myAccount.#balance = 1000000;
myAccount.withdraw(500)
// console.log(myAccount.#balance);