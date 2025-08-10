class students{
    id: number;
    age: number;
    email: string;
    constructor(id: number, age: number, email: string){
        this.id = id;
        this.age = age;
        this.email = email;
    }
}

let student: students[] = [];

let student1 = new students(1, 18, "bangtrongtu@gmail.com");
student.push(student1);

let student2 = new students(2, 19, "bangdenhi@gmail.com");
student.push(student2);

for(let i=0; i<student.length; i++){
    console.log(`Id: ${student[i].id}, tuổi: ${student[i].age}, email: ${student[i].email}`);
    
}

