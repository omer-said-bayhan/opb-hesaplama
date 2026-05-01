function alanlariOlustur() {
    const container = document.getElementById("notlarContainer");
    container.innerHTML = "";
    const dersSayisi = Number(document.getElementById("ders_sayisi").value);

    if (!dersSayisi || dersSayisi < 1) {
        alert("Geçerli bir ders sayısı girin.");
        return;
    }

    for (let i = 1; i <= dersSayisi; i++) {
        const grup = document.createElement("div");
        grup.className = "ders-grup";

        const adInput = document.createElement("input");
        adInput.type = "text";
        adInput.id = `ders_ad${i}`;
        adInput.placeholder = `Ders ${i} Adı`;

        const saatInput = document.createElement("input");
        saatInput.type = "number";
        saatInput.id = `ders_saat${i}`;
        saatInput.placeholder = `Ders ${i} Kredi Saati`;

        const notInput = document.createElement("input");
        notInput.type = "number";
        notInput.id = `ders_not${i}`;
        notInput.placeholder = `Ders ${i} Notu`;

        grup.appendChild(adInput);
        grup.appendChild(saatInput);
        grup.appendChild(notInput);
        container.appendChild(grup);
    }
}

function ortalamaHesapla() {
    const dersSayisi = Number(document.getElementById("ders_sayisi").value);
    let toplamAğırlık = 0;
    let toplamKredi = 0;

    for (let i = 1; i <= dersSayisi; i++) {
        const ad = document.getElementById(`ders_ad${i}`).value;
        const saat = Number(document.getElementById(`ders_saat${i}`).value);
        const notDegeri = Number(document.getElementById(`ders_not${i}`).value);

        if (!ad || isNaN(saat) || isNaN(notDegeri)) {
            alert(`${i}. dersin tüm bilgileri eksiksiz girilmeli!`);
            return;
        }

        toplamAğırlık += notDegeri * saat;
        toplamKredi += saat;
    }

    const ortalama = toplamAğırlık / toplamKredi;
    const yuvarlanmisOrtalama = ortalama.toFixed(2); // İki haneli

    document.getElementById("sonuc").innerText = `Ağırlıklı Not Ortalamanız: ${yuvarlanmisOrtalama}`;
}

