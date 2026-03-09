const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const errorMessage = document.getElementById("error-message");
const progressBar = document.getElementById("progress-bar");

const allowedTypes = ["image/jpeg", "image/png", "image/gif"];

// Load image from localStorage when page refreshes
window.onload = function () {
    const savedImage = localStorage.getItem("uploadedImage");
    if (savedImage) {
        preview.src = savedImage;
        preview.style.display = "block";
    }
};

// Drag over event
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.style.background = "#e6f2ff";
});

// Drag leave event
dropArea.addEventListener("dragleave", () => {
    dropArea.style.background = "#f0f7ff";
});

// Drop event
dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.style.background = "#f0f7ff";

    const file = e.dataTransfer.files[0];
    handleFile(file);
});

// File input selection
fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    handleFile(file);
});

// Handle file validation and preview
function handleFile(file) {

    errorMessage.textContent = "";

    if (!allowedTypes.includes(file.type)) {
        errorMessage.textContent = "Only JPG, PNG, and GIF images are allowed!";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
        preview.src = e.target.result;
        preview.style.display = "block";

        // Save image to localStorage
        localStorage.setItem("uploadedImage", e.target.result);
    };

    reader.readAsDataURL(file);

    simulateProgress();
}

// Simulate upload progress
function simulateProgress() {

    progressBar.style.width = "0%";

    let progress = 0;

    const interval = setInterval(() => {
        progress += 10;
        progressBar.style.width = progress + "%";

        if (progress >= 100) {
            clearInterval(interval);
        }
    }, 200);
}