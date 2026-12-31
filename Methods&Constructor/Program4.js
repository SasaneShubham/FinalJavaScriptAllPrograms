// 1. CREATING THE BANK ACCOUNT CLASS

class bankDetails{

    constructor(accountHolder, accountNumber, balance){

        this.accountHolder=accountHolder;
        this.accountNumber= accountNumber;
        this.balance =balance;

        this.transaction=[];
    }

    //checkCurrentInitialBalance
    showBalance(){
        console.log(`Initial Current Balance Before Transaction : ${this.balance}`)
        console.log("-----------------------------------------------------");
    }

    
    // 2. DEPOSIT METHOD

    deposit(amount){

        if(amount<=0){
            console.log("Invalid deposit amount");
            return;
        }

        this.balance += amount;

        this.transaction.push({
            type: "credit",
            amount: amount,
            date :new Date()
        })

        //confirm money depoisted successfully
        console.log(`${amount} deposited successfully!!!`);
        console.log(`Current Balance : ${this.balance}`);

        console.log("-----------------------------------------------------");
        console.log("-----------------------------------------------------");
    }

// 3. WITHDRAW METHOD

withdraw(amount){

    //withdraw amount should be more then 0

    if(amount<=0){
        console.log("Invalid withdraw amount");
        return;
    }

    if(amount > this.balance){
        console.log("Insufficient Balance");
        return;
     }

     this.balance -= amount;

     this.transaction.push({
        type:"debit",
        amount: amount,
        date: new Date()
     })

     //confirmation message
     console.log(`${amount} withdrawed successfully!!!`);
     console.log("Current Balance after withfdrawl : ", this.balance);

     console.log("-----------------------------------------------------");
     console.log("-----------------------------------------------------");

}


// 4. CHECK BALANCE METHOD

getbalance(){

    console.log(`Account Holder: ${this.accountHolder}`);
    console.log(`Account Number: ${this.accountNumber}`);
    console.log(`Account Balance: ${this.balance}`);

    console.log("-----------------------------------------------------");
    console.log("-----------------------------------------------------");
}

// 5. PRINT ACCOUNT STATEMENT METHOD

 getStatement(){
    
    console.log(`Account Holder: ${this.accountHolder}`);
    console.log(`Account Number: ${this.accountNumber}`);
    console.log("-----------------------------------------------------"); 

    if(this.transaction.length ==0){
        console.log("No Transaction done");
     }

     //transaction details

     for(let transaction of this.transaction){

        console.log(`${transaction.type}   |  ${transaction.amount}   | ${transaction.date}`);
     }

     console.log("-----------------------------------------------------"); 
     console.log("-----------------------------------------------------"); 
 }

}

let depo= new bankDetails("Shubham", 468923592, 900000);
depo.showBalance();
depo.deposit(5000);
depo.withdraw(6000);

depo.getbalance();
depo.getStatement();

 