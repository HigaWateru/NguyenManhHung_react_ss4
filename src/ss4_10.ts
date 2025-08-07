interface IStudent {
    readonly studentID: string
    name: string
    email: string
    hasCompleted: boolean
    finalScore?: number
}
interface Course {
    courseID: string
    title: string
    instructor: string
    students: IStudent[]
    isActive: boolean
}
interface CourseManager {
    schoolName: string
    year: number
    courses: Course[]
}
const courseManager: CourseManager = {
    schoolName: "PTIT",
    year: 1989,
    courses: [
        {
            courseID: "P001",
            title: "TypeScript cơ bản",
            instructor: "Nguyễn Văn Doe",
            students: [
                {
                    studentID: "s01",
                    name: "Nguyễn Văn A",
                    email: "NVA@example.com",
                    hasCompleted: false,
                    finalScore: 9,
                },{
                    studentID: "s02",
                    name: "Nguyễn Văn B",
                    email: "NVB@example.com",
                    hasCompleted: true,
                    finalScore: 9,
                },{
                    studentID: "s03",
                    name: "Nguyễn Văn C",
                    email: "NVC@example.com",
                    hasCompleted: false,
                    finalScore: 7,
                },
            ],
            isActive: true
        }, {
            courseID: "P002",
            title: "HTML & CSS",
            instructor: "Nguyễn Văn John",
            students: [
                {
                    studentID: "s01",
                    name: "Nguyễn Văn A",
                    email: "NVA@example.com",
                    hasCompleted: false,
                    finalScore: 9,
                },{
                    studentID: "s02",
                    name: "Nguyễn Văn B",
                    email: "NVB@example.com",
                    hasCompleted: false,
                    finalScore: 9,
                }
            ],
            isActive: false
        },
    ]
}
const countComplete = (course: Course): number => {
    if(course.isActive) return course.students.reduce((count, student) => student.hasCompleted ? count + 1 : count, 0)
    else return 0
}
const avgPoint = (course: Course): number | null => {
    if(course.isActive) {
        const scoreStudent = course.students.filter(student => typeof student.finalScore == "number")
        if(scoreStudent.length == 0) return null
        return scoreStudent.reduce((sum, student) => sum + (student.finalScore ?? 0), 0) / scoreStudent.length
    } else return null
}
const printCourseReport = (courseManager: CourseManager): void => {
    courseManager.courses.forEach((course, index) => {
        console.log(`${index + 1}. Khoá: ${course.title} (GV: ${course.instructor})`)
        console.log(`- Tổng số học viên: ${course.students.length}`)
        console.log(`- Hoàn thành: ${countComplete(course)}`)
        console.log(`- Trung bình điểm: ${avgPoint(course) ? avgPoint(course)?.toFixed(2) : "N/A"}`)
        console.log(`- Trạng thái: ${course.isActive ? "ĐANG MỞ" : "ĐÃ ĐÓNG"}`)
        console.log("----------------------------------")
    })
}
printCourseReport(courseManager)