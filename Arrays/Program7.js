// ============================================================
// 2D ARRAY / MULTIDIMENSIONAL ARRAY
// ============================================================

// A 2D array is an array that contains other arrays.
//
// It is commonly used to represent:
// 1. Tables
// 2. Matrices
// 3. Excel-like data
// 4. Rows and columns
// 5. Test data

// 1. BASIC 2D ARRAY

let table =[
    ["Name", "Age", "City"],
    ["Shubham", 43, "Pune"],
    ["Shivansh", 12, "Mumbai"],
    ["Rahul", 44, "Jalgaon"],
    ["Pinki", 22, "Nashik"]
]

console.log(table);

// 2. ACCESSING ROW
console.log(table[0]);   //[ 'Name', 'Age', 'City' ]
console.log(table[1]);   //[ 'Shubham', 43, 'Pune' ]
console.log(table[2]);   //[ 'Shivansh', 12, 'Mumbai' ]

// 3. ACCESSING ELEMENT FROM 2D ARRAY

console.log(table[0][2]); //City
console.log(table[2][1]); //12
console.log(table[4][0]); //Pinki

// 5. LENGTH OF 2D ARRAY
// table.length → Number of rows

console.log("Rows: ",table.length);      //Rows:  5

// table[0].length → Number of columns in row 0
console.log("Columns :",table[0].length);   //Columns : 3

console.log("Update data from table---------------------------")
// 9. UPDATE VALUE IN 2D ARRAY

table[4][0]="Shivani";
table[3][2]="Satara";
console.log(table);

// [
//   [ 'Name', 'Age', 'City' ],
//   [ 'Shubham', 43, 'Pune' ],
//   [ 'Shivansh', 12, 'Mumbai' ],
//   [ 'Rahul', 44, 'Satara' ],
//   [ 'Shivani', 22, 'Nashik' ]
// ]

console.log("Add new Row---------------------------")
// 10. ADD A NEW ROW AT LAST

table.push (["Sarita", 54, "Kopargaon"]);
console.log(table);

console.log("PRINT Table USING NESTED LOOPS---------------------");
// 8. PRINT Table USING NESTED LOOPS
// ============================================================

// Outer loop → Rows
// Inner loop → Columns

for (let row = 0; row < table.length; row++) {

    let rowData = "";

    for (let col = 0; col < table[row].length; col++) {

        rowData = rowData + table[row][col] + " ";
    }

    console.log(rowData);
}
