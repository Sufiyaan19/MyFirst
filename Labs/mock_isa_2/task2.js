const { Student, Teacher, Class } = require('./models');

async function task2(className){
    const student = await Student.findOne({ where: { class: className } })
    const teacher = await Teacher.findOne({ where: { class: className } })

    return { student, teacher }
}

function run() {
    task2('10B').then(result => console.log(result));
}

run()