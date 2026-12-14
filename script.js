const notificationBtn = document.getElementById("notificationBtn");
const logoutBtn = document.getElementById("logoutBtn");

const viewPassBtn = document.getElementById("viewPassBtn");
const closePassModal = document.getElementById("closePassModal");
const passModal = document.getElementById("passModal");

const cancelBookingBtn = document.getElementById("cancelBookingBtn");

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

if (notificationBtn) {
    notificationBtn.addEventListener("click", function () {
        showToast("You are all caught up! No new notifications.");
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        const confirmLogout = confirm("Are you sure you want to log out?");

        if (confirmLogout) {
            showToast("You have been logged out successfully.");
        }
    });
}

if (viewPassBtn && passModal) {
    viewPassBtn.addEventListener("click", function () {
        passModal.classList.add("show");
    });
}

if (closePassModal && passModal) {
    closePassModal.addEventListener("click", function () {
        passModal.classList.remove("show");
    });
}

if (passModal) {
    passModal.addEventListener("click", function (event) {
        if (event.target === passModal) {
            passModal.classList.remove("show");
        }
    });
}

if (cancelBookingBtn) {
    cancelBookingBtn.addEventListener("click", function () {
        const confirmCancel = confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (confirmCancel) {
            showToast("Your booking cancellation has been recorded.");

            const bookingCard = document.querySelector(".booking-card");

            if (bookingCard) {
                bookingCard.innerHTML = `
                    <div>
                        <h3>No Active Bookings</h3>
                        <p>You currently have no active bookings.</p>
                    </div>
                `;
            }
        }
    });
}