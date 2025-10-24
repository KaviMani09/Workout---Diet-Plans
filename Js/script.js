// JavaScript for responsive navigation menu
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const bars = document.querySelectorAll(".menu-toggle-bar");

function toggleMenu() {
    navigation.classList.toggle("active");

    bars[0].style.transform = navigation.classList.contains("active")
        ? "rotate(45deg) translate(5px, 5px)"
        : "none";
    bars[1].style.opacity = navigation.classList.contains("active") ? "0" : "1";
    bars[2].style.transform = navigation.classList.contains("active")
        ? "rotate(-45deg) translate(7px, -6px)"
        : "none";
}

menuToggle.addEventListener("click", toggleMenu);
document.addEventListener("click", (e) => {
    if (
        !navigation.contains(e.target) &&
        !menuToggle.contains(e.target) &&
        navigation.classList.contains("active")
    ) {
        toggleMenu();
    }
});
window.addEventListener("resize", () => {
    if (window.innerWidth > 1024 && navigation.classList.contains("active"))
        toggleMenu();
});




// ================ Utility Functions and Core Calculator Functions ================= //

// Utility functions
window._ = (id) => document.getElementById(id);
window.$ = (selector) => document.querySelector(selector);
window.$$ = (selector) => Array.from(document.querySelectorAll(selector));
window.log = console.log;

// Core Calculator Functions
window.switcher = function (button, id, action) {
    _("" + id).value = button.value;
    _("" + id + "-a")?.classList.remove("button-switcher--active");
    _("" + id + "-b")?.classList.remove("button-switcher--active");
    button.classList.add("button-switcher--active");
    toggleRelatedInputs(button, id, action);
};

window.toggleRelatedInputs = function (element, id, action) {
    element = element instanceof Event ? element.target : element;
    id = id ?? element.id;
    let value = element.value;
    if (element.type == "select-one") value = element.selectedIndex;
    $$("." + id).forEach((element) => {
        element.classList.add("related-item-hidden");
    });
    $$(".related-to-" + id + "-" + value)?.forEach((element) => {
        element.classList.remove("related-item-hidden");
    });
};

window.isMetricSystem = function () {
    return $(".system-switcher").classList.contains("system-switcher--active");
};

window.setSystem = function (system) {
    const add =
        system == "metric" ? ".imperial-system-item" : ".metric-system-item";
    $$(".system-item-hidden").forEach((element) => {
        element.classList.remove("system-item-hidden");
    });
    $$(add).forEach((element) => {
        element.classList.add("system-item-hidden");
    });
    localStorage.setItem("system", system);
};

window.toggleSystem = function (button) {
    button.classList.toggle("system-switcher--active");
    if (button.classList.contains("system-switcher--active")) {
        return setSystem("metric");
    }
    return setSystem("imperial");
};

window.isHidden = function (element) {
    const styles = window.getComputedStyle(element);
    return styles.display === "none" || styles.visibility === "hidden";
};

window.output = {
    value: null,
    val: function (value) {
        this.value = value;
        return this;
    },
    set: function (elementId) {
        _(elementId).innerHTML = this.value;
        return this;
    },
};

window.oninput = {
    box: $("#error-box"),
    list: $("#error-list"),
    value: null,
    elementId: null,
    shown: false,
    processed: false,
    silent: false,
    reset: function () {
        this.shown = false;
        this.box.classList.remove("calculator-result--error-active");
        $$(".input-field--error")?.forEach((el) =>
            el.classList.remove("input-field--error")
        );
        $$(".calculator-result:not(.calculator-result--error)").forEach((el) =>
            el.classList.remove("calculator-result--hidden")
        );
    },
    error: function (
        inputId,
        message = `Incorrect value for "${inputId}"`,
        last = false
    ) {
        if (this.silent) return;
        if (this.processed) this.reset();
        if (!Array.isArray(inputId)) inputId = [inputId];
        for (const inputIdItem of inputId)
            _(inputIdItem)?.parentNode.classList.add("input-field--error");
        if (!this.shown) {
            this.processed = false;
            this.shown = true;
            this.list.innerHTML = "";
            this.box.classList.add("calculator-result--error-active");
            $$(".calculator-result:not(.calculator-result--error)").forEach((el) =>
                el.classList.add("calculator-result--hidden")
            );
        }
        const element = document.createElement("p");
        element.classList.add("calculator-error__item");
        element.innerHTML = message;
        this.list.append(element);
        if (last) this.processed = true;
    },
    exception(inputId, message) {
        if (typeof message != "string") {
            let error = "";
            if (message instanceof Error) {
                error = message.toString();
            }
            if (Array.isArray(inputId) && inputId.length == 0) {
                message = `${error}`;
            } else {
                message = `Value${Array.isArray(inputId) ? "s" : ` "${this.get(inputId).value}"`
                    } of "${inputId}" ${Array.isArray(inputId) ? "are" : "is"
                    } invalid.<br/>${error}`;
            }
        }
        return this.error(inputId, message, true);
    },
    valid: function () {
        if (!this.shown || this.processed) this.reset();
        this.processed = true;
        this.silent = false;
        return !this.shown;
    },
    get: function (elementId) {
        this.elementId = elementId;
        let element = _(elementId);
        this.silent = false;
        if (element == null) {
            this.value = null;
        } else {
            this.value = element.value;
            for (; element && element !== document; element = element.parentNode) {
                if (element.classList.contains("related-item-hidden"))
                    this.silent = true;
            }
        }
        return this;
    },
    index: function () {
        this.value = _(this.elementId).selectedIndex;
        return this;
    },
    default: function (value) {
        if (!this.value) this.value = value;
        return this;
    },
    gt: function (
        compare = 0,
        errorText = `The ${this.elementId} must be greater than ${compare}.`
    ) {
        compare = isNaN(compare) ? Number(_(compare).value) : compare;
        if (this.value === "" || isNaN(Number(this.value)))
            this.error(this.elementId, `The ${this.elementId} must be a number.`);
        else if (Number(this.value) <= compare)
            this.error(this.elementId, errorText);
        return this;
    },
    gte: function (
        compare = 0,
        errorText = `The ${this.elementId} must be greater than or equal to ${compare}.`
    ) {
        compare = isNaN(compare) ? Number(_(compare).value) : compare;
        if (this.value === "" || isNaN(Number(this.value)))
            this.error(this.elementId, `The ${this.elementId} must be a number.`);
        else if (Number(this.value) < compare)
            this.error(this.elementId, errorText);
        return this;
    },
    lte: function (
        compare = 0,
        errorText = `The ${this.elementId} must be less than or equal to ${compare}.`
    ) {
        compare = isNaN(compare) ? Number(_(compare).value) : compare;
        if (this.value === "" || isNaN(Number(this.value)))
            this.error(this.elementId, `The ${this.elementId} must be a number.`);
        else if (Number(this.value) > compare)
            this.error(this.elementId, errorText);
        return this;
    },
    integer: function (
        errorText = `The ${this.elementId} must be integer number (-3, -2, -1, 0, 1, 2, 3, ...).`
    ) {
        if (!this.value.match(/^-?(0|[1-9]\d*)$/))
            this.error(this.elementId, errorText);
        return this;
    },
    _naturalRegexp: /^([1-9]\d*)$/,
    natural: function (
        errorText = `The ${this.elementId} must be a natural number (1, 2, 3, ...).`
    ) {
        if (!this.value.match(this._naturalRegexp))
            this.error(this.elementId, errorText);
        return this;
    },
    number: function (errorText = `The "${this.elementId}" must be a number.`) {
        if (this.value === "" || isNaN(Number(this.value)))
            this.error(this.elementId, errorText);
        return this;
    },
    percentage: function (
        errorText = `The "${this.elementId}" must be a number between 0 and 100.`
    ) {
        if (
            this.value === "" ||
            isNaN(Number(this.value)) ||
            Number(this.value) < 0 ||
            Number(this.value) > 100
        )
            this.error(this.elementId, errorText);
        return this;
    },
    positive: function (
        errorText = `The ${this.elementId} must be greater than 0.`
    ) {
        this.gt(0, errorText);
        return this;
    },
    val: function () {
        if (this.value === "" || this.value === null) return null;
        return Number(this.value);
    },
    raw: function () {
        return this.value;
    },
};

window.sysnumconv = function (element) {
    const id = element.dataset.target;
    const metric = _(id);
    const imperial = _(id + "_imperial");
    if (window.isMetricSystem()) {
        let value = metric.value;
        imperial.value = eval(imperial.dataset.formula.replace(/value/g, value)).toFixed(2);
    } else {
        let value = imperial.value;
        metric.value = eval(metric.dataset.formula.replace(/value/g, value)).toFixed(2);
    }
};

window.updateHeight = function (element) {
    var id = element.dataset.target;
    var cm = _(id);
    var feet = _(id + "_ft");
    var inches = _(id + "_in");
    if (window.isMetricSystem()) {
        feet.value = Math.floor((cm.value * 0.393701) / 12);
        inches.value = ((cm.value * 0.393701) % 12).toFixed(2);
    } else {
        cm.value = (feet.value * 30.48 + inches.value * 2.54).toFixed(2);
    }
};

window.delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
window.generateRandomDigit = () => Math.floor(Math.random() * 10);
let animateElement = async (element) => {
    const originalText = element.innerHTML;
    let digitIndices = [];
    let originalDigits = [];

    [...originalText].forEach((char, index) => {
        if (!isNaN(parseInt(char, 10)) && char !== " ") {
            digitIndices.push(index);
            originalDigits.push(char);
        }
    });

    for (let i = 0; i < 10; i++) {
        let textArray = [...originalText];
        digitIndices.forEach((index) => {
            textArray[index] = generateRandomDigit();
        });
        element.innerHTML = textArray.join("");
        await delay(30);
    }

    digitIndices.forEach((index, digitIndex) => {
        let textArray = [...originalText];
        textArray[index] = originalDigits[digitIndex];
        element.innerHTML = textArray.join("");
    });
};
window.animateElements = function () {
    $$(".animate").forEach((element) => animateElement(element));
};

// Macro split function
const macroSplit = (calories) => {
    const carbs = (calories * 0.4 / 4).toFixed(2); // 1g carbs = 4 cal
    const protein = (calories * 0.3 / 4).toFixed(2); // 1g protein = 4 cal
    const fat = (calories * 0.3 / 9).toFixed(2); // 1g fat = 9 cal
    return { carbs, protein, fat };
};

// Main calculation function
function calculate() {
    const gender = oninput.get("gender").raw();
    const formula = oninput.get("formula").index().val();
    const activityVal = oninput.get("activity").index().val();
    const weight = oninput.get("weight").gt(0).val();
    let height = oninput.get("height").gt(0).val();
    let age = oninput.get("age").natural().gte(18).lte(80).val();
    let bodyFat = 0;
    if (!oninput.valid()) return;
    if (formula === 2) {
        bodyFat = oninput.get("fat").gt(0).val();
        if (!oninput.valid()) return;
    }

    let bmr = 0;
    let activity = 1;
    switch (activityVal) {
        case 0: activity = 1; break;
        case 1: activity = 1.2; break;
        case 2: activity = 1.375; break;
        case 3: activity = 1.465; break;
        case 4: activity = 1.55; break;
        case 5: activity = 1.725; break;
        case 6: activity = 1.9; break;
    }

    switch (formula) {
        case 0:
            if (gender === "male") {
                bmr = (10 * weight + 6.25 * height - 5 * age + 5) * activity;
            } else {
                bmr = (10 * weight + 6.25 * height - 5 * age - 161) * activity;
            }
            break;
        case 1:
            if (gender === "male") {
                bmr = (13.397 * weight + 4.799 * height - 5.677 * age + 88.362) * activity;
            } else {
                bmr = (9.247 * weight + 3.098 * height - 4.33 * age + 447.593) * activity;
            }
            break;
        case 2:
            bmr = (370 + 21.6 * (1 - bodyFat / 100) * weight) * activity;
            break;
    }
    let step = 250;
    bmr = +bmr.toFixed(0);

    const weightLoss = isMetricSystem() ? 0.25 : 0.5;
    const weightUnit = isMetricSystem() ? "kg" : "lb";
    _("text-result").innerHTML = numberWithCommas(bmr);
    _("text-result-1").innerHTML = numberWithCommas(bmr);

    if (activity === 1) {
        _("result").style.display = "none";
    } else {
        _("result").style.display = "block";

        const levels = [
            { id: 1, cal: bmr - step * 4, weight: -weightLoss * 4 },
            { id: 2, cal: bmr - step * 2, weight: -weightLoss * 2 },
            { id: 3, cal: bmr - step, weight: -weightLoss },
            { id: 4, cal: bmr, weight: 0 },
            { id: 5, cal: bmr + step, weight: weightLoss },
            { id: 6, cal: bmr + step * 2, weight: weightLoss * 2 },
            { id: 7, cal: bmr + step * 4, weight: weightLoss * 4 }
        ];

        levels.forEach(level => {
            const macros = macroSplit(level.cal);
            _(`result_${level.id}_weight`).innerHTML = `${level.weight >= 0 ? "+" : ""}${level.weight} ${weightUnit}/week`;
            _(`result_${level.id}`).innerHTML = numberWithCommas(level.cal) + " cal/day";
            _(`result_${level.id}_percent`).innerHTML = getPercent(level.cal, bmr) + "%";
            _(`result_${level.id}_carbs`).innerHTML = macros.carbs + "g";
            _(`result_${level.id}_protein`).innerHTML = macros.protein + "g";
            _(`result_${level.id}_fat`).innerHTML = macros.fat + "g";
        });
    }

    // Update profile modal with macro split for BMR
    const profileMacros = macroSplit(bmr);
    _("profile-carbs").innerHTML = profileMacros.carbs + " g";
    _("profile-protein").innerHTML = profileMacros.protein + " g";
    _("profile-fat").innerHTML = profileMacros.fat + " g";

    // Add customer to table after successful calculation
    addCustomerToTable();
}


function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function getPercent(partial, total) {
    return ((partial * 100) / total).toFixed(0);
}

// Customer Table Functionality
let customerData = JSON.parse(localStorage.getItem("customerData")) || [];

// Initialize table on page load
document.addEventListener("DOMContentLoaded", () => {
    updateCustomerTable();
});

// Add customer to table
function addCustomerToTable() {
    try {
        const date = document.getElementById("date")?.value || "N/A";
        const name = document.getElementById("name")?.value || "N/A";
        const gender = document.getElementById("gender")?.value || "N/A";
        const age = document.getElementById("age")?.value || "N/A";
        const weight = document.getElementById("weight")?.value || "N/A";
        const height = document.getElementById("height")?.value || "N/A";
        const activity = document.getElementById("activity")?.value || "N/A";
        const tdee = document.getElementById("text-result")?.textContent || "N/A";
        const carbs = document.getElementById("profile-carbs")?.textContent.replace(" g", "") || "N/A";
        const protein = document.getElementById("profile-protein")?.textContent.replace(" g", "") || "N/A";
        const fat = document.getElementById("profile-fat")?.textContent.replace(" g", "") || "N/A";
        const formula = document.getElementById("formula")?.value || "N/A";
        const bodyFat = document.getElementById("fat")?.value || "N/A";

        const customer = {
            date,
            name,
            gender,
            age,
            weight,
            height,
            activity,
            tdee,
            carbs,
            protein,
            fat,
            formula,
            bodyFat,
        };
        customerData.push(customer);
        localStorage.setItem("customerData", JSON.stringify(customerData));
        console.log("Customer added:", customer);
        updateCustomerTable();
    } catch (err) {
        console.error("Error adding customer to table:", err);
    }
}

// Update customer table
function updateCustomerTable() {
    try {
        const tableBody = document.getElementById("customer-table-body");
        if (!tableBody) {
            console.error("Customer table body not found");
            return;
        }

        tableBody.innerHTML = "";
        customerData.forEach((customer, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
               <td>
  ${new Date(customer.date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',   // use 'numeric' for numbers, 'long' for full month
    year: 'numeric'
  })}
</td>
<td>${customer.name}</td>
<td>${customer.gender}</td>
<td>${customer.age}</td>
                <td class="action-buttons">
                    <button class="btn-profile" onclick="showProfile(${index})">Profile</button>
                    <button class="btn-edit" onclick="showEdit(${index})">Edit</button>
                    <button class="btn-delete" onclick="deleteCustomer(${index})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
        console.log("Table updated with", customerData.length, "rows");
    } catch (err) {
        console.error("Error updating customer table:", err);
    }
}

// Show profile modal
function showProfile(index) {
    try {
        const customer = customerData[index];
        if (_("profile-name")) document.getElementById("profile-name").textContent = customer.name;
        if (_("profile-gender")) document.getElementById("profile-gender").textContent = customer.gender;
        if (_("profile-age")) document.getElementById("profile-age").textContent = customer.age + " years";
        if (_("profile-weight")) document.getElementById("profile-weight").textContent = customer.weight + " kg";
        if (_("profile-height")) document.getElementById("profile-height").textContent = customer.height + " cm";
        if (_("profile-activity")) document.getElementById("profile-activity").textContent = customer.activity;
        if (_("profile-tdee")) document.getElementById("profile-tdee").textContent = numberWithCommas(customer.tdee) + " cal/day";
        if (_("profile-carbs")) document.getElementById("profile-carbs").textContent = customer.carbs + " g";
        if (_("profile-protein")) document.getElementById("profile-protein").textContent = customer.protein + " g";
        if (_("profile-fat")) document.getElementById("profile-fat").textContent = customer.fat + " g";
        if (_("profile-modal")) document.getElementById("profile-modal").style.display = "flex";
    } catch (err) {
        console.error("Error showing profile:", err);
    }
}

// Show edit modal
function showEdit(index) {
    try {
        const customer = customerData[index];
        if (_("edit-index")) document.getElementById("edit-index").value = index;
        if (_("edit-name")) document.getElementById("edit-name").value = customer.name === "N/A" ? "" : customer.name;
        if (_("edit-gender")) document.getElementById("edit-gender").value = customer.gender;
        if (_("edit-age")) document.getElementById("edit-age").value = customer.age === "N/A" ? "" : customer.age;
        if (_("edit-weight")) document.getElementById("edit-weight").value = customer.weight === "N/A" ? "" : customer.weight;
        if (_("edit-height")) document.getElementById("edit-height").value = customer.height === "N/A" ? "" : customer.height;
        if (_("edit-activity")) document.getElementById("edit-activity").value = customer.activity;
        if (_("edit-formula")) document.getElementById("edit-formula").value = customer.formula;
        if (_("edit-fat")) document.getElementById("edit-fat").value = customer.bodyFat === "N/A" ? "" : customer.bodyFat;
        if (_("edit-modal")) document.getElementById("edit-modal").style.display = "flex";
    } catch (err) {
        console.error("Error showing edit modal:", err);
    }
}

// Save edited customer
function saveCustomer() {
    try {
        oninput.reset();
        const index = parseInt(document.getElementById("edit-index")?.value);
        const oldCustomer = customerData[index];
        const name = document.getElementById("edit-name")?.value || "N/A";
        const gender = document.getElementById("edit-gender")?.value;
        const age = oninput.get("edit-age").natural().gte(18).lte(80).val();
        const weight = oninput.get("edit-weight").gt(0).val();
        const height = oninput.get("edit-height").gt(0).val();
        const activity = document.getElementById("edit-activity")?.value;
        const formula = document.getElementById("edit-formula")?.value;
        let bodyFat = 0;

        if (formula === "Katch-McArdle") {
            bodyFat = oninput.get("edit-fat").gt(0).val();
        }

        if (!oninput.valid()) return;

        const bmr = calculateBMR(gender, weight, height, age, bodyFat, formula);
        const tdee = calculateTDEE(bmr, activity);
        const macros = macroSplit(tdee);

        customerData[index] = {
            date: oldCustomer.date,
            name,
            gender,
            age: age.toString(),
            weight: weight.toString(),
            height: height.toString(),
            activity,
            tdee: numberWithCommas(tdee),
            carbs: macros.carbs,
            protein: macros.protein,
            fat: macros.fat,
            formula,
            bodyFat: bodyFat.toString(),
        };

        localStorage.setItem("customerData", JSON.stringify(customerData));
        updateCustomerTable();
        closeModal("edit-modal");
    } catch (err) {
        console.error("Error saving customer:", err);
        oninput.exception([], err);
    }
}

// BMR and TDEE calculation helpers
function calculateBMR(gender, weight, height, age, bodyFat, formula) {
    let bmr = 0;
    switch (formula) {
        case "Mifflin St Jeor":
            if (gender === "male") {
                bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            }
            break;
        case "Revised Harris-Benedict":
            if (gender === "male") {
                bmr = 13.397 * weight + 4.799 * height - 5.677 * age + 88.362;
            } else {
                bmr = 9.247 * weight + 3.098 * height - 4.33 * age + 447.593;
            }
            break;
        case "Katch-McArdle":
            bmr = 370 + 21.6 * (1 - bodyFat / 100) * weight;
            break;
    }
    return bmr;
}

// Calculate TDEE based on BMR and activity level
function calculateTDEE(bmr, activity) {
    let multiplier = 1;
    switch (activity) {
        case "Basal Metabolic Rate (BMR)":
            multiplier = 1;
            break;
        case "Sedentary: little or no exercise":
            multiplier = 1.2;
            break;
        case "Light: exercise 1-3 times/week":
            multiplier = 1.375;
            break;
        case "Moderate: exercise 4-5 times/week":
            multiplier = 1.465;
            break;
        case "Active: daily exercise or intense exercise 3-4 times/week":
            multiplier = 1.55;
            break;
        case "Very Active: intense exercise 6-7 times/week":
            multiplier = 1.725;
            break;
        case "Extra Active: very intense exercise daily or physical job":
            multiplier = 1.9;
            break;
    }
    return (bmr * multiplier).toFixed(0);
}

// Delete customer
function deleteCustomer(index) {
    try {
        customerData.splice(index, 1);
        localStorage.setItem("customerData", JSON.stringify(customerData));
        updateCustomerTable();
    } catch (err) {
        console.error("Error deleting customer:", err);
    }
}

// Close modal function 
function closeModal(modalId) {
    try {
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = "none";
    } catch (err) {
        console.error("Error closing modal:", err);
    }
}


// JavaScript for filtering table rows
document.addEventListener('DOMContentLoaded', function () {
    const nameFilter = document.getElementById('name-filter');
    const ageFilter = document.getElementById('age-filter');
    const tableBody = document.getElementById('customer-table-body');

    function filterTable() {
        const nameQuery = nameFilter.value.toLowerCase().trim();
        const ageQuery = ageFilter.value.trim();
        const rows = tableBody.getElementsByTagName('tr');

        Array.from(rows).forEach(row => {
            const name = row.cells[1].textContent.toLowerCase();
            const age = row.cells[3].textContent;

            const nameMatch = name.includes(nameQuery);
            const ageMatch = ageQuery === '' || age === ageQuery;

            row.style.display = (nameMatch && ageMatch) ? '' : 'none';
        });
    }

    nameFilter.addEventListener('input', filterTable);
    ageFilter.addEventListener('input', filterTable);
});




// ================ Weight Progress Tracker ================= //
const ProgressModule = (function () {
    let entries = JSON.parse(localStorage.getItem('weightEntries')) || [];
    let chartInstance = null;

    // Full date format for tooltips and entry list
    function formatDateTime(date) {
        const year = date.getFullYear(); // 2025
        const month = date.toLocaleString('en-US', { month: 'short' }); // Oct
        const day = date.getDate(); // 24
        const weekday = date.toLocaleString('en-US', { weekday: 'short' }); // Fri
        const hourMinute = date.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }); // 09:21 AM
        return `${year}, ${month}, ${day}, ${weekday}, ${hourMinute}`;
    }

    function initChart() {
        const ctx = document.getElementById('weight-chart').getContext('2d');
        chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: entries.map(() => ''), // hide X-axis labels
                datasets: [{
                    label: 'Weight (kg)',
                    data: entries.map(entry => entry.weight),
                    borderColor: 'rgba(99, 102, 241, 1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: 'rgba(99, 102, 241, 1)',
                    pointRadius: 5,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleFont: { size: 14 },
                        bodyFont: { size: 12 },
                        padding: 10,
                        callbacks: {
                            title: function (tooltipItems) {
                                const index = tooltipItems[0].dataIndex;
                                return formatDateTime(new Date(entries[index].timestamp));
                            },
                            label: function (context) {
                                return `Weight: ${context.parsed.y} kg`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: { display: true, text: 'Weight (kg)', font: { size: 14 } },
                        grid: { color: 'rgba(0, 0, 0, 0.1)' }
                    },
                    x: {
                        ticks: { display: false },
                        grid: { display: false }
                    }
                }
            }
        });
    }

    function updateProgressBar() {
        if (entries.length < 2) {
            document.getElementById('progress-bar').style.width = '0%';
            document.getElementById('progress-text').textContent = '0% towards goal';
            return;
        }
        const start = entries[0].weight;
        const current = entries[entries.length - 1].weight;
        const goal = 60; // Assume goal of 60kg
        const progress = Math.min(((start - current) / (start - goal)) * 100, 100);
        document.getElementById('progress-bar').style.width = `${progress}%`;
        document.getElementById('progress-text').textContent = `${Math.round(progress)}% towards goal`;
    }

    function updateEntryList() {
        const entryList = document.getElementById('entry-list');
        entryList.innerHTML = '';
        entries.forEach((entry, index) => {
            const li = document.createElement('li');
            li.className = 'entry-item flex justify-between items-center p-3 border-b border-gray-200';
            li.innerHTML = `
                <span>${formatDateTime(new Date(entry.timestamp))} - ${entry.weight} kg</span>
                <button class="delete-btn bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition duration-200" data-index="${index}">Delete</button>
            `;
            entryList.appendChild(li);
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', () => {
                const index = parseInt(button.getAttribute('data-index'));
                entries.splice(index, 1);
                localStorage.setItem('weightEntries', JSON.stringify(entries));
                updateEntryList();
                updateChart();
                updateProgressBar();
            });
        });
    }

    function updateChart() {
        if (!chartInstance) return;
        chartInstance.data.labels = entries.map(() => '');
        chartInstance.data.datasets[0].data = entries.map(entry => entry.weight);
        chartInstance.update();
    }

    function logWeight() {
        const weightInput = document.getElementById('current-weight');
        const weight = parseFloat(weightInput.value);
        if (!weight || weight <= 0) {
            alert('Please enter a valid weight.');
            return;
        }
        const entry = {
            weight,
            timestamp: new Date().toISOString()
        };
        entries.push(entry);
        localStorage.setItem('weightEntries', JSON.stringify(entries));
        updateChart();
        updateProgressBar();
        updateEntryList();
        weightInput.value = '';
    }

    // Event listeners
    document.getElementById('log-weight-btn').addEventListener('click', e => {
        e.preventDefault();
        logWeight();
    });

    document.getElementById('weight-form')?.addEventListener('submit', e => {
        e.preventDefault();
        logWeight();
    });

    return {
        init: () => {
            initChart();
            updateProgressBar();
            updateEntryList();
        }
    };
})();

// Initialize the module
document.addEventListener('DOMContentLoaded', () => {
    ProgressModule.init();
});
