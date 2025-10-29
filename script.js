let employees = JSON.parse(localStorage.getItem("employees")) || [];
const tableBody = document.querySelector("#employeeTable tbody");
const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const paginationDiv = document.getElementById("pagination");
let currentPage = 1;
const rowsPerPage = 5;
function displayTable() {
  tableBody.innerHTML = "";
  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const paginatedData = employees.slice(start, end);
  paginatedData.forEach((emp, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td data-label="Name">${emp.name}</td>
      <td data-label="Department">${emp.dept}</td>
      <td data-label="Role">${emp.role}</td>
      <td><button class="delete-btn" onclick="deleteEmployee(${start + index})">Delete</button></td>
    `;
    tableBody.appendChild(row);
  });

  displayPagination();
}
function displayPagination() {
  paginationDiv.innerHTML = "";
  const pageCount = Math.ceil(employees.length / rowsPerPage);

  for (let i = 1; i <= pageCount; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.classList.add("page-btn");
    if (i === currentPage) btn.classList.add("active");
    btn.addEventListener("click", () => {
      currentPage = i;
      displayTable();
    });
    paginationDiv.appendChild(btn);
  }
}
function addEmployee() {
  const name = document.getElementById("name").value.trim();
  const dept = document.getElementById("dept").value.trim();
  const role = document.getElementById("role").value.trim();
  if (!name || !dept || !role) {
    alert("Please fill all fields!");
    return;
  }

  employees.push({ name, dept, role });
  displayTable();

  document.getElementById("name").value = "";
  document.getElementById("dept").value = "";
  document.getElementById("role").value = "";
}
function saveEmployees() {
  localStorage.setItem("employees", JSON.stringify(employees));
  alert("Data saved successfully!");
}
function clearAll() {
  if (confirm("Are you sure you want to clear all data?")) {
    employees = [];
    localStorage.removeItem("employees");
    displayTable();
  }
}
function deleteEmployee(index) {
  employees.splice(index, 1);
  displayTable();
}

addBtn.addEventListener("click", addEmployee);
saveBtn.addEventListener("click", saveEmployees);
clearBtn.addEventListener("click", clearAll);

displayTable();
