
let studentData = {};

function checkLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(position => {
    const studentId = document.getElementById("studentId").value;
    if (!studentId) {
      alert("Please enter Student ID");
      return;
    }

    studentData[studentId] = {
      location: {
        lat: position.coords.latitude,
        lon: position.coords.longitude
      },
      submission: "",
      present: false
    };

    document.getElementById("login").style.display = "none";
    document.getElementById("submission").style.display = "block";
  }, () => {
    alert("Location access denied");
  });
}

function submitAssignment() {
  const studentId = document.getElementById("studentId").value;
  const submission = document.getElementById("assignment").value;

  if (!submission) {
    alert("Please enter your assignment");
    return;
  }

  studentData[studentId].submission = submission;
  document.getElementById("submission").style.display = "none";
  document.getElementById("faculty").style.display = "block";
}

function markAttendance() {
  const studentId = document.getElementById("studentId").value;
  studentData[studentId].present = true;

  const log = document.getElementById("attendanceLog");
  log.innerHTML = `
    <p><strong>Student ID:</strong> ${studentId}</p>
    <p><strong>Location:</strong> ${studentData[studentId].location.lat}, ${studentData[studentId].location.lon}</p>
    <p><strong>Submission:</strong> ${studentData[studentId].submission}</p>
    <p><strong>Status:</strong> Present</p>
  `;
}
