// State Management
let students = JSON.parse(localStorage.getItem('students')) || [];

// DOM Elements
const studentForm = document.getElementById('studentForm');
const studentIdInput = document.getElementById('studentId');
const fullNameInput = document.getElementById('fullName');
const ageInput = document.getElementById('age');
const emailInput = document.getElementById('email');
const courseInput = document.getElementById('course');
const contactNumberInput = document.getElementById('contactNumber');
const addressInput = document.getElementById('address');

const isEditingInput = document.getElementById('isEditing');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

const studentTableBody = document.getElementById('studentTableBody');
const noRecords = document.getElementById('noRecords');
const searchBar = document.getElementById('searchBar');
const clearAllBtn = document.getElementById('clearAllBtn');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    displayStudents(students);
    
    // Event Listeners
    studentForm.addEventListener('submit', handleFormSubmit);
    searchBar.addEventListener('input', handleSearch);
    clearAllBtn.addEventListener('click', handleClearAll);
    cancelBtn.addEventListener('click', resetFormState);
});

// Render Records to Table
function displayStudents(dataList) {
    studentTableBody.innerHTML = '';
    
    if (dataList.length === 0) {
        noRecords.classList.remove('hidden');
        return;
    }
    
    noRecords.classList.add('hidden');
    
    dataList.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${escapeHTML(student.id)}</td>
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.age)}</td>
            <td>${escapeHTML(student.email)}</td>
            <td>${escapeHTML(student.course)}</td>
            <td>${escapeHTML(student.contact)}</td>
            <td>${escapeHTML(student.address)}</td>
            <td>
                <button class="btn-edit" onclick="editStudent('${student.id}')">Edit</button>
                <button class="btn-delete" onclick="deleteStudent('${student.id}')">Delete</button>
            </td>
        `;
        studentTableBody.appendChild(row);
    });
}

// Create & Update Handler
function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = studentIdInput.value.trim();
    const name = fullNameInput.value.trim();
    const age = ageInput.value.trim();
    const email = emailInput.value.trim();
    const course = courseInput.value.trim();
    const contact = contactNumberInput.value.trim();
    const address = addressInput.value.trim();
    const isEditing = isEditingInput.value === 'true';

    // Validation Check for Duplicates during Creation
    if (!isEditing && students.some(s => s.id.toLowerCase() === id.toLowerCase())) {
        alert('Error: A student with this ID already exists!');
        return;
    }

    const studentData = { id, name, age, email, course, contact, address };

    if (isEditing) {
        // Update Action
        students = students.map(s => s.id === id ? studentData : s);
    } else {
        // Create Action
        students.push(studentData);
    }

    saveAndRefresh();
    resetFormState();
}

// Edit Mode Configuration
function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;

    studentIdInput.value = student.id;
    studentIdInput.disabled = true; // Block altering ID string
    fullNameInput.value = student.name;
    ageInput.value = student.age;
    emailInput.value = student.email;
    courseInput.value = student.course;
    contactNumberInput.value = student.contact;
    addressInput.value = student.address;

    isEditingInput.value = 'true';
    formTitle.textContent = 'Edit Student Details';
    submitBtn.textContent = 'Update Student';
    cancelBtn.classList.remove('hidden');
}

// Delete Handler
function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student record?')) {
        students = students.filter(s => s.id !== id);
        saveAndRefresh();
        
        // Safety step if matching record was active in form edit
        if (isEditingInput.value === 'true' && studentIdInput.value === id) {
            resetFormState();
        }
    }
}

// Dynamic Filtering Search
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const filtered = students.filter(s => 
        s.id.toLowerCase().includes(query) ||
        s.name.toLowerCase().includes(query) ||
        s.course.toLowerCase().includes(query)
    );
    displayStudents(filtered);
}

// Global Wiping Logic
function handleClearAll() {
    if (confirm('Warning! This will erase ALL stored student profiles permanently. proceed?')) {
        students = [];
        saveAndRefresh();
        resetFormState();
    }
}

// Helper Utilities
function saveAndRefresh() {
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents(students);
}

function resetFormState() {
    studentForm.reset();
    studentIdInput.disabled = false;
    isEditingInput.value = 'false';
    formTitle.textContent = 'Add New Student';
    submitBtn.textContent = 'Save Student';
    cancelBtn.classList.add('hidden');
    searchBar.value = '';
}

function escapeHTML(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
