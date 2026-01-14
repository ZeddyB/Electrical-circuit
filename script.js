const colors = [
    { name: "Black", hex: "#000", text: "white" },
    { name: "Brown", hex: "#8B4513", text: "white" },
    { name: "Red", hex: "#FF0000", text: "white" },
    { name: "Orange", hex: "#FFA500", text: "black" },
    { name: "Yellow", hex: "#FFFF00", text: "black" },
    { name: "Green", hex: "#008000", text: "white" },
    { name: "Blue", hex: "#0000FF", text: "white" },
    { name: "Violet", hex: "#EE82EE", text: "black" },
    { name: "Gray", hex: "#808080", text: "white" },
    { name: "White", hex: "#FFFFFF", text: "black" }
];

window.onload = function() {
    const b1 = document.getElementById("band1");
    const b2 = document.getElementById("band2");
    const mult = document.getElementById("multiplier");
    colors.forEach((c, i) => {
        let opt = `<option value="${i}" style="background:${c.hex}; color:${c.text}">${c.name}</option>`;
        b1.innerHTML += opt; b2.innerHTML += opt;
        mult.innerHTML += `<option value="${Math.pow(10, i)}">${c.name} (x${Math.pow(10, i)})</option>`;
    });
};


function handleLogin() {
    const email = document.getElementById("email").value;
    const loginForm = document.getElementById("loginForm");
    const toolkit = document.getElementById("toolkit");
    const heroText = document.getElementById("heroText");

    // Check if email is entered 
    if (email !== "") {
        //  Hide the login form
        loginForm.style.display = "none";
        
        // Show the toolkit section
        toolkit.style.display = "block";
        
    
        heroText.innerHTML = `
            <h1>Portal <br><span>Unlocked</span></h1>
            <p>Welcome back, Engineer. Your Machakos University toolkit is ready.</p>
        `;
        
        console.log("Login successful!");
    } else {
        alert("Please enter a valid Engineering Email to access the portal.");
    }
}

function showSection(id) {
    
    const loginForm = document.getElementById("loginForm");
    
    if (loginForm.style.display === "none") {
        
        const sections = document.querySelectorAll('.app-section');
        sections.forEach(section => {
            section.style.display = 'none';
        });

        const targetSection = document.getElementById(id);
        if (targetSection) {
            targetSection.style.display = 'block';
        }

        
        const heroText = document.getElementById("heroText");
        if (id === 'toolkit') {
            heroText.style.display = 'block';
        } else {
            // Keep hero text visible or hide 
            // heroText.style.display = 'none'; 
        }
    } else {
        console.log("Please login first to navigate.");
    }
}

function updateResistorColor() {
    const v1 = parseInt(document.getElementById("band1").value);
    const v2 = parseInt(document.getElementById("band2").value);
    const m = parseInt(document.getElementById("multiplier").value);
    const tol = document.getElementById("tolerance").value;
    let total = ((v1 * 10) + v2) * m;
    let disp = total >= 1000000 ? (total/1000000).toFixed(1) + " MΩ" : total >= 1000 ? (total/1000).toFixed(1) + " kΩ" : total + " Ω";
    document.getElementById("resistorResult").innerText = `Value: ${disp} ±${tol}%`;
}

function calculate() {
    const mode = document.getElementById("calculatorMode").value;
    const v1 = parseFloat(document.getElementById("input1").value);
    const v2 = parseFloat(document.getElementById("input2").value);
    if (isNaN(v1) || isNaN(v2)) return;
    let res = (mode === "V") ? v1 * v2 : v1 / v2;
    document.getElementById("resultText").innerText = "Result: " + res.toFixed(2);
}

function openLightbox(src, desc) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("desc-text").innerText = desc;
    document.getElementById("lightbox").style.display = "flex";
}
/* ... Keep your existing JS and add/replace these functions ... */

function openLightbox(src, desc) {
    const lightbox = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const text = document.getElementById("desc-text");

    img.src = src;
    text.innerText = desc;
    
    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden"; // Stops the main page from scrolling
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    lightbox.style.display = "none";
    document.body.style.overflow = "auto"; // Re-enables scrolling
}
function printTable() {
    window.print();
}
function handleLogout() {
    // Show the login form again
    document.getElementById("loginForm").style.display = "block";
    
    // Hide all toolkit sections
    document.querySelectorAll('.app-section').forEach(s => s.style.display = 'none');
    
    // Reset hero text to original
    document.getElementById("heroText").innerHTML = `
        <h1>EE & Systems <br><span>Development</span></h1>
        <p>Professional grade tools for circuit analysis and hardware engineering.</p>
        <button class="join-btn">EXPLORE TOOLKIT</button>
    `;
    
    // Optional: clear the email field
    document.getElementById("email").value = "";
}