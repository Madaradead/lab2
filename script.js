document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault(); // щоб не перезавантажувалася сторінка

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password") ? document.getElementById("password").value : null;
    let confirmPassword = document.getElementById("confirmPassword") ? document.getElementById("confirmPassword").value : null;
    let message = document.getElementById("message") ? document.getElementById("message").value.trim() : null;

    // Перевірка імені
    if (name === "") {
        alert("Поле Ім’я не може бути порожнім!");
        return;
    }

    // Перевірка email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Введіть правильний email!");
        return;
    }

    // Перевірка повідомлення (якщо є)
    if (message !== null && message === "") {
        alert("Поле Повідомлення не може бути порожнім!");
        return;
    }

    // Перевірка пароля (якщо є)
    if (password !== null) {
        if (password.length < 6) {
            alert("Пароль має бути не менше 6 символів!");
            return;
        }
        if (password !== confirmPassword) {
            alert("Паролі не збігаються!");
            return;
        }
    }

    alert("Форма успішно відправлена!");
    this.reset();
});
