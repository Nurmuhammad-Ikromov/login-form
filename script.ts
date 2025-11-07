// script.ts

interface User {
  login: string;
  password: string;
  displayName?: string;
}

/**
 * Test foydalanuvchi ro'yxati.
 * O'quv uchun oddiy namuna: login / password
 */
const users: User[] = [
  { login: "admin", password: "1234", displayName: "Administrator" },
  { login: "user1", password: "abcd", displayName: "User One" },
  { login: "test", password: "qwerty", displayName: "Test User" }
];

/* DOM elementlarini olish */
const form = document.getElementById("loginForm") as HTMLFormElement | null;
const loginInput = document.getElementById("loginInput") as HTMLInputElement | null;
const passwordInput = document.getElementById("passwordInput") as HTMLInputElement | null;
const messageBox = document.getElementById("message") as HTMLDivElement | null;
const toggleBtn = document.getElementById("togglePwd") as HTMLButtonElement | null;

if (!form || !loginInput || !passwordInput || !messageBox || !toggleBtn) {
  // Agar elementlardan biri yo'q bo'lsa, konsolga xatolik yozamiz.
  console.error("DOM elementi topilmadi. HTML to'g'ri bog'langaniga ishonch hosil qiling.");
  throw new Error("DOM elementlari topilmadi");
}

/* Helper: xabar ko'rsatish */
function showMessage(text: string, type: "success" | "error" | "info" = "info") {
  messageBox.textContent = text;
  messageBox.className = "message"; // reset
  if (type === "success") messageBox.classList.add("msg-success");
  else if (type === "error") messageBox.classList.add("msg-error");
  else messageBox.classList.add("msg-info");
}

/* Parol ko'rsatish tugmasi */
toggleBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.setAttribute("aria-pressed", String(isHidden));
  toggleBtn.textContent = isHidden ? "🙈" : "👁️";
});

/* Form yuborilganda ishlovchi */
form.addEventListener("submit", (ev) => {
  ev.preventDefault();

  const loginVal = loginInput.value.trim();
  const pwdVal = passwordInput.value;

  // Oddiy validatsiya
  if (!loginVal || !pwdVal) {
    showMessage("Iltimos, login va parolni kiriting.", "error");
    return;
  }

  // find() bilan foydalanuvchini qidiramiz (login bo'yicha — case-insensitive)
  const found = users.find(u => u.login.toLowerCase() === loginVal.toLowerCase());

  if (!found) {
    // Foydalanuvchi topilmadi
    showMessage("Foydalanuvchi topilmadi.", "error");
    return;
  }

  // Foydalanuvchi topildi — endi parolni tekshiramiz
  if (found.password === pwdVal) {
    // To'g'ri parol
    const name = found.displayName ?? found.login;
    showMessage(`✅ Muvaffaqiyatli kirildi. Xush kelibsiz, ${name}!`, "success");

    // Qo'shimcha: formni tozalash (agar kerak bo'lsa)
    // form.reset();
  } else {
    // Login bor lekin parol noto'g'ri
    showMessage("❌ Parol xato.", "error");
  }
});
