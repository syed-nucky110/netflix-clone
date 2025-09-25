export let inputBox = document.querySelector(".input-box");
export let inputField = document.getElementById("get-email");
export let passwordBox = document.querySelector(".password-box");
export let passwordField = document.getElementById("get-password");
export let inputLabel = document.getElementById("input-label");
export let passwordLabel = document.getElementById("password-label");
export let eyeIcon = document.getElementById("eye-icon");

// this is work to mentain focus on input, when tab/window is change 
inputField.addEventListener("focus", function () {
      inputBox.click(); 
});

// this is work to mentain focus on password input, when tab/window is change
passwordField.addEventListener("focus", function () {
      passwordBox.click();
});

// when click on input box then move UP the placeholder(label)
export let wrongEmail = document.querySelector(".wrong-email");

inputBox.addEventListener("click", () => {
      inputField.focus();
      showHideWrongEmailMsg("hide");
      inputLabel.classList.add("move-placeholder");
});

inputField.addEventListener("change", function () {
      inputField.addEventListener("input", function () {
            if(inputField.value.length < 5) {
                  showHideWrongEmailMsg("show", "short length");
            }
            else {
                  showHideWrongEmailMsg("hide", "empty");
            }
      });
});

inputField.addEventListener("keydown", (event) => {
      if(event.key == " ") {
            event.preventDefault();
      }
});

// when click on input field then move DOWN the placeholder(label)
inputField.addEventListener("blur", () => {
      if(inputField.value == "") {
            showHideWrongEmailMsg("show");
            inputLabel.classList.remove("move-placeholder");
      }
});

export function showHideWrongEmailMsg(mode, message = "") {

      if(mode == "show") {
            wrongEmail.style.display = "flex";
            inputBox.classList.add("wrong-info-border");
      }
      else if(mode == "hide") {
            wrongEmail.style.display = "none";
            inputBox.classList.remove("wrong-info-border");
      }

      let errorMsg = document.getElementById("email-error");
      let invalidLine = `Please enter a valid email or phone number.`;
      let shortEmailLengthLine = `Please enter a valid email address.`;
      let wrongPhNumberLine = `Please enter a valid phone number`;

      if(message == "short length") {
            errorMsg.innerText = shortEmailLengthLine;
      }
      else if(message == "wrong ph. num") {
            errorMsg.innerText = wrongPhNumberLine;
      }
      else if(message == "invalid") {
            errorMsg.innerText = invalidLine;
      }
}

export let wrongPassword = document.querySelector(".wrong-password");

passwordBox.addEventListener("click", () => {
      passwordField.focus();
      eyeIcon.style.visibility = "visible";
      passwordLabel.classList.add("move-placeholder");

      showHideWrongPasswordMsg("hide");

});

passwordField.addEventListener("change", () => {
      passwordField.addEventListener("input", (event) => {
            if(passwordField.value.length < 4) {
                  showHideWrongPasswordMsg("show", "short length");
            }
            else if(passwordField.value.length == 60) {
                  event.preventDefault();
                  showHideWrongPasswordMsg("show", "max length");
            }
            else {
                  showHideWrongPasswordMsg("hide", "empty");
            }
      });
});

passwordField.addEventListener("keydown", (event) => {
      if(event.ctrlKey && (event.key == "H" || event.key == "h")) {
            hideShowPassword();
            event.preventDefault();
      }
});

passwordField.addEventListener("blur", () => {
      if(passwordField.value == "") {
            showHideWrongPasswordMsg("show");
            passwordLabel.classList.remove("move-placeholder");
      }
      eyeIcon.style.visibility = "hidden";
});

export function showHideWrongPasswordMsg(mode, message = "") {
      
      if(mode == "show") {
            wrongPassword.style.display = "flex";
            passwordBox.classList.add("wrong-info-border");
      }
      else if(mode == "hide") {
            wrongPassword.style.display = "none";
            passwordBox.classList.remove("wrong-info-border");
      }

      let errorMsg = document.getElementById("password-error");
      let shortPasswordLengthLine = `Your password must contain between 4 and 60 characters.`;
      if(message == "shor length") {
            errorMsg.innerText = shortPasswordLengthLine;
      }

}

let passIsHide = true;
eyeIcon.addEventListener("mousedown", hideShowPassword);

function hideShowPassword() {
      passwordField.type = (passIsHide == true) ? "text" : "password";
      const iconTitle = (passIsHide == true) ? "Hide password" : "Show password";
      
      eyeIcon.classList.toggle("ph-eye");
      eyeIcon.classList.toggle("ph-eye-slash");
      eyeIcon.setAttribute("title", iconTitle);
      
      passIsHide = !passIsHide;
}

let learnMoreBtn = document.getElementById("learn-more-btn");
let hiddenInfo = document.getElementById("hidden-info");

learnMoreBtn.addEventListener("click", function () {
      this.style.display = "none";
      hiddenInfo.style.display = "block";
});
