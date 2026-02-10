function showForm(type) {
    document.getElementById("patientForm").classList.add("hidden");
    document.getElementById("volunteerForm").classList.add("hidden");

    if (type === "patient") {
        document.getElementById("patientForm").classList.remove("hidden");
    } else {
        document.getElementById("volunteerForm").classList.remove("hidden");
    }
}

const patientForm = document.getElementById("patientForm");
const volunteerForm = document.getElementById("volunteerForm");
const responseBox = document.getElementById("responseBox");

patientForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const urgency = document.getElementById("urgency").value;
    const supportType = document.getElementById("supportType").value;

    let message = "Thank you. Our team will review your request.";

    // 🤖 Simple AI / Automation Logic
    if (urgency === "High") {
        message = "🚨 HIGH PRIORITY: Our team will contact you within 2 hours.";
    } 
    else if (supportType === "Blood Requirement") {
        message = "🩸 Blood request received. Nearby blood banks will be notified.";
    } 
    else if (supportType === "Consultation") {
        message = "👨‍⚕️ Consultation request received. A medical volunteer will connect within 24 hours.";
    }

    responseBox.innerText = message;
    responseBox.classList.remove("hidden");
    patientForm.reset();
});

volunteerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    responseBox.innerText = "💙 Thank you for registering as a volunteer! We will contact you soon.";
    responseBox.classList.remove("hidden");
    volunteerForm.reset();
});
