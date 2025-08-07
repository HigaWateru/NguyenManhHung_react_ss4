interface Student {
    name: string,
    age: number, 
    email: string
}
const student: Student = {
    name: "Hùng",
    age: 19,
    email: "fc.canhcut1@gmail.com"
}
const log = (student: Student): void => {
    console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}`)
}
log(student)