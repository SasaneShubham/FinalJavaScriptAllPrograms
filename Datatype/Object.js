

let studentInfo = {
      rollNo : 23,
      firstName : "Shubham",
      lastName  : "Sasane",
      percentage : "34%",
      language   : "Marathi"
}
console.log(studentInfo);

console.log(studentInfo.rollNo);
console.log(studentInfo["firstName"]);

studentInfo.middleName="Anil";
console.log(studentInfo);

studentInfo.rollNo=99;
console.log(studentInfo);

delete studentInfo.language;
console.log(studentInfo);