import {
      inputField, inputBox, passwordBox, passwordField,
      inputLabel, passwordLabel, eyeIcon, wrongEmail,
      wrongPassword, showHideWrongEmailMsg, showHideWrongPasswordMsg
} from "./sign-in-page.js";

let allEmailIdsAndPhNums = [];
let signUpBtn = document.getElementById("sign-in-btn");

signUpBtn.addEventListener("click", function (event) {

      if(inputField.value.length == 0 || passwordField.value.length == 0) {
            if(inputField.value.length == 0 && passwordField.value.length == 0) {
                  showHideWrongEmailMsg("show", "invalid");
                  showHideWrongPasswordMsg("show", "short length");
            }
            else if(inputField.value.length == 0) {
                  showHideWrongEmailMsg("show", "invalid");
            }
            else if(passwordField.value.length == 0) {
                  showHideWrongPasswordMsg("show", "short length");
            }
      }
      else {
            showHideWrongEmailMsg("hide", "empty");
            showHideWrongPasswordMsg("hide", "empty");
      }
      
      if(inputField.value.length < 5 && passwordField.value.length < 4 && inputField.value.length > 0) {
            showHideWrongEmailMsg("show", "invalid");
            showHideWrongPasswordMsg("show", "short length");
            // signInErrorAlert("invalid");
      }
      else if(inputField.value.length < 5) {
            showHideWrongEmailMsg("show", "short length");
            // signInErrorAlert("invalid");
      }
      else if(passwordField.value.length < 4) {
            showHideWrongPasswordMsg("show", "short length");
            signInErrorAlert("wrong password");
      }
      else {
            window.open("demo.html","_self");
            document.querySelectorAll("input").forEach(itme => {
                  itme.value = "";
            });
      }
});


let errorPopup = document.querySelector(".account-find-error");
function signInErrorAlert(reason) {
      errorPopup.style.display = "flex";

      if(reason == "invalid") {
            errorPopup.innerHTML = `<p>Sorry, we can't find an account with this email address. Please try again orcreate a new account.</p>`;
      }
      else if(reason == "wrong password") {
            errorPopup.innerHTML = 
            `<span>
                  <b>Incorrect password for<br>${inputField.value}</b>
            </span>
            <span>
                  <p>You canuse a sign-in code, reset your password or try again.</p>
            </span>`
      }
}

inputField.addEventListener("keydown", (event) => {
      if(event.key == "Enter") {
            signUpBtn.click();
      }
});

passwordField.addEventListener("keydown", (event) => {
      if(event.key == "Enter") {
            signUpBtn.click();
      }
});

// Sorry, we can't find an account with this email address. Please try again orcreate a new account.