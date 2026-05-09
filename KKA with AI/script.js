// script.js

// TOMBOL WELCOME
const btn = document.getElementById("btnWelcome");

btn.addEventListener("click", function(){

    alert("Selamat Datang di Portal Kelas Digital 🚀");

});

// JAM DIGITAL
function updateClock(){

    const now = new Date();

    let jam = now.getHours();
    let menit = now.getMinutes();
    let detik = now.getSeconds();

    jam = String(jam).padStart(2, '0');
    menit = String(menit).padStart(2, '0');
    detik = String(detik).padStart(2, '0');

    document.getElementById("clock").innerHTML =
        jam + ":" + menit + ":" + detik;
}

setInterval(updateClock, 1000);

// EFEK NAVBAR SCROLL
window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 20){

        navbar.style.background = "#020617";

    } else {

        navbar.style.background = "rgba(255,255,255,0.05)";
    }

});