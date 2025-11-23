// =========================================================
// LANGUAGE SWITCHER
// =========================================================

function setLanguage(lang) {
    localStorage.setItem('siteLang', lang);

    const bgElements = document.querySelectorAll('.lang-bg');
    const enElements = document.querySelectorAll('.lang-en');

    bgElements.forEach(el => {
        el.style.display = (lang === 'bg') ? '' : 'none';
    });

    enElements.forEach(el => {
        el.style.display = (lang === 'en') ? '' : 'none';
    });

    const bgBtn = document.getElementById('btn-lang-bg');
    const enBtn = document.getElementById('btn-lang-en');

    if (bgBtn && enBtn) {
        if (lang === 'bg') {
            bgBtn.classList.add('active-lang');
            enBtn.classList.remove('active-lang');
        } else {
            enBtn.classList.add('active-lang');
            bgBtn.classList.remove('active-lang');
        }
    }
}



// =========================================================
// SINGLE DOMContentLoaded FOR EVERYTHING
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    // ------------------------
    // LOAD SAVED LANGUAGE
    // ------------------------
    const savedLang = localStorage.getItem('siteLang') || 'bg';
    setLanguage(savedLang);



    // =========================================================
    // POP-UP FORM SUCCESS SYSTEM
    // =========================================================

    const form = document.querySelector("form");
    const popup = document.getElementById("success-popup");

    if (form && popup) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // Stop instant redirect

            // Disable submit button to avoid double submit
            const submitBtn = form.querySelector("button[type='submit']");
            if (submitBtn) submitBtn.disabled = true;

            // Show popup
            popup.classList.add("show");

            // Continue submitting after animation
            setTimeout(() => {
                form.submit();
            }, 1500);
        });
    }



    // =========================================================
    // LOGIN SYSTEM
    // =========================================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const email = loginForm.email.value;
            const password = loginForm.password.value;

            // ---- ADMIN CREDENTIALS ----
            const adminEmail = "admin@mail.com";
            const adminPass = "12345";

            if (email === adminEmail && password === adminPass) {
                localStorage.setItem("loggedIn", "true");
                window.location.href = "dashboard.html";
            } else {
                alert("Грешен имейл или парола!");
            }
        });
    }



    // =========================================================
    // LOGOUT SYSTEM
    // =========================================================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("loggedIn");
            window.location.href = "login.html";
        });
    }

});
