document
  .getElementById("whatsappForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // 1. Get Form Data
    const name = document.getElementById("userName").value;
    const phone = document.getElementById("userPhone").value;
    const type = document.getElementById("studentType").value;

    // 2. Your WhatsApp Number (Include country code, no '+')
    const adminNumber = "919042594468"; // REPLACE WITH YOUR ACTUAL NUMBER

    // 3. Format the Message
    const message =
      `*New Career Guidance Enquiry*%0A%0A` +
      `*Name:* ${name}%0A` +
      `*Phone:* ${phone}%0A` +
      `*Student Type:* ${type}%0A%0A` +
      `I would like to get free career guidance.`;

    // 4. Create WhatsApp Link
    const whatsappUrl = `https://wa.me/${adminNumber}?text=${message}`;

    // 5. Open in New Tab
    window.open(whatsappUrl, "_blank");
  });
