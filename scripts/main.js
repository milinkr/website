var myImage = document.querySelector("img");
var myButton = document.querySelector("button");
var myHeading = document.querySelector("h1");

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  var storedName = localStorage.getItem("name");
  myHeading.textContent = "OSINT, " + storedName;
}
myButton.onclick = function () {
  setUserName();
};
myImage.onclick = function () {
  var mySrc = myImage.getAttribute("src");
  if (mySrc === "images/balcony.png") {
    myImage.setAttribute("src", "images/rwmdolphins.png");
  } else {
    myImage.setAttribute("src", "images/balcony.png");
  }
};
function setUserName() {
  var myName = prompt("Please enter your name.");
  localStorage.setItem("name", myName);
  myHeading.textContent = "OSINT, " + myName;
}