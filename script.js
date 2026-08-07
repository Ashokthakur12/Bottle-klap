// ===============================
// VERSUNI Safety Supervisor
// script.js - PART 1
// ===============================

const beforeInput = document.getElementById("before");
const afterInput = document.getElementById("after");
const workInput = document.getElementById("work");
const reports = document.getElementById("reports");
const saveBtn = document.getElementById("saveBtn");

function getCurrentDate() {
    const d = new Date();
    return d.toLocaleDateString("en-GB");
}

function getCurrentTime() {
    const d = new Date();
    return d.toLocaleTimeString("en-US");
}

function createImage(file) {
    return new Promise((resolve) => {
        if (!file) {
            resolve("");
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {
            resolve(e.target.result);
        };

        reader.readAsDataURL(file);
    });
}

saveBtn.addEventListener("click", async () => {

    if (workInput.value.trim() == "") {
        alert("Please enter work details.");
        return;
    }

    const beforeImage = await createImage(beforeInput.files[0]);
    const afterImage = await createImage(afterInput.files[0]);

    const report = {
        date: getCurrentDate(),
        time: getCurrentTime(),
        work: workInput.value,
        before: beforeImage,
        after: afterImage
    };

    saveReport(report);
  // ===============================
// VERSUNI Safety Supervisor
// script.js - PART 2
// ===============================

function saveReport(report) {

    let reportsData = JSON.parse(localStorage.getItem("versuni_reports")) || [];

    reportsData.unshift(report);

    localStorage.setItem(
        "versuni_reports",
        JSON.stringify(reportsData)
    );

    loadReports();

    beforeInput.value = "";
    afterInput.value = "";
    workInput.value = "";
}

function loadReports() {

    reports.innerHTML = "";

    let reportsData = JSON.parse(localStorage.getItem("versuni_reports")) || [];

    reportsData.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "report-card";

        card.innerHTML = `
            <h3>📅 ${item.date} ⏰ ${item.time}</h3>

            <div class="image-box">

                <div>
                    <h4>Before</h4>
                    ${
                        item.before
                        ? `<img src="${item.before}" class="report-image">`
                        : "<p>No Image</p>"
                    }
                </div>

                <div>
                    <h4>After</h4>
                    ${
                        item.after
                        ? `<img src="${item.after}" class="report-image">`
                        : "<p>No Image</p>"
                    }
                </div>

            </div>

            <p class="work-text">${item.work}</p>

            <button onclick="deleteReport(${index})">
                Delete
            </button>
        `;

        reports.appendChild(card);

    });

}

});
// ===============================
// VERSUNI Safety Supervisor
// script.js - PART 3
// ===============================

function deleteReport(index) {

    let reportsData =
        JSON.parse(localStorage.getItem("versuni_reports")) || [];

    if (confirm("Delete this report?")) {

        reportsData.splice(index, 1);

        localStorage.setItem(
            "versuni_reports",
            JSON.stringify(reportsData)
        );

        loadReports();
    }
}

// Page Load
window.addEventListener("load", () => {

    loadReports();

    const today = new Date();

    console.log(
        "VERSUNI Safety Dashboard Loaded",
        today.toLocaleDateString(),
        today.toLocaleTimeString()
    );

});

// Auto Refresh Time
setInterval(() => {

    const now = new Date();

    const clock = document.getElementById("liveTime");

    if (clock) {

        clock.innerHTML =
            "📅 " +
            now.toLocaleDateString("en-GB") +
            " ⏰ " +
            now.toLocaleTimeString();

    }

}, 1000);

// Image Preview (Optional)

beforeInput.addEventListener("change", () => {

    console.log("Before Image Selected");

});

afterInput.addEventListener("change", () => {

    console.log("After Image Selected");

});

console.log("VERSUNI Script Loaded Successfully");
