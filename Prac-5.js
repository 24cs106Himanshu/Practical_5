const studentsJSON = '[{"name":"Alice","age":20,"country":"USA","state":"California"},{"name":"Bob","age":22,"country":"India","state":"Gujarat"},{"name":"Charlie","age":21,"country":"USA","state":"Texas"},{"name":"Disha","age":23,"country":"India","state":"Maharashtra"},{"name":"Emily","age":19,"country":"USA","state":"California"},{"name":"Rahul","age":24,"country":"India","state":"Gujarat"},{"name":"Sophia","age":20,"country":"USA","state":"Texas"},{"name":"Amit","age":22,"country":"India","state":"Maharashtra"}]';
const eventsJSON = '[{"title":"Orientation","date":"2025-10-10"},{"title":"Hackathon","date":"2025-11-01"},{"title":"Seminar","date":"2025-12-05"}]';

const students = JSON.parse(studentsJSON);
const events = JSON.parse(eventsJSON);

const states = {
    USA: ["California", "Texas"],
    India: ["Gujarat", "Maharashtra"]
};

function populateCountries() {
    const countrySel = document.getElementById('country');
    countrySel.innerHTML = Object.keys(states).map(c => `<option value="${c}">${c}</option>`).join('');
    countrySel.onchange = updateStates;
    updateStates();
}

function updateStates() {
    const country = document.getElementById('country').value;
    const stateSel = document.getElementById('state');
    stateSel.innerHTML = states[country].map(s => `<option value="${s}">${s}</option>`).join('');
    renderStudents(1, 2);
}

function renderStudents(page = 1, perPage = 2) {
    const country = document.getElementById('country').value;
    const state = document.getElementById('state').value;
    let filtered = students.filter(s => s.country === country && s.state === state);
    const start = (page - 1) * perPage;
    const paged = filtered.slice(start, start + perPage);
    document.getElementById('student-list').innerHTML = paged.map(s =>
        `<li>${s.name}, Age: ${s.age}, ${s.country}, ${s.state}</li>`
    ).join('');
    const totalPages = Math.ceil(filtered.length / perPage);
    document.getElementById('student-pagination').innerHTML =
        `<button ${page === 1 ? 'disabled' : ''} onclick="renderStudents(${page-1},${perPage})">Prev</button>
         <span>Page ${page} of ${totalPages}</span>
         <button ${page === totalPages ? 'disabled' : ''} onclick="renderStudents(${page+1},${perPage})">Next</button>`;
}

function renderEvents() {
    document.getElementById('event-list').innerHTML = events.map(e =>
        `<li>${e.title} - ${e.date}</li>`
    ).join('');
}

function drawCaptcha() {
    const ctx = document.getElementById('captcha').getContext('2d');
    const text = Math.random().toString(36).substring(2, 7);
    ctx.clearRect(0,0,120,40);
    ctx.font = "24px Arial";
    ctx.fillStyle = "#222";
    ctx.fillText(text, 18, 30);
    document.getElementById('captcha').dataset.code = text;
}

document.getElementById('captchaCheck').onclick = function() {
    const code = document.getElementById('captcha').dataset.code;
    const input = document.getElementById('captchaInput').value;
    document.getElementById('captchaResult').textContent = (input === code) ? "Correct!" : "Try again.";
    if(input !== code) drawCaptcha();
};

document.getElementById('captcha').onclick = drawCaptcha;

window.onload = function() {
    populateCountries();
    renderStudents();
    renderEvents();
    drawCaptcha();
};
