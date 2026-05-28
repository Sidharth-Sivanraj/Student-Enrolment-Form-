// Theme Toggle

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.remove("dark");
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

// Form

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function (e) {

  e.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const studentId = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const address = document.getElementById("address").value.trim();

  // check
  

  const nameRegex = /^[A-Za-z\s]+$/;
  const numberRegex = /^[0-9]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !studentId || !email || !contact || !address) {
    alert("Please fill all fields.");
    return;
  }

  if (!nameRegex.test(name)) {
    alert("Student name should contain only letters.");
    return;
  }

  if (!numberRegex.test(studentId)) {
    alert("Student ID should contain only numbers.");
    return;
  }

  if (!numberRegex.test(contact) || contact.length < 10) {
    alert("Contact number should contain minimum 10 digits.");
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Please enter a valid email.");
    return;
  }

  // Object

  const student = {
    name,
    studentId,
    email,
    contact,
    address
  };

  // Local Storage

  let students = JSON.parse(localStorage.getItem("students")) || [];

  students.push(student);

  localStorage.setItem("students", JSON.stringify(students));

  alert("Student registered successfully!");

  studentForm.reset();

});