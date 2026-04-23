// 1. Pencereleri (Modalları) masaya alıyoruz
const modalEf = document.getElementById("modalEf");
const modalEg = document.getElementById("modalEg");
const modalIes = document.getElementById("modalIes");
const modalVtec = document.getElementById("modalVtec");
const modalFd6 = document.getElementById("modalFd6");
const modalFb7 = document.getElementById("modalFb7");
const modalFc5 = document.getElementById("modalFc5");
const modalFe1 = document.getElementById("modalFe1");

const modalCb = document.getElementById("modalCb");
const modalCd = document.getElementById("modalCd");
const modalCg = document.getElementById("modalCg");
const modalCl7 = document.getElementById("modalCl7");
const modalCu1 = document.getElementById("modalCu1");
const modalCr = document.getElementById("modalCr");
const modalCv = document.getElementById("modalCv");
const modalCy = document.getElementById("modalCy");

const modalSx8 = document.getElementById("modalSx8");
const modalGd8 = document.getElementById("modalGd8");
const modalGm2 = document.getElementById("modalGm2");
const modalGm4 = document.getElementById("modalGm4");
const modalGn1 = document.getElementById("modalGn1");

const modalGd = document.getElementById("modalGd");
const modalGe = document.getElementById("modalGe");
const modalGk = document.getElementById("modalGk");
const modalGr = document.getElementById("modalGr");

const modalAp1 = document.getElementById("modalAp1");
const modalAp2 = document.getElementById("modalAp2");

// 2. Butonları masaya alıyoruz
const btnEf = document.getElementById("btnEf");
const btnEg = document.getElementById("btnEg");
const btnIes = document.getElementById("btnIes");
const btnVtec = document.getElementById("btnVtec");
const btnFd6 = document.getElementById("btnFd6");
const btnFb7 = document.getElementById("btnFb7");
const btnFc5 = document.getElementById("btnFc5");
const btnFe1 = document.getElementById("btnFe1");

const btnCb = document.getElementById("btnCb");
const btnCd = document.getElementById("btnCd");
const btnCg = document.getElementById("btnCg");
const btnCl7 = document.getElementById("btnCl7");
const btnCu1 = document.getElementById("btnCu1");
const btnCr = document.getElementById("btnCr");
const btnCv = document.getElementById("btnCv");
const btnCy = document.getElementById("btnCy");

const btnSx8 = document.getElementById("btnSx8");
const btnGd8 = document.getElementById("btnGd8");
const btnGm2 = document.getElementById("btnGm2");
const btnGm4 = document.getElementById("btnGm4");
const btnGn1 = document.getElementById("btnGn1");

const btnGd = document.getElementById("btnGd");
const btnGe = document.getElementById("btnGe");
const btnGk = document.getElementById("btnGk");
const btnGr = document.getElementById("btnGr");

const btnAp1 = document.getElementById("btnAp1");
const btnAp2 = document.getElementById("btnAp2");

// 3. Çarpı (Kapatma) tuşlarının hepsini alıyoruz
const closeBtns = document.getElementsByClassName("close-btn");

// 4. AÇMA İŞLEMLERİ (Hangi butona basılırsa onun penceresi açılsın)
btnEf.onclick = function() { modalEf.style.display = "block"; }
btnEg.onclick = function() { modalEg.style.display = "block"; }
btnIes.onclick = function() { modalIes.style.display = "block"; }
btnVtec.onclick = function() { modalVtec.style.display = "block"; }
btnFd6.onclick = function() { modalFd6.style.display = "block"; }
btnFb7.onclick = function() { modalFb7.style.display = "block"; }
btnFc5.onclick = function() { modalFc5.style.display = "block"; }
btnFe1.onclick = function() { modalFe1.style.display = "block"; }

btnCb.onclick = function() { modalCb.style.display = "block"; }
btnCd.onclick = function() { modalCd.style.display = "block"; }
btnCg.onclick = function() { modalCg.style.display = "block"; }
btnCl7.onclick = function() { modalCl7.style.display = "block"; }
btnCu1.onclick = function() { modalCu1.style.display = "block"; }
btnCr.onclick = function() { modalCr.style.display = "block"; }
btnCv.onclick = function() { modalCv.style.display = "block"; }
btnCy.onclick = function() { modalCy.style.display = "block"; }

btnSx8.onclick = function() { modalSx8.style.display = "block"; }
btnGd8.onclick = function() { modalGd8.style.display = "block"; }
btnGm2.onclick = function() { modalGm2.style.display = "block"; }
btnGm4.onclick = function() { modalGm4.style.display = "block"; }
btnGn1.onclick = function() { modalGn1.style.display = "block"; }

btnGd.onclick = function() { modalGd.style.display = "block"; }
btnGe.onclick = function() { modalGe.style.display = "block"; }
btnGk.onclick = function() { modalGk.style.display = "block"; }
btnGr.onclick = function() { modalGr.style.display = "block"; }

btnAp1.onclick = function() { modalAp1.style.display = "block"; }
btnAp2.onclick = function() { modalAp2.style.display = "block"; }

// 5. KAPATMA İŞLEMLERİ (Çarpılara basınca hepsini kapat garanti olsun)
for (let i = 0; i < closeBtns.length; i++) {
    closeBtns[i].onclick = function() {
        modalEf.style.display = "none"; 
        modalEg.style.display = "none"; 
        modalIes.style.display = "none";
        modalVtec.style.display = "none";
        modalFd6.style.display = "none";
        modalFb7.style.display = "none";
        modalFc5.style.display = "none";
        modalFe1.style.display = "none";
        modalHakkimda.style.display = "none";
        modalIletisim.style.display = "none";

        modalCb.style.display = "none"; 
        modalCd.style.display = "none"; 
        modalCg.style.display = "none";
        modalCl7.style.display = "none";
        modalCu1.style.display = "none";
        modalCr.style.display = "none";
        modalCv.style.display = "none";
        modalCy.style.display = "none";

        modalSx8.style.display = "none";
        modalGd8.style.display = "none";
        modalGm2.style.display = "none";
        modalGm4.style.display = "none"; 
        modalGn1.style.display = "none";

        modalGd.style.display = "none";
        modalGe.style.display = "none";
        modalGk.style.display = "none";
        modalGr.style.display = "none";

        modalAp1.style.display = "none";
        modalAp2.style.display = "none";
    }
}


//--nitro ayarları--
const nitroBtn = document.getElementById("nitroBtn");

window.onscroll = function(){ 
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300)
    {
        nitroBtn.style.display = "block";
    } else {
        nitroBtn.style.display = "none";
    }
};

nitroBtn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

const welcomeText =
document.getElementById("welcomeText");
const currentHour = new Date().getHours();

let greeting;

if(currentHour >= 0 && currentHour < 6) {
    greeting = "Gece Mesaisi: HCD Media Garajı"; // Gece 12'den sabah 6'ya kadar
} else if (currentHour >= 6 && currentHour < 12) {
    greeting = "Günaydın: Kontağı Çevirme Vakti"; // Sabah 6'dan öğlen 12'ye kadar
} else if (currentHour >= 12 && currentHour < 18) {
    greeting = "Tünaydın: Garaj Tam Gaz Açık"; // Öğlen 12'den akşam 6'ya kadar
} else {
    greeting = "İyi Akşamlar: HCD Media Zirvesi"; // Akşam 6'dan gece 12'ye kadar
}

welcomeText.innerText = greeting;

const btnProjeler = 
document.getElementById("btnProjeler");
const garajBolumu =
document.getElementById("garajBolumu");
btnProjeler.onclick = function() {
    garajBolumu.scrollIntoView({ behavior: "smooth" });
}

// --- MENÜDEN HAKKIMDA MODALINI AÇMA ---
const hakkimdaLinkleri = document.querySelectorAll(".hakkimda-tetik"); // Hem üst hem alt menüyü bulur
const modalHakkimda = document.getElementById("modalHakkimda");

hakkimdaLinkleri.forEach(link => {
    link.onclick = function(event) {
        event.preventDefault(); // Tıklayınca sayfanın en üste zıplamasını engeller, kaymak gibi durur
        modalHakkimda.style.display = "block"; 
    }
});

const iletisimLinkleri = document.querySelectorAll(".iletisim-tetik"); // Hem üst hem alt menüyü bulur
const modalIletisim = document.getElementById("modalIletisim");

iletisimLinkleri.forEach(link => {
    link.onclick = function(event) {
        event.preventDefault(); // Tıklayınca sayfanın en üste zıplamasını engeller, kaymak gibi durur
        modalIletisim.style.display = "block"; 
    }
});

// --- HAMBURGER YAN MENÜYÜ AÇ/KAPAT ---
const hamburgerBtn = document.getElementById("hamburgerBtn");
const yanMenu = document.getElementById("yanMenu");
const kapatBtn = document.getElementById("kapatBtn");

// Üç çizgiye basınca menüyü 250 piksel genişlet
hamburgerBtn.onclick = function() {
    yanMenu.style.width = "250px";
}

// Çarpıya basınca menüyü sıfırla (gizle)
kapatBtn.onclick = function() {
    yanMenu.style.width = "0";
}

// --- PROJELER KISMINA BASINCA ALT MODELLERİ AÇMA ---
const dropdownler = document.getElementsByClassName("dropdown-btn");

for (let i = 0; i < dropdownler.length; i++) {
    dropdownler[i].addEventListener("click", function() {
        // Altındaki gizli kutuyu bul
        let icerik = this.nextElementSibling;
        
        // Açıksa kapat, kapalıysa aç
        if (icerik.style.display === "block") {
            icerik.style.display = "none";
        } else {
            icerik.style.display = "block";
        }
    });
}

// --- BOŞLUĞA (MENÜ DIŞINA) TIKLAYINCA MENÜYÜ KAPATMA SENSÖRÜ ---
document.addEventListener('click', function(event) {
    const yanMenu = document.getElementById("yanMenu");
    const hamburgerBtn = document.getElementById("hamburgerBtn");

    // Eğer tıklanan yer menünün içi değilse VE üç çizgi butonu da değilse menüyü kapat!
    if (!yanMenu.contains(event.target) && event.target !== hamburgerBtn) {
        yanMenu.style.width = "0";
    }
});