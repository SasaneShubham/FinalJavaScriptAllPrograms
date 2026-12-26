
class Bankstatement {

    constructor(accountHolder, accountNumber, balance) {
        this.accountHolder = accountHolder;
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.transactions = [];
    }

    // Deposit method
    deposit(amount) {

        if (amount <= 0) {
            console.log("Invalid deposit amount");
            return;
        }

        this.balance += amount;

        this.transactions.push({
            type: "Credit",
            amount: amount,
            date: new Date()
        });

        console.log(`₹${amount} deposited successfully`);
        console.log(`Current balance: ₹${this.balance}`);
    }

    // Withdraw method
    withdraw(amount) {

        console.log("---------------------------------------");

        if (amount <= 0) {
            console.log("Invalid withdrawal amount");
            return;
        }

        if (amount > this.balance) {
            console.log("Insufficient balance");
            return;
        }

        this.balance -= amount;

        this.transactions.push({
            type: "Debit",
            amount: amount,
            date: new Date()
        });

        console.log(`₹${amount} withdrawn successfully`);
        console.log(`Current balance: ₹${this.balance}`);

        console.log("---------------------------------------");
    }

    // Check balance method
    getBalance() {

        console.log("---------------------------------------");
        console.log(`Account Holder: ${this.accountHolder}`);
        console.log(`Account Number: ${this.accountNumber}`);
        console.log(`Current Balance: ₹${this.balance}`);
        console.log("---------------------------------------");
    }

    // Print account statement method
    getStatement() {

        console.log("---------------------------------------");
        console.log(`Account Holder: ${this.accountHolder}`);
        console.log(`Account Number: ${this.accountNumber}`);

        console.log("---------------------------------------");
        console.log("TRANSACTION HISTORY");
        console.log("---------------------------------------");

        if (this.transactions.length === 0) {
            console.log("No transactions available");
        }

        for (let transaction of this.transactions) {
            console.log(
                `${transaction.type} | ₹${transaction.amount} | ${transaction.date}`
            );
        }

        console.log(`Available Balance: ₹${this.balance}`);
        console.log("---------------------------------------");
    }
}

// Creating the account object
const account1 = new Bankstatement("Rahul Patil", 47474646464, 50000);

// Checking initial balance
account1.getBalance();

// Deposits
account1.deposit(10000);
account1.getBalance();

// Withdrawals
account1.withdraw(3000);
account1.withdraw(3000);

// Additional deposits
account1.deposit(2000);
account1.deposit(12000);

// Printing account statement
account1.getStatement();
