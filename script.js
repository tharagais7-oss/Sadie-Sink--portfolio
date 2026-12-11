// ABOUT TABS
function opentab(tabname, element) {
    const tabcontents = document.getElementsByClassName("tab-contents");
    const tablinks = document.getElementsByClassName("tab-links");

    for (let tab of tabcontents) {
        tab.classList.remove("active-tab");
    }

    for (let link of tablinks) {
        link.classList.remove("active-link");
    }

    document.getElementById(tabname).classList.add("active-tab");
    element.classList.add("active-link");
}

// MOBILE MENU
const sidemenu = document.getElementById("sidemenu");

function openmenu() {
    sidemenu.style.right = "0";
}

function closemenu() {
    sidemenu.style.right = "-200px";
}

// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formStatus.textContent = "Message sent successfully!";
    formStatus.style.color = "#00ff88";

    contactForm.reset();
});

// DOWNLOAD CV
document.getElementById("download-cv").addEventListener("click", function(event) {
    event.preventDefault();

    const cvContent = `
SADIE SINK
Actress

Known for:
- Stranger Things
- Fear Street
- The Whale
- O'Dessa

Unofficial Fan Portfolio
    `;

    const blob = new Blob([cvContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Sadie-Sink-Profile.txt";
    link.click();

    URL.revokeObjectURL(url);
});