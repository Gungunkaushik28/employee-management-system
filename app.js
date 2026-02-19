const fs = require("fs");
const readline = require("readline");

const FILE_NAME = "employees.json";

// Create readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Load employees from file
function loadEmployees() {
  if (!fs.existsSync(FILE_NAME)) {
    return [];
  }
  const data = fs.readFileSync(FILE_NAME);
  return JSON.parse(data);
}

// Save employees to file
function saveEmployees(employees) {
  fs.writeFileSync(FILE_NAME, JSON.stringify(employees, null, 2));
}

// Main Menu
function showMenu() {
  console.log("\nEmployee Management System");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Update Employee");
  console.log("4. Delete Employee");
  console.log("5. Exit");

  rl.question("Select an option: ", handleMenu);
}

// Handle Menu Option
function handleMenu(option) {
  switch (option) {
    case "1":
      addEmployee();
      break;
    case "2":
      listEmployees();
      break;
    case "3":
      updateEmployee();
      break;
    case "4":
      deleteEmployee();
      break;
    case "5":
      console.log("Exiting...");
      rl.close();
      break;
    default:
      console.log("Invalid option!");
      showMenu();
  }
}

// Add Employee
function addEmployee() {
  rl.question("Employee Name: ", (name) => {
    if (!name) {
      console.log("Name cannot be empty!");
      return showMenu();
    }

    rl.question("Position: ", (position) => {
      rl.question("Salary: ", (salary) => {
        if (isNaN(salary)) {
          console.log("Salary must be a number!");
          return showMenu();
        }

        let employees = loadEmployees();

        const newEmployee = {
          id: Date.now(),
          name,
          position,
          salary: Number(salary),
        };

        employees.push(newEmployee);
        saveEmployees(employees);

        console.log("Employee added successfully!");
        showMenu();
      });
    });
  });
}

// List Employees
function listEmployees() {
  const employees = loadEmployees();

  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    console.log("\nEmployee List:");
    employees.forEach((emp) => {
      console.log(
        `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: $${emp.salary}`,
      );
    });
    console.log("Total employees:", employees.length);
  }

  showMenu();
}

// Update Employee
function updateEmployee() {
  rl.question("Enter Employee ID to update: ", (id) => {
    let employees = loadEmployees();
    const index = employees.findIndex((emp) => emp.id == id);

    if (index === -1) {
      console.log("Employee not found!");
      return showMenu();
    }

    rl.question("New Name: ", (name) => {
      rl.question("New Position: ", (position) => {
        rl.question("New Salary: ", (salary) => {
          if (isNaN(salary)) {
            console.log("Salary must be a number!");
            return showMenu();
          }

          employees[index] = {
            ...employees[index],
            name,
            position,
            salary: Number(salary),
          };

          saveEmployees(employees);
          console.log("Employee updated successfully!");
          showMenu();
        });
      });
    });
  });
}

// Delete Employee
function deleteEmployee() {
  rl.question("Enter Employee ID to delete: ", (id) => {
    let employees = loadEmployees();
    const index = employees.findIndex((emp) => emp.id == id);

    if (index === -1) {
      console.log("Employee not found!");
      return showMenu();
    }

    employees.splice(index, 1);
    saveEmployees(employees);

    console.log("Employee deleted successfully!");
    showMenu();
  });
}

// Start Program
showMenu();
