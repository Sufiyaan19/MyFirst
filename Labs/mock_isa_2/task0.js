const { Student, Teacher, Class } = require('./models');

async function createStudent() {
    await Student.create({
        name: 'John Doe',
        studentId: 12345,
        class: '10A',
        roll: 1
    })
}

async function createTeacher() {
    await Teacher.create({
        name: 'Jane Smith',
        teacherId: 67890,
        class: '10A',
    })
}

async function createClass() {
    await Class.create({
        name: '10A',
        classId: 101,
    })
}

function run(){
    createStudent();
    createTeacher();
    createClass();
}

run()