
class bankAccount{

 
    constructor (accountHolder , accountNumber, balance){

        this.accountHolder=accountHolder;
        this.accountNumber=accountNumber;
        this.balance=balance;

        this.transactions=[];

    }

    deposit(amount){

        if(amount<=0){
            console.log("Invalid amount to be deposited");
            return;
        }

        this.balance=this.balance+amount;

        console.log(`₹${amount} is deposited in bank`);
        console.log(`Total Balance is ₹${this.balance}`);
    

    this.transactions.push({
        Type:"Credit",
        amount:amount,
        date : new Date()
    })
    
    }

    withdraw(amount){

        if(amount>=this.balance){
            console.log("Insufficient balance");
            return;
        }

        this.balance=this.balance-amount;

        console.log(`₹${amount} is withdrawed from bank`);
        console.log(`Total Balance is ₹${this.balance}`);

        this.transactions.push({
             Type:"Debit",
             amount:amount,
             date : new Date()
        })
    }
    checkbalance(){

        console.log("Account holder Name :", this.accountHolder);
        console.log("Account Number :", this.accountNumber);
        console.log("Account Balance :", this.balance);

    }

    getStatement(){
        console.log("-----------------------------");
        console.log("Account holder Name :", this.accountHolder);
        console.log("Account Number :", this.accountNumber);

        console.log("------------------Transaction_Details-------------------");

        if(this.transactions.length === 0){
            console.log("Zero transactions");
        }

        for (let transaction of this.transactions){

            console.log(`${transaction.Type}  |  ₹${transaction.amount}  |  ${transaction.date}`);
        }
    }
}

let bank= new bankAccount("Shubham Sasane", 824724, 90000000);
bank.deposit(5000000);
console.log("-----------------------------");
bank.withdraw(4000000);
console.log("-----------------------------");
bank.checkbalance();
console.log("-----------------------------");
bank.getStatement();