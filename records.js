// Theme Toggle
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "🌙";
  }

});

// records

const recordsContainer = document.getElementById("studentRecords");

let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents(data) {

  recordsContainer.innerHTML = "";

  if (data.length === 0) {

    recordsContainer.innerHTML = `
      <div class="record-card">
        <h2>No Students Found</h2>
        <p>No student records available.</p>
      </div>
    `;

    return;
  }

  data.forEach((student, index) => {

    const card = document.createElement("div");

    card.classList.add("record-card");

    card.innerHTML = `
      <h2>${student.name}</h2>

      <div class="record-item">
        <span>Student ID:</span> ${student.studentId}
      </div>

      <div class="record-item">
        <span>Email:</span> ${student.email}
      </div>

      <div class="record-item">
        <span>Contact:</span> ${student.contact}
      </div>

      <div class="record-item">
        <span>Address:</span> ${student.address}
      </div>

      <div class="card-buttons">
        <button class="edit-btn" onclick="openEditModal(${index})">
          Edit
        </button>

        <button class="delete-btn" onclick="openDeleteModal(${index})">
          Delete
        </button>
      </div>
    `;

    recordsContainer.appendChild(card);

  });

}

displayStudents(students);

// Search

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {

  const value = searchInput.value.toLowerCase();

  const filtered = students.filter(student =>
    student.name.toLowerCase().includes(value) ||
    student.studentId.includes(value) ||  
    student.email.toLowerCase().includes(value) ||
    student.contact.toLowerCase().includes(value)
  );

  displayStudents(filtered);

});

// Edit

const editModal = document.getElementById("editModal");

function openEditModal(index) {

  const student = students[index];

  document.getElementById("editIndex").value = index;
  document.getElementById("editName").value = student.name;
  document.getElementById("editStudentId").value = student.studentId;
  document.getElementById("editEmail").value = student.email;
  document.getElementById("editContact").value = student.contact;
  document.getElementById("editAddress").value = student.address;

  editModal.style.display = "flex";

}

function closeEditModal() {
  editModal.style.display = "none";
}

function saveEdit() {

  const index = document.getElementById("editIndex").value;

  students[index] = {
    name: document.getElementById("editName").value,
    studentId: document.getElementById("editStudentId").value,
    email: document.getElementById("editEmail").value,
    contact: document.getElementById("editContact").value,
    address: document.getElementById("editAddress").value
  };

  localStorage.setItem("students", JSON.stringify(students));

  displayStudents(students);

  closeEditModal();

}

// delete

const deleteModal = document.getElementById("deleteModal");

function openDeleteModal(index) {

  deleteModal.style.display = "flex";

  document.getElementById("confirmDeleteBtn").onclick = function () {

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents(students);

    closeDeleteModal();

  };

}

function closeDeleteModal() {
  deleteModal.style.display = "none";
}

// card close

window.addEventListener("click", (e) => {

  if (e.target === editModal) {
    closeEditModal();
  }

  if (e.target === deleteModal) {
    closeDeleteModal();
  }

});
