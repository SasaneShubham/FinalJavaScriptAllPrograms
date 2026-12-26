let a = 10;
let b = 20;

a = a + b;
b = a - b;
a = a - b;

console.log(a); // 20
console.log(b); // 10

function check(value) {
    console.log("Value:", value);
    console.log("Type:", typeof value);
    console.log("Truthy/Falsy:", Boolean(value));
    console.log("----------------");
}

check(0);
check("");
check(null);
check(undefined);
check(NaN);
check("hello");
check(42);
check([]);
check(false);