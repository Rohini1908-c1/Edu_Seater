function assignSeat() {
    let regNo = document.getElementById("regNo").value.trim();
    let branch = document.getElementById("branch").value.trim();
    let branchCode = document.getElementById("branchCode").value.trim();
    let subject = document.getElementById("subject").value.trim();

    if (!regNo || !branch || !branchCode || !subject) {
        alert("Please fill in all fields before submitting.");
        return;
    }

    // Generate a seat number using the last 3 digits of regNo + branchCode
    let seatNumber = `S-${regNo.slice(-3)}-${branchCode}`;

    // Display the seat number
    document.getElementById("seat").value = seatNumber;
}

// Help Button Toggle with Smooth Animation
const helpBtn = document.getElementById('help-btn');
const emailContainer = document.getElementById('email-container');

helpBtn.addEventListener('click', () => {
    if (emailContainer.classList.contains('show')) {
        emailContainer.classList.remove('show');
        emailContainer.classList.add('hide');
        setTimeout(() => {
            emailContainer.style.display = 'none';
        }, 300); // Matches animation duration
    } else {
        emailContainer.style.display = 'block';
        setTimeout(() => {
            emailContainer.classList.remove('hide');
            emailContainer.classList.add('show');
        }, 10);
    }
});
