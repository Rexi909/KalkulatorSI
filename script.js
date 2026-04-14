let riwayatHasil = [];

function hitung(operasi) {
    const a = parseFloat(document.getElementById("angka1").value);
    const b = parseFloat(document.getElementById("angka2").value);
    const display = document.getElementById("displayHasil");
    const opSymbol = document.getElementById("opSymbol");
    
    const audio = document.getElementById("clickSound");
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
    }

    if (isNaN(a) || isNaN(b)) {
        shakeElement(document.querySelector('.kalkulator-card'));
        return;
    }

    let total = 0;
    let simbol = "";

    switch(operasi) {
        case 'tambah': total = a + b; simbol = "+"; break;
        case 'kurang': total = a - b; simbol = "-"; break;
        case 'kali': total = a * b; simbol = "×"; break;
        case 'bagi': 
            if (b === 0) {
                alert("Tidak bisa dibagi nol!");
                return;
            }
            total = a / b; simbol = "÷"; 
            break;
    }

    // Update simbol operator di tengah
    opSymbol.innerText = simbol;
    
    const hasilFormat = Number.isInteger(total) ? total : total.toFixed(2);
    display.innerText = hasilFormat;

    riwayatHasil.push(`${a} ${simbol} ${b} = ${hasilFormat}`);
    updateRiwayat();
}

function updateRiwayat() {
    const daftar = document.getElementById("daftarRiwayat");
    if (daftar) {
        daftar.innerHTML = riwayatHasil.map(item => `<li>${item} <i class="fa-solid fa-check" style="color:var(--accent)"></i></li>`).reverse().join('');
    }
}

function resetKalkulator() {
    document.getElementById("angka1").value = "";
    document.getElementById("angka2").value = "";
    document.getElementById("displayHasil").innerText = "0";
    document.getElementById("opSymbol").innerText = "?";
}

function hapusRiwayat() {
    riwayatHasil = [];
    updateRiwayat();
}

function shakeElement(el) {
    el.style.animation = "none";
    el.offsetHeight; 
    el.style.animation = "shake 0.5s, floating 6s ease-in-out infinite";
}

const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0%, 100% {transform: translateX(0);}
        25% {transform: translateX(-10px);}
        75% {transform: translateX(10px);}
    }
`;
document.head.appendChild(style);