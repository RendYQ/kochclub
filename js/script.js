const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");

if (burger && menu) {
  function closeMenu() {
    menu.classList.remove("menu_open");
    burger.classList.remove("burger_active");
    document.body.classList.remove("no-scroll");
    burger.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    menu.classList.add("menu_open");
    burger.classList.add("burger_active");
    document.body.classList.add("no-scroll");
    burger.setAttribute("aria-expanded", "true");
  }

  burger.addEventListener("click", () => {
    if (menu.classList.contains("menu_open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("menu_open")) {
      closeMenu();
    }
  });
  window.addEventListener('scroll', () => {
    if (menu.classList.contains("menu_open")) {
        closeMenu();
    }
  });
}


const accordion = document.querySelector('.accordion');

if (accordion) {
  accordion.addEventListener('click', (event) => {
    const title = event.target.closest('.accordion__title');
    if (!title) return;  

    const item = title.closest('.accordion__item');
    if (!item) return;

    const isOpen = item.classList.contains('accordion__item_open');

    accordion.querySelectorAll('.accordion__item').forEach(i => {
      i.classList.remove('accordion__item_open');
      const btn = i.querySelector('.accordion__title');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('accordion__item_open');
      title.setAttribute('aria-expanded', 'true');
    }
  });
}


const form = document.getElementById("bookingForm");
const submitBtn = document.getElementById("submitBtn");
const modal = document.getElementById("successModal");

if (form && submitBtn) {
    const inputs = form.querySelectorAll(".booking-form__input");

    function validateField(input) {
        const field = input.closest(".form__field");
        const errorDiv = field.querySelector(".form__error");
        const value = input.value.trim();
        let isValid = true;
        let errorMsg = "";

        if (input.name === "name") {
            if (value.length < 2) {
                isValid = false;
                errorMsg = "Введите ФИО (минимум 2 символа)";
            }
        } 
        else if (input.name === "phone") {
            if (!/^\+7\d{10}$/.test(value)) {
                isValid = false;
                errorMsg = "Формат: +7XXXXXXXXXX (11 цифр)";
            }
        } 
        else if (input.name === "email") {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                isValid = false;
                errorMsg = "Введите корректный email";
            }
        } 
        else if (input.name === "tariff") {
            if (value === "") {
                isValid = false;
                errorMsg = "Пожалуйста, выберите тариф";
            }
        }

        if (isValid) {
            field.classList.remove("form__field_error");
            errorDiv.textContent = "";
        } else {
            field.classList.add("form__field_error");
            errorDiv.textContent = errorMsg;
        }

        return isValid;
    }

    function checkFormValidity() {
        let allValid = true;
        inputs.forEach(input => {
            const value = input.value.trim();
            if (input.name === "name" && value.length < 2) allValid = false;
            if (input.name === "phone" && !/^\+7\d{10}$/.test(value)) allValid = false;
            if (input.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) allValid = false;
            if (input.name === "tariff" && value === "") allValid = false;
        });
        submitBtn.disabled = !allValid;
    }

    inputs.forEach(input => {
        input.addEventListener("blur", () => {
            validateField(input);
            checkFormValidity();
        });

        input.addEventListener("input", () => {
            checkFormValidity();
            const field = input.closest(".form__field");
            if (field.classList.contains("form__field_error")) {
                validateField(input);
            }
        });
        
        if (input.tagName === "SELECT") {
            input.addEventListener("change", () => {
                validateField(input);
                checkFormValidity();
            });
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let isValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            if (modal) {
                modal.classList.add("modal_open");
                document.body.classList.add("no-scroll");
            }
            
            form.reset();
            checkFormValidity();
            document.querySelectorAll(".form__field").forEach(f => f.classList.remove("form__field_error"));
        }
    });

    checkFormValidity();
};