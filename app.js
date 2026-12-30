"use strict";
// =====================================
// 1. TYPES AND INTERFACES
// =====================================
// =====================================
// 2. GENERIC FIND FUNCTION
// =====================================
function findById(items, id) {
    return items.find(item => item.id === id);
}
// =====================================
// 3. COURSE DATA
// =====================================
const courses = [
    { id: 1, courseName: "Java Full Stack", durationWeeks: 16, fee: 25000 },
    { id: 2, courseName: "Python Development", durationWeeks: 12, fee: 20000 },
    { id: 3, courseName: "Data Analytics", durationWeeks: 14, fee: 22000 },
    { id: 4, courseName: "Web Development", durationWeeks: 10, fee: 18000 }
];
// =====================================
// 4. SAMPLE STUDENTS
// =====================================
const sampleStudents = [
    {
        id: 1,
        fullName: "Rahul Sharma",
        email: "rahul@example.com",
        phone: "9876543210",
        courseId: 1,
        age: 22,
        joiningDate: "2026-12-01",
        status: "Active"
    },
    {
        id: 2,
        fullName: "Priya Reddy",
        email: "priya@example.com",
        phone: "9876543211",
        courseId: 2,
        age: 23,
        joiningDate: "2026-12-02",
        status: "Completed"
    },
    {
        id: 3,
        fullName: "Arjun Kumar",
        email: "arjun@example.com",
        phone: "9876543212",
        courseId: 3,
        age: 21,
        joiningDate: "2026-12-03",
        status: "Active"
    },
    {
        id: 4,
        fullName: "Sneha Patel",
        email: "sneha@example.com",
        phone: "9876543213",
        courseId: 4,
        age: 24,
        joiningDate: "2026-12-04",
        status: "On Hold"
    },
    {
        id: 5,
        fullName: "Vikram Singh",
        email: "vikram@example.com",
        phone: "9876543214",
        courseId: 1,
        age: 25,
        joiningDate: "2026-12-05",
        status: "Active"
    },
    {
        id: 6,
        fullName: "Ananya Rao",
        email: "ananya@example.com",
        phone: "9876543215",
        courseId: 2,
        age: 22,
        joiningDate: "2026-12-06",
        status: "Completed"
    }
];
// =====================================
// 5. VALIDATION HELPERS
// =====================================
function isStudentStatus(value) {
    return ["Active", "Completed", "On Hold"].includes(value);
}
function isValidDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
        return false;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return (date.getUTCFullYear() === year &&
        date.getUTCMonth() + 1 === month &&
        date.getUTCDate() === day);
}
function isStudent(value) {
    if (typeof value !== "object" || value === null)
        return false;
    const item = value;
    return (typeof item.id === "number" &&
        Number.isSafeInteger(item.id) &&
        item.id > 0 &&
        typeof item.fullName === "string" &&
        item.fullName.trim().length >= 3 &&
        typeof item.email === "string" &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email) &&
        typeof item.phone === "string" &&
        /^\d{10}$/.test(item.phone) &&
        typeof item.courseId === "number" &&
        courses.some(course => course.id === item.courseId) &&
        typeof item.age === "number" &&
        Number.isInteger(item.age) &&
        item.age >= 16 &&
        item.age <= 100 &&
        typeof item.joiningDate === "string" &&
        isValidDate(item.joiningDate) &&
        typeof item.status === "string" &&
        isStudentStatus(item.status));
}
// =====================================
// 6. STUDENT MANAGER CLASS
// =====================================
class StudentManager {
    constructor(initialStudents) {
        this.students = [...initialStudents];
    }
    getAllStudents() {
        return this.students.map(student => ({ ...student }));
    }
    getStudentById(id) {
        const student = findById(this.students, id);
        return student ? { ...student } : undefined;
    }
    registerStudent(student) {
        this.students.push({ ...student });
    }
    updateStudent(updatedStudent) {
        const index = this.students.findIndex(student => student.id === updatedStudent.id);
        if (index === -1)
            return false;
        this.students[index] = { ...updatedStudent };
        return true;
    }
    deleteStudent(id) {
        const originalLength = this.students.length;
        this.students = this.students.filter(student => student.id !== id);
        return this.students.length < originalLength;
    }
}
// =====================================
// 7. LOCAL STORAGE
// =====================================
const STORAGE_KEY = "trainingInstituteStudents";
function loadStudents() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === null) {
            return sampleStudents.map(student => ({ ...student }));
        }
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed) || !parsed.every(isStudent)) {
            console.warn("Invalid student data in storage");
            return [];
        }
        const ids = parsed.map(student => student.id);
        if (new Set(ids).size !== ids.length) {
            return [];
        }
        return parsed;
    }
    catch (error) {
        console.error("Could not load students:", error);
        return [];
    }
}
const studentManager = new StudentManager(loadStudents());
let editingStudentId = null;
let nextStudentId = Math.max(0, ...studentManager.getAllStudents().map(student => student.id)) + 1;
function saveStudents() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(studentManager.getAllStudents()));
    }
    catch (error) {
        console.error("Could not save students:", error);
        showMessage("Could not save student data.", false);
    }
}
// =====================================
// 8. DOM ELEMENTS
// =====================================
const studentForm = document.querySelector("#studentForm");
const fullNameInput = document.querySelector("#fullName");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const ageInput = document.querySelector("#age");
const courseInput = document.querySelector("#courseId");
const joiningDateInput = document.querySelector("#joiningDate");
const statusInput = document.querySelector("#status");
const searchInput = document.querySelector("#searchStudent");
const filterCourse = document.querySelector("#filterCourse");
const filterStatus = document.querySelector("#filterStatus");
const studentTableBody = document.querySelector("#studentTableBody");
// =====================================
// 9. HELPER FUNCTIONS
// =====================================
function getCourseName(courseId) {
    return findById(courses, courseId)?.courseName ?? "Unknown Course";
}
function showMessage(message, success) {
    const element = document.getElementById("studentMessage");
    if (!element)
        return;
    element.className = success
        ? "alert alert-success mt-3"
        : "alert alert-danger mt-3";
    element.textContent = message;
}
function clearErrors() {
    [
        "nameError", "emailError", "phoneError",
        "ageError", "courseError", "dateError", "statusError"
    ].forEach(id => {
        const element = document.getElementById(id);
        if (element)
            element.textContent = "";
    });
}
// =====================================
// 10. FORM VALIDATION
// =====================================
function validateStudent(student, editingId) {
    clearErrors();
    let valid = true;
    function error(id, message) {
        const element = document.getElementById(id);
        if (element)
            element.textContent = message;
        valid = false;
    }
    if (student.fullName.trim().length < 3) {
        error("nameError", "Name must contain at least 3 characters.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
        error("emailError", "Enter a valid email address.");
    }
    if (!/^\d{10}$/.test(student.phone)) {
        error("phoneError", "Phone must contain exactly 10 digits.");
    }
    if (!Number.isInteger(student.age) ||
        student.age < 16 || student.age > 100) {
        error("ageError", "Age must be between 16 and 100.");
    }
    if (!findById(courses, student.courseId)) {
        error("courseError", "Please select a valid course.");
    }
    if (!isValidDate(student.joiningDate)) {
        error("dateError", "Please select a valid joining date.");
    }
    if (!isStudentStatus(student.status)) {
        error("statusError", "Please select a valid status.");
    }
    const duplicateEmail = studentManager.getAllStudents().some(existing => existing.email.toLowerCase() === student.email.toLowerCase() &&
        existing.id !== editingId);
    if (duplicateEmail) {
        error("emailError", "This email is already registered.");
    }
    return valid;
}
// =====================================
// 11. COURSE OPTIONS AND CARDS
// =====================================
function renderCourses() {
    const container = document.getElementById("courseContainer");
    if (courseInput) {
        courseInput.innerHTML = '<option value="">Choose Course</option>';
    }
    if (filterCourse) {
        filterCourse.innerHTML = '<option value="">All Courses</option>';
    }
    if (container)
        container.innerHTML = "";
    const students = studentManager.getAllStudents();
    const counts = students.reduce((result, student) => {
        result[student.courseId] =
            (result[student.courseId] || 0) + 1;
        return result;
    }, {});
    courses.forEach(course => {
        if (courseInput) {
            courseInput.add(new Option(course.courseName, String(course.id)));
        }
        if (filterCourse) {
            const currentValue = filterCourse.value;
            filterCourse.add(new Option(course.courseName, String(course.id)));
            filterCourse.value = currentValue;
        }
        if (container) {
            const column = document.createElement("div");
            column.className = "col-md-6 col-lg-3";
            const card = document.createElement("div");
            card.className = "card course-card shadow-sm h-100";
            const body = document.createElement("div");
            body.className = "card-body";
            const title = document.createElement("h5");
            title.className = "card-title";
            title.textContent = course.courseName;
            const duration = document.createElement("p");
            duration.textContent = `Duration: ${course.durationWeeks} weeks`;
            const fee = document.createElement("p");
            fee.textContent = `Fee: ₹${course.fee.toLocaleString("en-IN")}`;
            const enrolled = document.createElement("p");
            enrolled.textContent =
                `Enrolled Students: ${counts[course.id] || 0}`;
            body.append(title, duration, fee, enrolled);
            card.appendChild(body);
            column.appendChild(card);
            container.appendChild(column);
        }
    });
}
// =====================================
// 12. DASHBOARD
// =====================================
function updateDashboard() {
    const students = studentManager.getAllStudents();
    const values = {
        totalStudents: students.length,
        activeStudents: students.filter(student => student.status === "Active").length,
        completedStudents: students.filter(student => student.status === "Completed").length,
        availableCourses: courses.length
    };
    Object.entries(values).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element)
            element.textContent = String(value);
    });
}
// =====================================
// 13. SEARCH AND FILTER
// =====================================
function getFilteredStudents() {
    const search = searchInput?.value.trim().toLowerCase() || "";
    const courseId = filterCourse?.value || "";
    const status = filterStatus?.value || "";
    return studentManager.getAllStudents().filter(student => {
        const matchesSearch = student.fullName.toLowerCase().includes(search) ||
            student.email.toLowerCase().includes(search) ||
            student.phone.includes(search);
        const matchesCourse = courseId === "" || student.courseId === Number(courseId);
        const matchesStatus = status === "" || student.status === status;
        return matchesSearch && matchesCourse && matchesStatus;
    });
}
// =====================================
// 14. STUDENT TABLE
// =====================================
function renderStudents() {
    const emptyMessage = document.getElementById("emptyMessage");
    if (!studentTableBody || !emptyMessage)
        return;
    studentTableBody.innerHTML = "";
    const students = getFilteredStudents();
    emptyMessage.classList.toggle("d-none", students.length > 0);
    emptyMessage.textContent =
        studentManager.getAllStudents().length === 0
            ? "No students registered yet."
            : "No matching students found.";
    students.forEach(student => {
        const row = document.createElement("tr");
        const values = [
            String(student.id),
            student.fullName,
            student.email,
            getCourseName(student.courseId),
            student.joiningDate
        ];
        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });
        const statusCell = document.createElement("td");
        const badge = document.createElement("span");
        badge.textContent = student.status;
        badge.className =
            student.status === "Active" ? "status-active" :
                student.status === "Completed" ? "status-completed" :
                    "status-on-hold";
        statusCell.appendChild(badge);
        row.appendChild(statusCell);
        const actions = document.createElement("td");
        [
            { action: "view", text: "View", css: "btn-info" },
            { action: "edit", text: "Edit", css: "btn-warning" },
            { action: "delete", text: "Delete", css: "btn-danger" }
        ].forEach(item => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = `btn btn-sm ${item.css} me-1 mb-1`;
            button.textContent = item.text;
            button.dataset.action = item.action;
            button.dataset.id = String(student.id);
            actions.appendChild(button);
        });
        row.appendChild(actions);
        studentTableBody.appendChild(row);
    });
}
// =====================================
// 15. STUDENT DETAILS
// =====================================
function viewStudent(id) {
    const student = studentManager.getStudentById(id);
    const body = document.getElementById("studentDetailsBody");
    if (!student || !body)
        return;
    body.innerHTML = "";
    const details = {
        "Student ID": String(student.id),
        "Full Name": student.fullName,
        "Email": student.email,
        "Phone": student.phone,
        "Age": String(student.age),
        "Course": getCourseName(student.courseId),
        "Joining Date": student.joiningDate,
        "Status": student.status
    };
    Object.entries(details).forEach(([label, value]) => {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        paragraph.append(strong, document.createTextNode(value));
        body.appendChild(paragraph);
    });
    const bootstrapApi = window.bootstrap;
    const modalElement = document.getElementById("studentDetailsModal");
    if (modalElement && bootstrapApi) {
        new bootstrapApi.Modal(modalElement).show();
    }
}
// =====================================
// 16. EDIT STUDENT
// =====================================
function editStudent(id) {
    const student = studentManager.getStudentById(id);
    if (!student || !fullNameInput || !emailInput ||
        !phoneInput || !ageInput || !courseInput ||
        !joiningDateInput || !statusInput)
        return;
    editingStudentId = id;
    fullNameInput.value = student.fullName;
    emailInput.value = student.email;
    phoneInput.value = student.phone;
    ageInput.value = String(student.age);
    courseInput.value = String(student.courseId);
    joiningDateInput.value = student.joiningDate;
    statusInput.value = student.status;
    const heading = document.getElementById("formHeading");
    const button = document.getElementById("submitButton");
    if (heading)
        heading.textContent = "Edit Student";
    if (button)
        button.textContent = "Update Student";
    clearErrors();
    document.getElementById("registration")?.scrollIntoView({
        behavior: "smooth"
    });
}
// =====================================
// 17. DELETE STUDENT
// =====================================
function deleteStudent(id) {
    const student = studentManager.getStudentById(id);
    if (!student)
        return;
    if (!window.confirm(`Delete ${student.fullName}?`))
        return;
    studentManager.deleteStudent(id);
    if (editingStudentId === id) {
        studentForm?.reset();
    }
    saveStudents();
    refreshUI();
    showMessage("Student deleted successfully!", true);
}
// =====================================
// 18. RESET FORM
// =====================================
function resetFormState() {
    editingStudentId = null;
    clearErrors();
    const heading = document.getElementById("formHeading");
    const button = document.getElementById("submitButton");
    const message = document.getElementById("studentMessage");
    if (heading)
        heading.textContent = "Register New Student";
    if (button)
        button.textContent = "Register Student";
    if (message)
        message.classList.add("d-none");
}
studentForm?.addEventListener("reset", resetFormState);
// =====================================
// 19. FORM SUBMISSION
// =====================================
studentForm?.addEventListener("submit", event => {
    event.preventDefault();
    if (!fullNameInput || !emailInput || !phoneInput ||
        !ageInput || !courseInput || !joiningDateInput ||
        !statusInput)
        return;
    const rawStatus = statusInput.value;
    if (!isStudentStatus(rawStatus)) {
        const error = document.getElementById("statusError");
        if (error)
            error.textContent = "Invalid status.";
        return;
    }
    const student = {
        id: editingStudentId ?? nextStudentId,
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        age: ageInput.value.trim() === "" ? NaN : Number(ageInput.value),
        courseId: Number(courseInput.value),
        joiningDate: joiningDateInput.value,
        status: rawStatus
    };
    if (!validateStudent(student, editingStudentId))
        return;
    const isEditing = editingStudentId !== null;
    if (isEditing) {
        studentManager.updateStudent(student);
    }
    else {
        studentManager.registerStudent(student);
        nextStudentId++;
    }
    saveStudents();
    refreshUI();
    studentForm?.reset();
    showMessage(isEditing
        ? "Student updated successfully!"
        : "Student registered successfully!", true);
});
// =====================================
// 20. TABLE ACTIONS
// =====================================
studentTableBody?.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element))
        return;
    const button = target.closest("button[data-action][data-id]");
    if (!button)
        return;
    const id = Number(button.dataset.id);
    if (!Number.isSafeInteger(id) || id <= 0)
        return;
    switch (button.dataset.action) {
        case "view":
            viewStudent(id);
            break;
        case "edit":
            editStudent(id);
            break;
        case "delete":
            deleteStudent(id);
            break;
    }
});
// =====================================
// 21. FILTER EVENTS
// =====================================
searchInput?.addEventListener("input", renderStudents);
filterCourse?.addEventListener("change", renderStudents);
filterStatus?.addEventListener("change", renderStudents);
// =====================================
// 22. REFRESH APPLICATION
// =====================================
function refreshUI() {
    updateDashboard();
    renderCourses();
    renderStudents();
}
// =====================================
// 23. INITIALIZE
// =====================================
refreshUI();
