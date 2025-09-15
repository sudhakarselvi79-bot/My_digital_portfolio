document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (email && message) {
    alert(`Thank you for your message!\n\nEmail: ${email}\nMessage: ${message}`);
    this.reset();
  } else {
    alert("Please fill in both fields.");
  }
});