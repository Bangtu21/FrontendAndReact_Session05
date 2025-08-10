var students = /** @class */ (function () {
    function students(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    return students;
}());
var student = [];
var student1 = new students(1, 18, "bangtrongtu@gmail.com");
student.push(student1);
var student2 = new students(2, 19, "bangdenhi@gmail.com");
student.push(student2);
for (var i = 0; i < student.length; i++) {
    console.log("Id: ".concat(student[i].id, ", tu\u1ED5i: ").concat(student[i].age, ", email: ").concat(student[i].email));
}
