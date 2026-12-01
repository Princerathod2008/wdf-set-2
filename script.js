const rentals = [];
const rates = {
    Camera: 400,
    Projector: 300,
    Speaker: 200
};
class EquipmentRental {
    constructor(customerName, mobile, equipment, days, delivery) {
        this.customerName = customerName;
        this.mobile = mobile;
        this.equipment = equipment;
        this.days = days;
        this.delivery = delivery;
    }
    calculateCharge() {
        const deliveryCharge = this.delivery === "Home Delivery" ? 100 : 0;
        return (rates[this.equipment] * this.days) + deliveryCharge;
    }
}
const form = document.getElementById("rentalForm");
const tableBody = document.getElementById("rentalTableBody");
function showError(id, message) {
    document.getElementById(id).textContent = message;
}
function clearMessages() {
    ["nameError", "mobileError", "daysError", "equipmentError",
     "deliveryError", "policyError"].forEach(id => showError(id, ""));
    document.getElementById("successMessage").textContent = "";
}
function validateForm() {
    clearMessages();
    let valid = true;
    const name = document.getElementById("customerName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const daysValue = document.getElementById("days").value.trim();
    const equipment = document.getElementById("equipment").value;
    const delivery = document.querySelector('input[name="delivery"]:checked');
    const policy = document.getElementById("policy").checked;
    if (name.replace(/\s/g, "").length < 3) {
        showError("nameError", "Name must contain at least 3 non-space characters.");
        valid = false;
    }
    if (!/^\d{10}$/.test(mobile)) {
        showError("mobileError", "Enter exactly 10 digits.");
        valid = false;
    }
    const days = Number(daysValue);
    if (daysValue === "" || !Number.isInteger(days) || days < 1 || days > 7) {
        showError("daysError", "Rental days must be an integer from 1 to 7.");
        valid = false;
    }
    if (!equipment) {
        showError("equipmentError", "Please select equipment.");
        valid = false;
    }
    if (!delivery) {
        showError("deliveryError", "Please select a delivery option.");
        valid = false;
    }
    if (!policy) {
        showError("policyError", "You must accept the rental policy.");
        valid = false;
    }
    return valid;
}
function updateSummary() {
    const total = rentals.reduce((sum, rental) => sum + rental.calculateCharge(), 0);
    document.getElementById("activeCount").textContent = rentals.length;
    document.getElementById("grandTotal").textContent = "Rs. " + total;
}
function renderRentals() {
    tableBody.innerHTML = "";
    if (rentals.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="empty">No rentals added yet.</td></tr>';
    } else {
        rentals.forEach((rental, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${escapeHTML(rental.customerName)}</td>
                <td>${rental.equipment}</td>
                <td>${rental.days}</td>
                <td>${rental.delivery}</td>
                <td>Rs. ${rental.calculateCharge()}</td>
                <td><button type="button" class="remove-btn" data-index="${index}">Remove</button></td>
            `;
            tableBody.appendChild(row);
        });
    }
    updateSummary();
}
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}
form.addEventListener("submit", function(event) {
    event.preventDefault();
    if (!validateForm()) {
        return;
    }
    const name = document.getElementById("customerName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const equipment = document.getElementById("equipment").value;
    const days = Number(document.getElementById("days").value);
    const delivery = document.querySelector('input[name="delivery"]:checked').value;
    const rental = new EquipmentRental(name, mobile, equipment, days, delivery);
    rentals.push(rental);
    renderRentals();
    form.reset();
    clearMessages();
    document.getElementById("successMessage").textContent = "Rental added successfully!";
});
tableBody.addEventListener("click", function(event) {
    if (event.target.classList.contains("remove-btn")) {
        const index = Number(event.target.dataset.index);
        rentals.splice(index, 1);
        renderRentals();
    }
});
form.addEventListener("reset", function() {
    clearMessages();
});
