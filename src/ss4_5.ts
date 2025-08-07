type Person = {
    name: string,
    age: number
}
type Employee = {
    employeeId: string,
    department: string
}
type StaffMember = Person & Employee
const member: StaffMember = {
    name: "Nguyễn Văn A",
    age: 28,
    employeeId: "EMP001",
    department: "Kế toán"
}
const printInfo = (member: StaffMember): void => {
    console.log(`Nhân viên: ${member.name} (${member.age} tuổi), Mã nhân viên: ${member.employeeId} - Phòng: ${member.department}`)
}
printInfo(member)