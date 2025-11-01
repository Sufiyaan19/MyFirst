const { Student, Teacher, Class } = require('./models');

async function getAllStudents() {
    return Student.findAll();
}

async function getAllTeachers() {
    return Teacher.findAll();
}

async function getAllClasses() {
    return Class.findAll();
}

function run() {
    getAllStudents().then(students => console.log(students));
    getAllTeachers().then(teachers => console.log(teachers));
    getAllClasses().then(classes => console.log(classes));
}

run()