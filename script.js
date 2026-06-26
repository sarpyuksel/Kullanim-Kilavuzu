// --- SEKMELER (TABS) MANTIĞI ---
function openTab(evt, tabName) {
    // Tüm sekme içeriklerini gizle
    let tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("active");
    }

    // Tüm butonların 'active' sınıfını kaldır
    let tabBtns = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
    }

    // Tıklanan sekmeyi göster ve butonuna 'active' sınıfı ekle
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// --- AKORDEON (SSS) MANTIĞI ---
let acc = document.getElementsByClassName("accordion-btn");

for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function() {
        // Tıklanan butona 'active' classı ekle (rengi değişsin diye)
        this.classList.toggle("active");

        // Açılacak olan içeriği bul (butonun hemen altındaki element)
        let panel = this.nextElementSibling;
        
        // Eğer açıksa kapat, kapalıysa aç
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        } 
    });
}

// --- TAM EKRAN KATALOG MODALI MANTIĞI ---
function toggleCatalog() {
    const modal = document.getElementById('catalog-modal');
    modal.classList.toggle('show');
    
    // Katalog açıkken arka planın kaydırılmasını (scroll) engelle
    if (modal.classList.contains('show')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// --- BİLDİRİM (TOAST) GÖSTERME MANTIĞI ---
function showNotification() {
    const toast = document.getElementById("toast-notification");
    
    // Eğer butona art arda basılırsa bildirimin kafası karışmasın diye kontrol
    if (!toast.classList.contains("show")) {
        toast.classList.add("show");
        
        // 4 saniye (4000 ms) sonra bildirimi ekrandan kaldır
        setTimeout(function() {
            toast.classList.remove("show");
        }, 4000);
    }
}

// --- DİNAMİK ENERJİ BARI MANTIĞI ---
let currentEnergy = 80; // Başlangıç enerjisi

function updateEnergy(amount) {
    currentEnergy += amount;

    // Enerji sınırlarını (0 ile 100 arası) belirle
    if (currentEnergy > 100) currentEnergy = 100;
    if (currentEnergy < 0) currentEnergy = 0;

    const energyBar = document.getElementById("energy-bar");
    const energyStatus = document.getElementById("energy-status");

    // Barın genişliğini ve içindeki yazıyı güncelle
    energyBar.style.width = currentEnergy + "%";
    energyBar.innerText = "%" + currentEnergy;

    // Enerji seviyesine göre renk ve durum mesajı değiştir
    if (currentEnergy > 60) {
        energyBar.style.background = "linear-gradient(90deg, #2ecc71, #00ff88)"; // Yeşil
        energyStatus.innerText = "Sistem stabil. Öğrenme ve problem çözme kapasitesi maksimum.";
        energyStatus.style.color = "#2ecc71";
    } else if (currentEnergy > 20) {
        energyBar.style.background = "linear-gradient(90deg, #f1c40f, #f39c12)"; // Turuncu
        energyStatus.innerText = "Enerji seviyesi düşüyor. Puzzle veya kahve molası önerilir.";
        energyStatus.style.color = "#f39c12";
    } else {
        energyBar.style.background = "linear-gradient(90deg, #e74c3c, #c0392b)"; // Kırmızı
        energyStatus.innerText = "KRİTİK SEVİYE! Fatal Error riski. Derhal Hard Reset (Tatil) atın!";
        energyStatus.style.color = "#ff4444";
    }
}

// --- 3D HOLOGRAM TILT (FARE TAKİBİ) EFEKTİ ---
// Efekt uygulanacak tüm kartları seçiyoruz
const tiltCards = document.querySelectorAll('.card-glass, .image-card, .social-btn');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        // Kartın ekrandaki pozisyonunu ve boyutunu al
        const rect = card.getBoundingClientRect();
        
        // Farenin kart üzerindeki X ve Y koordinatları
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Farenin merkeze olan uzaklığını yüzde olarak hesapla (-0.5 ile 0.5 arası)
        const xPct = x / rect.width - 0.5;
        const yPct = y / rect.height - 0.5;
        
        // Transform ile X ve Y eksenlerinde döndür (Çarpanları değiştirerek etkiyi artırabilirsin)
        const tiltX = yPct * -20; // Yukarı aşağı eğilme
        const tiltY = xPct * 20;  // Sağa sola eğilme
        
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        // Fare üzerindeyken parlama efekti (Glow)
        card.style.boxShadow = `0 20px 40px rgba(46, 204, 113, 0.2)`;
    });

    // Fare karttan çıkınca orijinal haline (0 dereceye) yumuşakça geri dönsün
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        card.style.boxShadow = `0 8px 32px rgba(0, 0, 0, 0.3)`; // Eski gölge
    });
});