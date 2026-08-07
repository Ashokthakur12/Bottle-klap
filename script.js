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
