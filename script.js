let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;
let editRow = null;

const stuDetails = document.querySelector('.student_details');
const addBtn = document.querySelector('.addStud');
const stuData = document.querySelector('.students_data');

const sName = document.querySelector('.sName');
const sRoll = document.querySelector('.sRoll');
const sAddress = document.querySelector('.sAddress');
const sClass = document.querySelector('.sClass');
const sDob = document.querySelector('.sDob');
const sPhone = document.querySelector('.sPhone');
const saveBtn = document.querySelector('.saveBtn');
const resetBtn = document.querySelector('.resetBtn');

const stable = document.querySelector('.sdata_table');
const crossBtn = document.querySelector('.crossBtn');
const searchInp = document.querySelector('.searchInput');

// Helper function to save and re-render table data
function saveAndRender() {
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
}

// Function to render students array into the HTML table
function renderTable(dataToRender = students) {
    let rowsHTML = `
        <tr class="head_row" style="background-color: #cea1ffd4;">
            <th>Select</th>
            <th>Name</th>
            <th>Roll</th>
            <th>Address</th>
            <th>Class</th>
            <th>DOB</th>
            <th>Phone</th>
            <th>Actions</th>
        </tr>
    `;

    dataToRender.forEach((student, index) => {
        rowsHTML += `
            <tr data-index="${index}">
                <td><input type="checkbox"></td>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.address}</td>
                <td>${student.sClass}</td>
                <td>${student.dob}</td>
                <td>${student.phone}</td>
                <td>
                    <button class="editBtn btnE"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-square-pen-icon lucide-square-pen"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/></svg></button>
                    <button class="deleteBtn btnE"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
                </td>
            </tr>
        `;
    });

    stable.innerHTML = rowsHTML;
}

// Load data immediately on page load
document.addEventListener("DOMContentLoaded", () => {
    renderTable();
});

addBtn.addEventListener('click', () => {
    editIndex = null;
    editRow = null;
    resetForm();
    stuDetails.style.display = 'block';
    stuDetails.style.transition = 'all 0.3s ease';
    stuData.style.filter = 'blur(2px)';
    stuData.style.transition = 'all 0.3s ease';
});

crossBtn.addEventListener('click', (e) => {
    e.preventDefault();
    stuDetails.style.display = 'none';
    stuData.style.filter = 'blur(0)';
});

saveBtn.addEventListener("click", (e) => {
    e.preventDefault();

    // Validation
    if (
        sName.value.trim() === "" ||
        sRoll.value.trim() === "" ||
        sAddress.value.trim() === "" ||
        sClass.value.trim() === "" ||
        sDob.value.trim() === "" ||
        sPhone.value.trim() === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    // Number Validation
    if (
        isNaN(sRoll.value) ||
        isNaN(sClass.value) ||
        isNaN(sPhone.value)
    ) {
        alert("Roll No, Class and Phone must be numbers.");
        return;
    }

    const studentObj = {
        name: sName.value,
        roll: sRoll.value,
        address: sAddress.value,
        sClass: sClass.value,
        dob: sDob.value,
        phone: sPhone.value
    };

    // Edit Existing or Add New
    if (editIndex !== null) {
        students[editIndex] = studentObj;
        editIndex = null;
    } else {
        students.push(studentObj);
    }

    saveAndRender();
    resetForm();

    stuDetails.style.display = "none";
    stuData.style.filter = "blur(0)";
});

function resetForm() {
    sName.value = "";
    sRoll.value = "";
    sAddress.value = "";
    sClass.value = "";
    sDob.value = "";
    sPhone.value = "";
}

resetBtn.addEventListener('click', (e) => {
    e.preventDefault();
    resetForm();
});

stable.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const row = e.target.closest("tr");
        if (e.target.checked) {
            row.style.backgroundColor = "#d4edda";
        } else {
            row.style.backgroundColor = "";
        }
    }
});

stable.addEventListener("click", (e) => {
    const deleteBtn = e.target.closest(".deleteBtn");
    const editBtn = e.target.closest(".editBtn");

    if (deleteBtn) {
        if (confirm("Delete this student?")) {
            const row = deleteBtn.closest("tr");
            const index = row.getAttribute("data-index");
            if (index !== null) {
                students.splice(index, 1);
                saveAndRender();
            }
        }
    }

    if (editBtn) {
        const row = editBtn.closest("tr");
        const index = row.getAttribute("data-index");
        
        if (index !== null) {
            editIndex = Number(index);
            const student = students[editIndex];

            sName.value = student.name;
            sRoll.value = student.roll;
            sAddress.value = student.address;
            sClass.value = student.sClass;
            sDob.value = student.dob;
            sPhone.value = student.phone;

            stuDetails.style.display = "block";
            stuData.style.filter = "blur(2px)";
        }
    }
});

if (searchInp) {
    searchInp.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredStudents = students.filter(student => 
            student.name.toLowerCase().includes(searchTerm) || 
            student.roll.toLowerCase().includes(searchTerm)
        );
        renderTable(filteredStudents);
    });
}