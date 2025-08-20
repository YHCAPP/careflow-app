/*
 * CareFlow client‑side behaviour
 *
 * This file contains all of the logic required to drive the CareFlow
 * dashboard.  It implements responsive navigation, a searchable patient
 * list and a modal form for adding new patients.  Data is stored
 * client‑side in an array – in a real application this would be
 * replaced by server calls.
 */

// Maintain a simple in‑memory list of patients
const patients = [];

// Grab DOM references
const sidebar = document.getElementById('sidebar');
const openSidebarBtn = document.getElementById('openSidebarBtn');
const closeSidebarBtn = document.getElementById('closeSidebarBtn');
const modal = document.getElementById('patientModal');
const overlay = document.getElementById('overlay');
const addPatientBtn = document.getElementById('addPatientBtn');
const cancelModalBtn = document.getElementById('cancelModalBtn');
const patientForm = document.getElementById('patientForm');
const patientsTableBody = document.querySelector('#patientsTable tbody');
const searchInput = document.getElementById('searchInput');

// Summary counters
const totalPatientsEl = document.getElementById('totalPatients');
const activeCarePlansEl = document.getElementById('activeCarePlans');
const upcomingAppointmentsEl = document.getElementById('upcomingAppointments');

// Utility to update summary cards
function updateSummary() {
  totalPatientsEl.textContent = patients.length;
  // For demonstration purposes we derive fake numbers for active care plans
  // and upcoming appointments. In a real app these would reflect real data.
  activeCarePlansEl.textContent = patients.filter(p => p.condition).length;
  upcomingAppointmentsEl.textContent = Math.max(0, patients.length - 1);
}

// Render the table rows based on patients array and optional filter
function renderTable(filter = '') {
  // Clear table
  patientsTableBody.innerHTML = '';
  const lowerFilter = filter.trim().toLowerCase();
  patients
    .filter(p =>
      p.name.toLowerCase().includes(lowerFilter) ||
      p.condition.toLowerCase().includes(lowerFilter)
    )
    .forEach(p => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${p.name}</td>
        <td>${p.age}</td>
        <td>${p.condition}</td>
        <td>${p.date}</td>
      `;
      patientsTableBody.appendChild(row);
    });
}

// Open the modal and overlay
function openModal() {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
  // Reset form
  patientForm.reset();
}

// Close the modal and overlay
function closeModal() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}

// Add a new patient to the list
function addPatient(event) {
  event.preventDefault();
  const name = document.getElementById('patientName').value.trim();
  const age = parseInt(document.getElementById('patientAge').value, 10);
  const condition = document.getElementById('patientCondition').value.trim();
  const date = document.getElementById('patientDate').value;
  if (!name || !condition || !date || isNaN(age)) {
    alert('Please fill in all fields correctly.');
    return;
  }
  patients.push({ name, age, condition, date });
  updateSummary();
  renderTable(searchInput.value);
  closeModal();
}

// Toggle the sidebar on small screens
function openSidebar() {
  sidebar.classList.add('show');
  overlay.classList.remove('hidden');
  // Show close button
  closeSidebarBtn.style.display = 'block';
}

function closeSidebar() {
  sidebar.classList.remove('show');
  overlay.classList.add('hidden');
}

// Event listeners
openSidebarBtn.addEventListener('click', openSidebar);
closeSidebarBtn.addEventListener('click', closeSidebar);
addPatientBtn.addEventListener('click', openModal);
cancelModalBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', () => {
  // Close both sidebar and modal depending on which is open
  if (!modal.classList.contains('hidden')) closeModal();
  if (sidebar.classList.contains('show')) closeSidebar();
});
patientForm.addEventListener('submit', addPatient);
searchInput.addEventListener('input', () => {
  renderTable(searchInput.value);
});

// Initialize UI with sample data
function init() {
  // Populate with a couple of demo patients
  patients.push(
    { name: 'John Doe', age: 55, condition: 'Hypertension', date: '2025-07-15' },
    { name: 'Jane Smith', age: 43, condition: 'Diabetes', date: '2025-08-01' }
  );
  updateSummary();
  renderTable();
}

// Wait for DOM content loaded before initialising
document.addEventListener('DOMContentLoaded', init);