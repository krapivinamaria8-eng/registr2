function validateForm(form) {
    const login = form.login.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (login === "" || password === "" || confirmPassword === "") {
        alert("Все поля должны быть заполнены!");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Пароли не совпадают!");
        return false;
    }

    if (password.length < 8) {
        alert("Пароль должен быть не менее 8 символов!");
        return false;
    }

    return true;
}