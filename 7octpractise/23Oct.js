class Test {

    add(a) {
        console.log(a);
    }

    // add(a, b) {
    //     console.log(a + b);
    // }

    add(a, b, c) {
        console.log(a + b + c);
    }

    add(a, b) {
        console.log(a + b);
    }

}

const t1 = new Test();

//t1.add(10, 20, 30);
t1.add(10, 20);