"use strict";
const member = {
    name: "Nguyễn Văn A",
    age: 28,
    employeeId: "EMP001",
    department: "Kế toán"
};
const printInfo = (member) => {
    console.log(`Nhân viên: ${member.name} (${member.age} tuổi), Mã nhân viên: ${member.employeeId} - Phòng: ${member.department}`);
};
printInfo(member);
