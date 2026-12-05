// Enrolment ...5014 — started 02/12/2026
"use strict";

const P = 6;        // password min length
const M = 25;       // name max characters
const T = 44;       // pass mark (used on board page)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\d{9}$/;

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  initRegistration();
}

function initRegistration() {
  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const passInput = document.getElementById("password");
  const confirmInput = document.getElementById("confirmPassword");
  const citySelect = document.getElementById("city");
  const nameCounter = document.getElementById("nameCounter");
  const cityChoice = document.getElementById("cityChoice");
  const errorList = document.getElementById("errorList");

  // R3: live counter on keyup
  nameInput.addEventListener("keyup", () => {
    const left = M - nameInput.value.length;
    nameCounter.textContent = left + " characters left";
  });

  // R4: city change line
  citySelect.addEventListener("change", () => {
    cityChoice.textContent = citySelect.value
      ? "You chose " + citySelect.value
      : "";
  });

  // R3: blur → red border via CSS class
  const blurTargets = [nameInput, emailInput, phoneInput, passInput, confirmInput];
  blurTargets.forEach((el) => {
    el.addEventListener("blur", () => {
      el.classList.toggle("invalid", !fieldValid(el));
    });
  });

  // R2 / R5: submit
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const errors = validate();
    showErrors(errors, errorList);
    if (errors.length > 0) return;

    const name = nameInput.value.trim();
    if (confirm("Register " + name + "?")) {
      location.href = "board.html?name=" + encodeURIComponent(name);
    }
  });

  function fieldValid(el) {
    switch (el.id) {
      case "fullName":        return el.value.trim().length > 0 && el.value.trim().length <= M;
      case "email":           return EMAIL_RE.test(el.value.trim());
      case "phone":           return PHONE_RE.test(el.value.trim());
      case "password":        return el.value.length >= P;
      case "confirmPassword": return el.value.length >= P && el.value === passInput.value;
      default:                return true;
    }
  }

  function validate() {
    const errors = [];
    const name = nameInput.value.trim();
    if (name.length === 0)      errors.push("Full name is required.");
    else if (name.length > M)   errors.push("Full name must be at most " + M + " characters.");
    if (!EMAIL_RE.test(emailInput.value.trim()))  errors.push("Email is not valid.");
    if (!PHONE_RE.test(phoneInput.value.trim()))  errors.push("Phone must be exactly 9 digits.");
    if (passInput.value.length < P)               errors.push("Password must be at least " + P + " characters.");
    if (confirmInput.value.length === 0 || confirmInput.value !== passInput.value)
                                                  errors.push("Passwords do not match.");
    if (citySelect.value === "")                  errors.push("Please choose a city.");
    return errors;
  }

  function showErrors(errors, list) {
    list.textContent = "";
    errors.forEach((msg) => {
      const li = document.createElement("li");
      li.textContent = msg;          // textContent, never innerHTML
      list.appendChild(li);
    });
  }
}


const tableBody = document.getElementById("tableBody");
if (tableBody) {
  initBoard();
}

function initBoard() {
  const name = new URLSearchParams(location.search).get("name") || "student";
  document.getElementById("welcome").textContent = "Welcome, " + name;
  document.getElementById("loadTime").textContent =
    "Loaded at " + new Date().toLocaleTimeString();

  document.getElementById("backBtn").addEventListener("click", () => {
    history.back();
  });

  const status = document.getElementById("status");
  let students = [];

  (async () => {
    try {
      const res = await fetch("students.json");
      if (!res.ok) throw new Error("HTTP " + res.status);
      students = await res.json();
      render(students);
    } catch (err) {
      status.textContent = "Could not load students: " + err.message;
    }
  })();

  document.getElementById("sortSelect").addEventListener("change", (event) => {
    const mode = event.target.value;
    const copy = [...students];
    if (mode === "name") {
      copy.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      copy.sort((a, b) => b.marks - a.marks);
    }
    render(copy);
  });

  function grade(marks) {
    if (marks < T) return "Fail";
    if (marks >= 75) return "Distinction";
    return "Pass";
  }

  function render(list) {
    tableBody.textContent = "";
    list.forEach((student) => {
      const tr = document.createElement("tr");
      const nameTd = document.createElement("td");
      nameTd.textContent = student.name;
      const marksTd = document.createElement("td");
      marksTd.textContent = student.marks;
      const cityTd = document.createElement("td");
      cityTd.textContent = student.city;
      const gradeTd = document.createElement("td");
      gradeTd.textContent = grade(student.marks);
      tr.append(nameTd, marksTd, cityTd, gradeTd);
      tableBody.appendChild(tr);
    });
  }
}



// Last line of app.js logs the enrolment number
console.log("5014");