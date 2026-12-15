document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const loginInput = document.getElementById('login');
    const languageSelect = document.getElementById('language');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    const showError = (input, errorId, message) => {
        input.classList.add('input-error');
        const errorSpan = document.getElementById(errorId);
        errorSpan.textContent = message;
        errorSpan.style.display = 'block';
    };

    const clearError = (input, errorId) => {
        input.classList.remove('input-error');
        const errorSpan = document.getElementById(errorId);
        errorSpan.textContent = '';
        errorSpan.style.display = 'none';
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // 1. ИМЯ (Без регулярки)
        const nameValue = nameInput.value.trim();
        if (nameValue === '') {
            showError(nameInput, 'error-name', 'Поле обязательно для заполнения.'); isValid = false;
        } else if (nameValue.length < 2 || nameValue.length > 25) {
            showError(nameInput, 'error-name', 'Имя должно быть от 2 до 25 символов.'); isValid = false;
        } else {
            const allowedChars = "abcdefghijklmnopqrstuvwxyzабвгдеёжзийклмнопрстуфхцчшщъыьэюя";
            let hasInvalidChar = false;
            for (let i = 0; i < nameValue.length; i++) {
                if (!allowedChars.includes(nameValue[i].toLowerCase())) {
                    hasInvalidChar = true; break;
                }
            }
            if (hasInvalidChar) {
                showError(nameInput, 'error-name', 'Только русские или латинские буквы.'); isValid = false;
            } else { clearError(nameInput, 'error-name'); }
        }

        // 2. ПОЧТА
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailValue === '') {
            showError(emailInput, 'error-email', 'Поле обязательно для заполнения.'); isValid = false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailInput, 'error-email', 'Введите корректный email.'); isValid = false;
        } else { clearError(emailInput, 'error-email'); }

        // 3. ЛОГИН
        const loginValue = loginInput.value.trim();
        const loginRegex = /^[a-zA-Z][a-zA-Z0-9]{4,15}$/;
        if (loginValue === '') {
            showError(loginInput, 'error-login', 'Поле обязательно для заполнения.'); isValid = false;
        } else if (!loginRegex.test(loginValue)) {
            showError(loginInput, 'error-login', 'Логин: 5-16 символов, латиница/цифры, начинается с буквы.'); isValid = false;
        } else { clearError(loginInput, 'error-login'); }

        // 4. ЯЗЫК
        if (languageSelect.value === "") {
            showError(languageSelect, 'error-language', 'Пожалуйста, выберите язык.'); isValid = false;
        } else { clearError(languageSelect, 'error-language'); }

        // 5. ПАРОЛЬ
        const passwordValue = passwordInput.value;
        const hasDigit = /\d/.test(passwordValue);
        if (passwordValue === '') {
            showError(passwordInput, 'error-password', 'Поле обязательно для заполнения.'); isValid = false;
        } else if (passwordValue.length < 8 || passwordValue.length > 30) {
            showError(passwordInput, 'error-password', 'Пароль от 8 до 30 символов.'); isValid = false;
        } else if (!hasDigit) {
            showError(passwordInput, 'error-password', 'Пароль должен содержать хотя бы одну цифру.'); isValid = false;
        } else { clearError(passwordInput, 'error-password'); }

        // 6. ПОВТОР ПАРОЛЯ
        const confirmValue = confirmPasswordInput.value;
        if (confirmValue === '') {
            showError(confirmPasswordInput, 'error-confirmPassword', 'Пожалуйста, повторите пароль.'); isValid = false;
        } else if (confirmValue !== passwordValue) {
            showError(confirmPasswordInput, 'error-confirmPassword', 'Пароли не совпадают.'); isValid = false;
        } else { clearError(confirmPasswordInput, 'error-confirmPassword'); }

        if (isValid) {
            alert('Успех! Все данные введены верно. Форма очищена.');
            form.reset(); languageSelect.selectedIndex = 0;
            const allInputs = [nameInput, emailInput, loginInput, languageSelect, passwordInput, confirmPasswordInput];
            allInputs.forEach(input => input.classList.remove('input-error'));
        }
    });

    const allFields = [nameInput, emailInput, loginInput, languageSelect, passwordInput, confirmPasswordInput];
    allFields.forEach(field => {
        const eventType = field.tagName === 'SELECT' ? 'change' : 'input';
        field.addEventListener(eventType, () => {
            field.classList.remove('input-error');
            const errorSpan = field.parentElement.querySelector('.error-message');
            if (errorSpan) errorSpan.style.display = 'none';
        });
    });
});