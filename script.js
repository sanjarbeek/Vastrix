
/* =========================================
   VASTRIX DIGITAL SOLUTIONS
   JAVASCRIPT
========================================= */


// =========================================
// 1. MOBIL MENYU
// =========================================

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuButton.setAttribute("aria-expanded", String(isOpen));

        const icon = menuButton.querySelector("i");

        if (icon) {

            if (isOpen) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        }

    });


    // MENYU BOSILGANDA YOPILISHI

    const navigationItems = document.querySelectorAll(".nav-links a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");

            const icon = menuButton.querySelector("i");

            if (icon) {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        });

    });

}


// =========================================
// 2. FOOTER YILI
// =========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =========================================
// 3. XIZMAT TANLANGANDA FORMADA
//    AVTOMATIK TANLASH
// =========================================

const serviceLinks = document.querySelectorAll("[data-service]");
const serviceSelect = document.getElementById("serviceType");

serviceLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        const selectedService = link.dataset.service;

        if (serviceSelect) {

            serviceSelect.value = selectedService;

        }

    });

});


// =========================================
// 4. BUYURTMA FORMASI
// =========================================

const orderForm = document.getElementById("orderForm");
const formMessage = document.getElementById("formMessage");

if (orderForm) {

    orderForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const customerName =
            document.getElementById("customerName").value.trim();

        const customerPhone =
            document.getElementById("customerPhone").value.trim();

        const selectedService =
            document.getElementById("serviceType").value;

        const customerMessage =
            document.getElementById("customerMessage").value.trim();


        // MA'LUMOTLARNI TEKSHIRISH

        if (customerName.length < 2) {

            showFormMessage(
                "Iltimos, ismingizni to‘g‘ri kiriting.",
                false
            );

            return;
        }


        if (!selectedService) {

            showFormMessage(
                "Iltimos, kerakli xizmatni tanlang.",
                false
            );

            return;
        }


        const phoneDigits = customerPhone.replace(/\D/g, "");

        if (phoneDigits.length < 9 || phoneDigits.length > 15) {

            showFormMessage(
                "Telefon raqamingizni to‘g‘ri kiriting.",
                false
            );

            return;
        }


        // TELEGRAM UCHUN BUYURTMA MATNI

        const orderText = `
YANGI BUYURTMA

VASTRIX DIGITAL SOLUTIONS
Building the Digital Future.

Mijoz: ${customerName}
Telefon: ${customerPhone}
Xizmat: ${selectedService}

Qo‘shimcha ma’lumot:
${customerMessage || "Kiritilmagan"}

Buyurtma VASTRIX saytidan yuborildi.
        `.trim();


        // TELEGRAM MANZILI
        // Eslatma: bu yerda avvalgi Telegram username saqlangan.

        const telegramUsername = "turakhanov_s";

        const telegramUrl =
            "https://t.me/" +
            telegramUsername +
            "?text=" +
            encodeURIComponent(orderText);


        // TELEGRAMNI OCHISH

        const telegramWindow = window.open(
            telegramUrl,
            "_blank",
            "noopener,noreferrer"
        );


        if (telegramWindow) {

            showFormMessage(
                "Telegram ochildi. Buyurtmani yuborish uchun Telegram ichida Yuborish tugmasini bosing.",
                true
            );

        } else {

            showFormMessage(
                "Telegram oynasi ochilmadi. Telegram havolasini ochishga ruxsat bering.",
                false
            );

            window.location.href = telegramUrl;

        }

    });

}


// =========================================
// 5. FORMA XABARINI KO‘RSATISH
// =========================================

function showFormMessage(message, success) {

    if (!formMessage) {
        return;
    }

    formMessage.textContent = message;

    formMessage.classList.remove("success");

    if (success) {
        formMessage.classList.add("success");
    }

}


// =========================================
// 6. KONSOL
// =========================================

console.log("VASTRIX DIGITAL SOLUTIONS ishga tushdi!");

console.log(
    "Portfolio: ZIYO MOBILE, AUTO-SALON PRO, KIYIM-DOKONI, EDUCATION PRO, LOGISTICS CONSULTING"
);

console.log("Mobil menyu: faol");
console.log("Buyurtma formasi: faol");
