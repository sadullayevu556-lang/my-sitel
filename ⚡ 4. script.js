function register(e) {
    e.preventDefault();

    let name = document.getElementById("regName").value;
    let pass = document.getElementById("regPass").value;

    localStorage.setItem("user", name);
    localStorage.setItem("pass", pass);

    alert("Тіркелу сәтті!");
    window.location.href = "login.html";
}

function login(e) {
    e.preventDefault();

    let name = document.getElementById("loginName").value;
    let pass = document.getElementById("loginPass").value;

    let savedUser = localStorage.getItem("user");
    let savedPass = localStorage.getItem("pass");

    if (name === savedUser && pass === savedPass) {
        alert("Қош келдің!");
        window.location.href = "index.html";
    } else {
        alert("Қате логин немесе пароль!");
    }
}

function logout() {
    alert("Шығу орындалды");
    window.location.href = "login.html";
}