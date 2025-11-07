// script.ts
/**
 * Test foydalanuvchi ro'yxati.
 * O'quv uchun oddiy namuna: login / password
 */
var users = [
    { login: "admin", password: "1234", displayName: "Administrator" },
    { login: "user1", password: "abcd", displayName: "User One" },
    { login: "test", password: "qwerty", displayName: "Test User" }
];
/* DOM elementlarini olish */
var form = document.getElementById("loginForm");
var loginInput = document.getElementById("loginInput");
var passwordInput = document.getElementById("passwordInput");
var messageBox = document.getElementById("message");
var toggleBtn = document.getElementById("togglePwd");
if (!form || !loginInput || !passwordInput || !messageBox || !toggleBtn) {
    // Agar elementlardan biri yo'q bo'lsa, konsolga xatolik yozamiz.
    console.error("DOM elementi topilmadi. HTML to'g'ri bog'langaniga ishonch hosil qiling.");
    throw new Error("DOM elementlari topilmadi");
}
/* Helper: xabar ko'rsatish */
function showMessage(text, type) {
    if (type === void 0) { type = "info"; }
    messageBox.textContent = text;
    messageBox.className = "message"; // reset
    if (type === "success")
        messageBox.classList.add("msg-success");
    else if (type === "error")
        messageBox.classList.add("msg-error");
    else
        messageBox.classList.add("msg-info");
}
/* Parol ko'rsatish tugmasi */
toggleBtn.addEventListener("click", function () {
    var isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleBtn.setAttribute("aria-pressed", String(isHidden));
    toggleBtn.textContent = isHidden ? "🙈" : "👁️";
});
/* Form yuborilganda ishlovchi */
form.addEventListener("submit", function (ev) {
    var _a;
    ev.preventDefault();
    var loginVal = loginInput.value.trim();
    var pwdVal = passwordInput.value;
    // Oddiy validatsiya
    if (!loginVal || !pwdVal) {
        showMessage("Iltimos, login va parolni kiriting.", "error");
        return;
    }
    // find() bilan foydalanuvchini qidiramiz (login bo'yicha — case-insensitive)
    var found = users.find(function (u) { return u.login.toLowerCase() === loginVal.toLowerCase(); });
    if (!found) {
        // Foydalanuvchi topilmadi
        showMessage("Foydalanuvchi topilmadi.", "error");
        return;
    }
    // Foydalanuvchi topildi — endi parolni tekshiramiz
    if (found.password === pwdVal) {
        // To'g'ri parol
        var name_1 = (_a = found.displayName) !== null && _a !== void 0 ? _a : found.login;
        showMessage("\u2705 Muvaffaqiyatli kirildi. Xush kelibsiz, ".concat(name_1, "!"), "success");
        // Qo'shimcha: formni tozalash (agar kerak bo'lsa)
        // form.reset();
    }
    else {
        // Login bor lekin parol noto'g'ri
        showMessage("❌ Parol xato.", "error");
    }
});
