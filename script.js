// Mobile Menu

const menuIcon = document.getElementById("menuIcon");

const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close menu after clicking a link

const links = document.querySelectorAll(".nav-links a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// WhatsApp Order Function

const phoneNumber = "201000000000";

function orderFood(foodName, price) {

    const message = `مرحباً، أريد طلب ${foodName} بسعر ${price} جنيه من بيتزا الأصيل.`;

    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}


// Special Offer

function orderOffer() {

    const message =
        "مرحباً، أريد طلب عرض بيتزا كبيرة + مشروب غازي بسعر 199 جنيه.";

    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

}


// Current Year

document.getElementById("year").textContent =
    new Date().getFullYear();