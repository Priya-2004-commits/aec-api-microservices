let students = ["Anu", "Rahul", "Meena", "Karan", "Divya"];

students.push("Riya");
students.splice(2, 1);

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}