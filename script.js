const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

// Add form validation
const forms = document.querySelectorAll("form");
forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll("input");
    let isValid = true;

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = "red";
      } else {
        input.style.borderColor = "";
      }
    });

    if (isValid) {
      // Simulate form submission
      const button = form.querySelector("button");
      const originalText = button.textContent;

      button.textContent = "Processing...";
      button.disabled = true;

      setTimeout(() => {
        alert("Form submitted successfully!");
        form.reset();
        button.textContent = originalText;
        button.disabled = false;
      }, 1500);
    }
  });
});

// Add input focus effects
const allInputs = document.querySelectorAll("input");
allInputs.forEach((input) => {
  input.addEventListener("focus", () => {
    input.parentElement.classList.add("focused");
  });

  input.addEventListener("blur", () => {
    input.parentElement.classList.remove("focused");
  });
});
