const OWNER_CODE = "jazdance";

// Al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  // Si ya está logueado en este dispositivo
  if (localStorage.getItem("staffLoggedIn") === "true") {
    document.getElementById("codeBox").classList.add("hidden");
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    updateCounter();
    return;
  }

  // Si ya existe usuario en este dispositivo, ir al login
  if (localStorage.getItem("staffUser")) {
    document.getElementById("codeBox").classList.add("hidden");
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
  }
  // Si no existe usuario, mostrar el código (para crear el primero)

  // Selección de cursos (mejor para móvil)
  document.querySelectorAll("#courseSelector .schedule-row").forEach(row => {
    row.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      row.classList.toggle("selected");
    });
  });
});

function checkCode() {
  const code = document.getElementById("ownerCode").value;
  if (code === OWNER_CODE) {
    document.getElementById("codeBox").classList.add("hidden");
    document.getElementById("registerBox").classList.remove("hidden");
  } else {
    alert("Feil kode");
  }
}

function createUser() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user && pass) {
    localStorage.setItem("staffUser", user);
    localStorage.setItem("staffPass", pass);
    alert("Bruker opprettet");
    document.getElementById("registerBox").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
  }
}

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;
  if (user === localStorage.getItem("staffUser") && pass === localStorage.getItem("staffPass")) {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("dashboard").classList.remove("hidden");
    localStorage.setItem("staffLoggedIn", "true");
    updateCounter();
  } else {
    alert("Feil brukernavn eller passord");
  }
}

function registerStudent() {
  const selected = document.querySelectorAll("#courseSelector .schedule-row.selected");
  const contact = document.getElementById("studentContact").value;
  
  if (selected.length === 0 || !contact) {
    alert("Velg minst ett kurs og skriv inn kontakt");
    return;
  }

  let courses = [];
  let totalPrice = 0;

  selected.forEach(row => {
    const courseName = row.getAttribute("data-course");
    courses.push(courseName);
    if (courseName.includes("Klippekort")) {
      totalPrice += coursePrices["Klippekort 7 klipp – gyldig til 22. februar"] || 1890;
    } else {
      totalPrice += coursePrices[courseName] || 0;
    }
  });

   const today = new Date().toLocaleDateString('no-NO');
  const currentStaff = localStorage.getItem("staffUser") || "ukjent";
  let count = parseInt(localStorage.getItem("registrations_" + currentStaff)) || 0;
  count++;
  localStorage.setItem("registrations_" + currentStaff, count);

  // Separar cursos normales y klippekort
  const normalCourses = courses.filter(c => !c.includes("Klippekort"));
  const hasKlipp = courses.some(c => c.includes("Klippekort"));

  let resultHTML = `<strong>Elev registrert!</strong><br><br>Takk for at du valgte DanceMore Academy.<br>Betalingsdato: ${today}<br>Beløp betalt: ${totalPrice} kr<br><br>`;

  // Enlace para cursos normales
  if (normalCourses.length > 0) {
    const codeCourses = Math.random().toString(36).substring(2, 10);
    const linkCourses = window.location.origin + "/ticket.html?code=" + codeCourses;
    const ticketCourses = {
      courses: normalCourses,
      price: totalPrice, // o calcular solo la parte de cursos si quieres
      date: today,
      code: codeCourses
    };
    localStorage.setItem("ticket_" + codeCourses, JSON.stringify(ticketCourses));
    resultHTML += `<strong>Kurs:</strong><br>${normalCourses.map(c => "• " + c).join("<br>")}<br><br>Lenke kurs:<br><a href="${linkCourses}" style="color:var(--rose);" target="_blank">${linkCourses}</a><br><br>`;
  }

  // Enlace para klippekort
  if (hasKlipp) {
    const codeKlipp = Math.random().toString(36).substring(2, 10);
    const linkKlipp = window.location.origin + "/ticket.html?code=" + codeKlipp;
    const ticketKlipp = {
      courses: ["Klippekort 7 klipp – gyldig til 22. februar"],
      price: coursePrices["Klippekort 7 klipp – gyldig til 22. februar"] || 1890,
      date: today,
      code: codeKlipp,
      klippLeft: 7
    };
    localStorage.setItem("ticket_" + codeKlipp, JSON.stringify(ticketKlipp));
    resultHTML += `<strong>Klippekort:</strong><br>Lenke klippekort:<br><a href="${linkKlipp}" style="color:var(--rose);" target="_blank">${linkKlipp}</a><br><br>`;
  }

  resultHTML += `Vis lenkene i resepsjonen.`;

  document.getElementById("result").innerHTML = resultHTML;

  // Botón para registrar otro (igual que antes)
  if (!document.getElementById("newRegistrationBtn")) {
    const btn = document.createElement("button");
    btn.id = "newRegistrationBtn";
    btn.className = "btn-primary";
    btn.style.marginTop = "1rem";
    btn.style.width = "100%";
    btn.textContent = "Registrer ny elev";
    btn.onclick = () => {
      document.querySelectorAll("#courseSelector .schedule-row.selected").forEach(r => r.classList.remove("selected"));
      document.getElementById("studentContact").value = "";
      document.getElementById("result").innerHTML = "";
      btn.remove();
    };
    document.getElementById("result").after(btn);
  }

  updateCounter();
}

function updateCounter() {
  const currentStaff = localStorage.getItem("staffUser") || "ukjent";
  const count = localStorage.getItem("registrations_" + currentStaff) || 0;
  let counterEl = document.getElementById("staffCounter");
  if (!counterEl) {
    counterEl = document.createElement("p");
    counterEl.id = "staffCounter";
    counterEl.style.marginTop = "1rem";
    counterEl.style.color = "var(--muted)";
    document.getElementById("dashboard").prepend(counterEl);
  }
  counterEl.textContent = `Registreringer av ${currentStaff}: ${count}`;
}

function logout() {
  localStorage.removeItem("staffLoggedIn");
  location.reload();
}
