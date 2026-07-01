let students = JSON.parse(localStorage.getItem("students")) || [];

const rollInput = document.getElementById("roll");
const nameInput = document.getElementById("name");
const marksInput = document.getElementById("marks");
const table = document.getElementById("studentTable");

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function clearInputs() {
    rollInput.value = "";
    nameInput.value = "";
    marksInput.value = "";
}

function displayStudents() {
    table.innerHTML = "";

    students.forEach(student => {
        table.innerHTML += `
        <tr>
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>${student.marks}</td>
        </tr>`;
    });
}

function addStudent() {

    const roll = rollInput.value.trim();
    const name = nameInput.value.trim();
    const marks = marksInput.value.trim();

    if (!roll || !name || !marks) {
        alert("Please fill all fields");
        return;
    }

    const exists = students.find(s => s.roll === roll);

    if (exists) {
        alert("Roll Number Already Exists");
        return;
    }

    students.push({
        roll,
        name,
        marks
    });

    saveData();
    displayStudents();
    clearInputs();

    alert("Student Added Successfully");
}

function searchStudent() {

    const roll = rollInput.value.trim();

    const student = students.find(s => s.roll === roll);

    if (!student) {
        alert("Student Not Found");
        return;
    }

    nameInput.value = student.name;
    marksInput.value = student.marks;
}

function updateStudent() {

    const roll = rollInput.value.trim();

    const student = students.find(s => s.roll === roll);

    if (!student) {
        alert("Student Not Found");
        return;
    }

    student.name = nameInput.value.trim();
    student.marks = marksInput.value.trim();

    saveData();
    displayStudents();

    alert("Student Updated Successfully");
}

function deleteStudent() {

    const roll = rollInput.value.trim();

    const index = students.findIndex(s => s.roll === roll);

    if (index === -1) {
        alert("Student Not Found");
        return;
    }

    students.splice(index, 1);

    saveData();
    displayStudents();
    clearInputs();

    alert("Student Deleted Successfully");
}

displayStudents();