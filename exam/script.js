let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];
function getExcellentStudents(studentList) {
  return studentList.filter((student) => student.score >= 8);
}

function checkWeakStudents(studentList) {
  let hasWeak = studentList.some((student) => student.score < 4);
  return hasWeak ? "Có sinh viên yếu" : "Không có sinh viên yếu";
}
function generateStudentLabels(studentList) {
  return studentList.map((student) => {
    return `Tên: ${student.name} - Điểm: ${student.score}`;
  });
}
let excellentStudents = getExcellentStudents(students);
console.log("Sinh viên xuất sắc:", excellentStudents);

let weakStatus = checkWeakStudents(students);
console.log(weakStatus);

let studentLabels = generateStudentLabels(students);
console.log("Danh sách hiển thị:", studentLabels);
