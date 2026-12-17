const contactForm = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");

contactForm.addEventListener("submit",function(event) {
    event.preventDefault();

const fullname = document.getElementById("fullname").value.trim();
const email = document.getElementById("email").value.trim();
const purposeSelect = document.getElementById("purpose");
const purposeText = purposeSelect.options[purposeSelect.selectedIndex].text;
const message = document.getElementById("message").value.trim();

messageBox.className = "";

if(fullname ===""|| email ==="" || message ===""){
    messageBox.textContent = "Please fill in your full name,email, and message.";
    messageBox.className = "msg-error";
    return;
}
if (message.length<10){
    messageBox.textContent = "Your message must be at least 10 characters long";
    messageBox.className = "msg-error";
    return;
}
messageBox.textContent = 'Thank you,${fullname}!Your"${purposeText}"message has been received.';
messageBox.className = "msg-success";
contactForm.reset();
});
resetBtn,addEventListener("click",function (){
    messageBox.textContent = "";
    messageBox.className = "";
});
const phoneInput = document.getElementById("phone");

if (phoneInput) {
  const phoneValue = phoneInput.value.trim();
if (phoneValue !== "") {
    const onlyDigitsAndHyphens = /^[0-9-]+$/.test(phoneValue);
    const digitCount = phoneValue.replace(/-/g, "").length;
    if (!onlyDigitsAndHyphens || digitCount < 9) {
      alert("Please enter a valid phone number (digits and hyphens only, at least 9 digits).");
      return; // Hentikan proses submit jika tidak sah
    }
  }
}
