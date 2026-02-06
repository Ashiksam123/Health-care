const doctors = [
  {
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiology",
    experience: "10 Years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d"
  },
  {
    name: "Dr. Priya Sharma",
    specialty: "Dentist",
    experience: "8 Years",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f"
  },
  {
    name: "Dr. Arjun Patel",
    specialty: "Dermatology",
    experience: "6 Years",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7"
  }
];

let selectedDoctor = null;

const doctorList = document.getElementById("doctorList");
const searchInput = document.getElementById("searchInput");

// Render Doctors
function renderDoctors(filter = "") {

  doctorList.innerHTML = "";

  doctors
    .filter(doc => doc.specialty.toLowerCase().includes(filter.toLowerCase()))
    .forEach(doc => {

      const col = document.createElement("div");
      col.className = "col-md-4 mb-4";

      col.innerHTML = `
        <div class="card doctor-card shadow-sm h-100">
          <img src="${doc.image}" class="card-img-top">
          <div class="card-body">
            <h5>${doc.name}</h5>
            <p>${doc.specialty}</p>
            <p class="text-muted">${doc.experience}</p>
            <button class="btn btn-primary w-100 mb-2" onclick="openAppointment('${doc.name}')">Book Appointment</button>
            <button class="btn btn-outline-secondary w-100" onclick="viewProfile('${doc.name}')">View Profile</button>
          </div>
        </div>
      `;

      doctorList.appendChild(col);
    });
}

// Search
searchInput.addEventListener("input", (e) => {
  renderDoctors(e.target.value);
});

// Open Appointment Modal
function openAppointment(name) {
  selectedDoctor = name;
  new bootstrap.Modal(document.getElementById("appointmentModal")).show();
}

// Submit Appointment
function submitAppointment() {

  const patientName = document.getElementById("patientName").value;
  const date = document.getElementById("appointmentDate").value;
  const notes = document.getElementById("notes").value;

  if (!patientName || !date) return alert("Fill required fields");

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  appointments.push({
    doctor: selectedDoctor,
    patientName,
    date,
    notes
  });

  localStorage.setItem("appointments", JSON.stringify(appointments));

  alert("Appointment Booked!");

  document.getElementById("patientName").value = "";
  document.getElementById("appointmentDate").value = "";
  document.getElementById("notes").value = "";

  bootstrap.Modal.getInstance(document.getElementById("appointmentModal")).hide();
}

// View Profile (Simple Alert Demo)
function viewProfile(name) {
  const doc = doctors.find(d => d.name === name);
  alert(`${doc.name}\nSpecialty: ${doc.specialty}\nExperience: ${doc.experience}`);
}

// Initial Load
renderDoctors();
