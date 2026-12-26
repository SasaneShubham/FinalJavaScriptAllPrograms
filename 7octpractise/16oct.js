class BankAccount {

    /*
    CONSTRUCTOR:

    The constructor executes automatically when an object
    is created using the new keyword.

    It initializes the account details and transaction history.
    */

    constructor(accountHolder, accountNumber, balance) {

        this.accountHolder = accountHolder;
        this.accountNumber = accountNumber;
        this.balance = balance;

        // Array to store all successful transactions
        this.transaction = [];

        // Display the initial account balance
        console.log("Account Holder:", this.accountHolder);
        console.log("Account Number:", this.accountNumber);
        console.log("Initial Balance: ₹" + this.balance);
        console.log("-".repeat(30));
    }

 deposit(amount) {

        // Validate the deposit amount
        if (amount <= 0) {
            console.log("Invalid deposit amount");
            console.log("-".repeat(30));
            return;
        }

        // Add the amount to the current balance
        this.balance =this.balance + amount;

        // Record the successful deposit
        this.transaction.push({
            type: "Credit",
            amount: amount,
            date: new Date()
        });

        // Display transaction details
        console.log(`₹${amount} deposited successfully`);
        console.log(`Current balance: ₹${this.balance}`);
        console.log("-".repeat(30));
    }

     withdraw(amount) {

        // Validate the withdrawal amount first
        if (amount <= 0) {
            console.log("Invalid withdrawal amount");
            console.log("-".repeat(30));
            return;
        }

        // Check whether sufficient balance is available
        if (amount > this.balance) {
            console.log("Insufficient balance");
            console.log("-".repeat(30));
            return;
        }

        // Deduct the withdrawal amount
        this.balance -= amount;

        // Record the successful withdrawal
        this.transaction.push({
            type: "Debit",
            amount: amount,
            date: new Date()
        });

        // Display transaction details
        console.log(`₹${amount} withdrawn successfully`);
        console.log(`Current balance: ₹${this.balance}`);
        console.log("-".repeat(30));
    }
    
    getBalance() {

        console.log("Account Holder:", this.accountHolder);
        console.log("Account Number:", this.accountNumber);
        console.log(`Current Balance: ₹${this.balance}`);
        console.log("-".repeat(30));
    }

    getStatement() {

        console.log("ACCOUNT STATEMENT");
        console.log("Account Holder:", this.accountHolder);
        console.log("Account Number:", this.accountNumber);
        console.log("-".repeat(30));

        // Check whether any transactions exist
        if (this.transaction.length === 0) {
            console.log("No transactions available");
        }

        // Iterate through the transaction array
        for (const trans of this.transaction) {

            console.log(
                `${trans.type} | ₹${trans.amount} | ${trans.date}`
            );
        }

        console.log("-".repeat(30));
        console.log(`Available Balance: ₹${this.balance}`);
        console.log("-".repeat(30));
    }

}


const details= new BankAccount("Shubham", 947343, 50000);
details.deposit(5000);
details.withdraw(3000);

details.getBalance();
details.getStatement();

