const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
  themeBtn.onclick = function () {
    document.body.classList.toggle("dark");
  };
}

const form = document.getElementById("contactForm");

if (form) {
  form.onsubmit = function (event) {
    event.preventDefault();
    alert("تم إرسال رسالتك بنجاح!");
    form.reset();
  };
}