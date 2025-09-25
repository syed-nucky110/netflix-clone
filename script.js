let EmailInput = document.querySelector(".input");
let startBtn = document.querySelector("#start-btn");
let placeholder = document.querySelector("#placeholder");

let crossBtn = document.querySelector(".cross-btn");
let selectedMovieContainer = document.querySelector(".selected-movie-container");
let movieCollection = document.querySelector(".movies-collection");
let movieItem = document.querySelectorAll(".movie-item");

let signInBtn = document.getElementById("sign-in");
signInBtn.addEventListener("click", () => {
      window.open("sign_in_page.html", "_self");
});

let allInputs = document.querySelectorAll(".input");
let allPlaceholder = document.querySelectorAll(".placeholder");
let allSubmitBtns = document.querySelectorAll("submit-btn");

allInputs.forEach((input, index) => {
      input.addEventListener("focus", function () {
            allPlaceholder[index].classList.add("move-up-placeholder");
      });

      input.addEventListener("blur", function () {
            if(input.value == "") {
                  allPlaceholder[index].classList.remove("move-up-placeholder");
            }
      });

      input.addEventListener("keydown", (event) => {
            if(event.code == "Escape") {
                  event.preventDefault();
                  input.blur();
            }
            else if(event.key == " ") {
                  event.preventDefault();
            }
      });
});

startBtn.addEventListener("click", () => {
      if (EmailInput.value == "") {
            window.location.href = "#start-btn";
            EmailInput.focus();
      }
      else if (EmailInput.value.length > 0) {
            EmailInput.blur();      // to unfocus from input field
            setTimeout(() => {
                  EmailInput.value = "";
            }, 10);
      }
});

EmailInput.addEventListener("keypress", (event) => {
      if (event.key == "Enter" && EmailInput.value.trim() != "") {
            EmailInput.value = "";
            EmailInput.blur();      // to unfocus from input field
      }
      else if (event.key == " ") {
            event.preventDefault();
      }
});

function replaceSVG() {
      const logo = document.querySelector("#logo");

      if (window.innerWidth <= 768) {
            logo.innerHTML = `<svg class="n-logo-svg" focusable="false" viewBox="225 0 552 1000" aria-hidden="true" data-uia="n-logo"><defs><radialGradient id=":r0:-a" r="75%" gradientTransform="matrix(.38 0 .5785 1 .02 0)"><stop offset="60%" stop-opacity=".3"></stop><stop offset="90%" stop-opacity=".05"></stop><stop offset="100%" stop-opacity="0"></stop></radialGradient></defs><path d="M225 0v1000c60-8 138-14 198-17V0H225" fill="#b1060e"></path><path d="M579 0v983c71 3 131 9 198 17V0H579" fill="#b1060e"></path><path d="M225 0v200l198 600V557l151 426c76 3 136 9 203 17V800L579 200v240L423 0H225" fill="url(#:r0:-a)"></path><path d="M225 0l349 983c76 3 136 9 203 17L423 0H225" fill="#e50914"></path></svg>`;
      }

      else {
            logo.innerHTML = `<svg class="logo-1" viewBox="0 0 111 30" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img"
                                    class="default-ltr-cache-17nnie8-StyledBrandLogo ev1dnif2">
                                    <g>
                                          <path
                                                d="M105.06233,14.2806261 L110.999156,30 C109.249227,29.7497422 107.500234,29.4366857 105.718437,29.1554972 L102.374168,20.4686475 L98.9371075,28.4375293 C97.2499766,28.1563408 95.5928391,28.061674 93.9057081,27.8432843 L99.9372012,14.0931671 L94.4680851,-5.68434189e-14 L99.5313525,-5.68434189e-14 L102.593495,7.87421502 L105.874965,-5.68434189e-14 L110.999156,-5.68434189e-14 L105.06233,14.2806261 Z M90.4686475,-5.68434189e-14 L85.8749649,-5.68434189e-14 L85.8749649,27.2499766 C87.3746368,27.3437061 88.9371075,27.4055675 90.4686475,27.5930265 L90.4686475,-5.68434189e-14 Z M81.9055207,26.93692 C77.7186241,26.6557316 73.5307901,26.4064111 69.250164,26.3117443 L69.250164,-5.68434189e-14 L73.9366389,-5.68434189e-14 L73.9366389,21.8745899 C76.6248008,21.9373887 79.3120255,22.1557784 81.9055207,22.2804387 L81.9055207,26.93692 Z M64.2496954,10.6561065 L64.2496954,15.3435186 L57.8442216,15.3435186 L57.8442216,25.9996251 L53.2186709,25.9996251 L53.2186709,-5.68434189e-14 L66.3436123,-5.68434189e-14 L66.3436123,4.68741213 L57.8442216,4.68741213 L57.8442216,10.6561065 L64.2496954,10.6561065 Z M45.3435186,4.68741213 L45.3435186,26.2498828 C43.7810479,26.2498828 42.1876465,26.2498828 40.6561065,26.3117443 L40.6561065,4.68741213 L35.8121661,4.68741213 L35.8121661,-5.68434189e-14 L50.2183897,-5.68434189e-14 L50.2183897,4.68741213 L45.3435186,4.68741213 Z M30.749836,15.5928391 C28.687787,15.5928391 26.2498828,15.5928391 24.4999531,15.6875059 L24.4999531,22.6562939 C27.2499766,22.4678976 30,22.2495079 32.7809542,22.1557784 L32.7809542,26.6557316 L19.812541,27.6876933 L19.812541,-5.68434189e-14 L32.7809542,-5.68434189e-14 L32.7809542,4.68741213 L24.4999531,4.68741213 L24.4999531,10.9991564 C26.3126816,10.9991564 29.0936358,10.9054269 30.749836,10.9054269 L30.749836,15.5928391 Z M4.78114163,12.9684132 L4.78114163,29.3429562 C3.09401069,29.5313525 1.59340144,29.7497422 0,30 L0,-5.68434189e-14 L4.4690224,-5.68434189e-14 L10.562377,17.0315868 L10.562377,-5.68434189e-14 L15.2497891,-5.68434189e-14 L15.2497891,28.061674 C13.5935889,28.3437998 11.906458,28.4375293 10.1246602,28.6868498 L4.78114163,12.9684132 Z">
                                          </path>
                                    </g>
                              </svg>`;
      }
}

window.addEventListener("load", replaceSVG);
window.addEventListener("resize", replaceSVG);

movieItem.forEach((movie, index) => {
      movie.addEventListener("click", () => {
            showMoviePopup(index);
      });
});

let leftBtn = document.getElementById("left-btn"),
rightBtn = document.getElementById("right-btn"),
leftBtnDiv = document.getElementById("left-btn-div"),
rightBtnDiv = document.getElementById("right-btn-div");

leftBtn.addEventListener("click", () => {
      movieCollection.scrollBy({left: -getScrollAmount(), behavior: "smooth"});
});

rightBtn.addEventListener("click", () => {
      movieCollection.scrollBy({left: getScrollAmount(), behavior: "smooth"});
});

function getScrollAmount() {
      let screenWidht = window.innerWidth;
      if(screenWidht > 768) {
            return movieCollection.offsetWidth;
      }
      else if(screenWidht <= 768 && screenWidht > 378) {
            return 200;
      }
      else if (screenWidht <= 378) {
            return 100;
      }
}



movieCollection.addEventListener("scroll", () => {
      hideShowScrollBtn();
});

let lefBtnTimeout, rightbtnTimeout;

function hideShowScrollBtn() {
      leftBtnDiv.style.transition = "opacity .5s ease, transform .5s ease";
      rightBtnDiv.style.transition = "opacity .5s ease, transform .5s ease";

      if (movieCollection.scrollLeft <= 10) {
            leftBtnDiv.style.opacity = "0";
            leftBtnDiv.style.transform = "translateX(-50px)";

            clearTimeout(lefBtnTimeout);
            lefBtnTimeout = setTimeout(() => {
                  if(movieCollection.scrollLeft <= 10) {
                        leftBtnDiv.style.display = "none";
                  }
            }, 2000);
      }
      else {
            clearTimeout(lefBtnTimeout);
            
            leftBtnDiv.style.display = "";

            setTimeout(() => {
                  leftBtnDiv.style.opacity = "1";
                  leftBtnDiv.style.transform = "translateX(0px)";
            }, 10);
      }
      
      if (movieCollection.scrollLeft + movieCollection.offsetWidth >= movieCollection.scrollWidth - 10) {
            rightBtnDiv.style.opacity = "0";
            rightBtnDiv.style.transform = "translateX(50px)";
            
            clearTimeout(rightbtnTimeout);
            rightbtnTimeout = setTimeout(() => {
                  if(movieCollection.scrollLeft + movieCollection.offsetWidth >= movieCollection.scrollWidth - 10) {
                        rightBtnDiv.style.display = "none";
                  }
            }, 2000);
      }
      else {
            clearTimeout(rightbtnTimeout);

            rightBtnDiv.style.display = ""; 
            
            setTimeout(() => {
                  rightBtnDiv.style.opacity = "1";
                  rightBtnDiv.style.transform = "translateX(0px)";
            }, 10);
      }
}



crossBtn.addEventListener("click", () => {
      hideMoviePopup();
});

document.addEventListener("keydown", (event) => {
      if (event.code == "Escape") {
            hideMoviePopup();
      }
});

selectedMovieContainer.addEventListener("click", (event) => {
      if (event.target == selectedMovieContainer && event.target != movieCollection) {
            hideMoviePopup();
      }
});

let image = document.querySelector("#bg-image-div"),
      imageName = document.querySelector(".movie-name-img-tag-div img"),
      movieKeyPoints = document.querySelector(".about-movie .key-points");

import { allImagesProperties, generateKeyPoints } from "./imageProperties.js";

function showMoviePopup(index) {

      image.style.background = `url(assets/images/movies_collection/${allImagesProperties[index].url}.webp)`;
      imageName.setAttribute("src", `assets/images/movies_collection/${allImagesProperties[index].src}.webp`);

      selectedMovieContainer.style.display = "flex";
      setTimeout(() => {
            selectedMovieContainer.style.opacity = "1";
      }, 0);

      document.body.style.overflow = "hidden";
      movieKeyPoints.innerHTML = generateKeyPoints(allImagesProperties[index].points);
}

function hideMoviePopup() {

      selectedMovieContainer.style.opacity = "0";

      setTimeout(() => {
            selectedMovieContainer.style.display = "none";
      }, 500);

      document.body.style.overflowX = "hidden";
      document.body.style.overflowY = "auto";
}

// FAQ section
let quesBtn = document.querySelectorAll(".question-box");
let FAQ_answer = document.querySelectorAll(".answer-box");
let plusIcon = document.querySelectorAll(".ph-plus");
let activeIndex = null;

quesBtn.forEach((btn, index) => {

      btn.addEventListener("click", () => {

            if (activeIndex == index) {
                  hideFAQ_answer(index);
                  FAQ_answer[index].classList.remove("show-FAQ-answer");
                  activeIndex = null;
            }
            else {
                  FAQ_answer.forEach(answer => {
                        answer.style.display = "none";
                        answer.style.opacity = "0";
                  });
                  FAQ_answer[index].classList.remove("show-FAQ-answer");

                  plusIcon.forEach(icon => {
                        icon.classList.remove("plus-icon-rotate");
                  });

                  showFAQ_answer(index);
                  activeIndex = index;
            }
      });
});

function showFAQ_answer(index) {
      FAQ_answer[index].style.display = "flex";
      plusIcon[index].classList.add("plus-icon-rotate");
      FAQ_answer[index].style.transition = "max-height .5s ease-in-out, padding .09s ease-in-out";

      setTimeout(() => {
            FAQ_answer[index].classList.add("show-FAQ-answer");
      }, 1);
}

function hideFAQ_answer(index) {
      FAQ_answer[index].classList.remove("show-FAQ-answer");
      plusIcon[index].classList.remove("plus-icon-rotate");
      FAQ_answer[index].style.transition = "max-height .5s ease-in-out, padding .09s ease-in-out";

      setTimeout(() => {
            FAQ_answer[index].style.display = "";
      }, 300);
}

// dropdown controler
let dropdown = document.querySelectorAll(".dropdown");
let selectLanguage = document.querySelectorAll("select");
let span = document.querySelectorAll(".dropdown span");

selectLanguage.forEach(item => {
      item.addEventListener("change", () => {
            let choosedLanguage = item.options[item.selectedIndex].text;
            let selectedValue = item.value;
            
            span.forEach(text => {
                  text.textContent = choosedLanguage;
            });
            selectLanguage.forEach(val => {
                  val.value = selectedValue;
            });
      });
});


let learnMoreBtn = document.getElementById("learn-more-btn");
let extraHiddenPart = document.querySelector(".extra-hidden-part");

learnMoreBtn.addEventListener("click", () => {
      extraHiddenPart.style.visibility = "visible";
      extraHiddenPart.style.opacity = "1";

      learnMoreBtn.style.display = "none";
});