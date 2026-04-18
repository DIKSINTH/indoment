const popup = document.getElementById("popup");
const closeBtn = document.getElementById("closePopup");
const form = document.getElementById("popupForm");

// SHOW POPUP
window.addEventListener("load", () => {
  setTimeout(() => {
    popup.classList.add("active");
  }, 800);
});

// CLOSE BUTTON
closeBtn.addEventListener("click", () => {
  popup.classList.remove("active");
});

// CLICK OUTSIDE
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.remove("active");
  }
});

// POPUP FORM SUBMIT ✅
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("popupUserName").value;
  const phone = document.getElementById("popupUserPhone").value;
  const type = document.getElementById("popupStudentType").value;

  const adminNumber = "919042594468";

  const message =
    `*New Career Guidance Enquiry*%0A%0A` +
    `*Name:* ${name}%0A` +
    `*Phone:* ${phone}%0A` +
    `*Student Type:* ${type}%0A%0A` +
    `I would like to get free career guidance.`;

  const whatsappUrl = `https://wa.me/${adminNumber}?text=${message}`;

  window.open(whatsappUrl, "_blank");

  popup.classList.remove("active");
});
