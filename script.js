const password = document.getElementById('password');
const username = document.getElementById('username');
const btn = document.getElementById('sbmtbtn')
const verify = document.getElementById('verify');


btn.addEventListener('click', () => {
    const p = document.createElement('li');
    p.textContent = "Username: " + username.value;
    verify.appendChild(p);

    const p2 = document.createElement('li');
    p2.textContent = "Password: " + password.value;
    verify.appendChild(p2);
});