// 3. STATIC METHOD

class book{

    constructor(bookname, price){
        this.bookname= bookname;
        this.price =price;
    }

    static author(authorName){
        console.log(`Author Name: ${authorName}`);
    }

    book(){
        console.log(`Bookname : ${this.bookname}`);
    }
    library(time){
        console.log(`Library timing is ${time}`);
        
    }

}

//calling stati method
book.author("KP Balkrishnan");

//calling non-static method
let details= new book("Fare Stories", "₹7363") ;
details.book();
details.library("9am - 11pm");



// ============================================================
// STATIC AND NON-STATIC METHODS IN JAVASCRIPT
// ============================================================

/*
STATIC METHOD:

A static method belongs to the class itself, not to its instances.

- Declared using the static keyword.
- Called using the class name.
- Does not require object creation.

NON-STATIC (INSTANCE) METHOD:

An instance method belongs to an object created from the class.

- Declared without the static keyword.
- Called using an object reference.
- Requires an object to call it directly.
*/
