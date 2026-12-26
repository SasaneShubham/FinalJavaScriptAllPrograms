class Payment {

    constructor(amount) {
        this.amount = amount;
    }

    showAmount() {
        console.log("Payment Amount: ₹" + this.amount);
    }

    pay() {
        console.log("Processing payment...");
    }
}

// ============================================================
// CHILD CLASS 1: CREDIT CARD PAYMENT
// ============================================================

class CreditCardPayment extends Payment {

    pay() {
        console.log(`Paid ₹${this.amount} using Credit Card`);
    }
}

// ============================================================
// CHILD CLASS 2: UPI PAYMENT
// ============================================================

class UPIPayment extends Payment {

    pay() {
        console.log(`Paid ₹${this.amount} using UPI`);
    }
}

// ============================================================
// CHILD CLASS 3: CASH PAYMENT
// ============================================================

class CashPayment extends Payment {

    pay() {
        console.log(`Paid ₹${this.amount} using Cash`);
    }
}

// ============================================================
// OBJECT 1: CREDIT CARD PAYMENT
// ============================================================

const c1 = new CreditCardPayment(30000);

c1.showAmount();
c1.pay();

console.log("-".repeat(30));

// ============================================================
// OBJECT 2: UPI PAYMENT
// ============================================================

const c2 = new UPIPayment(20000);

c2.showAmount();
c2.pay();

console.log("-".repeat(30));

// ============================================================
// OBJECT 3: CASH PAYMENT
// ============================================================

const c3 = new CashPayment(10000);

c3.showAmount();
c3.pay();

