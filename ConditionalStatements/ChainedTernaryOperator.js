//Example 4: Chained Ternary Operator
// ============================================================

// A ternary operator can be chained when multiple
// conditions need to be checked.
//
// However, chained ternary expressions can become
// difficult to read when there are many conditions.


let marks=23;
let result = marks>=90 ? "A+"
          :  marks>=75 ? "A"
          :  marks>=55 ? "B"
          :  marks>=45 ? "C"
          :  marks>=35 ? "D"
          :  "Fail"

          console.log(result);