let angkot = prompt("Masukkan nama angkot: cth: Angkot 1, Angkot 2, Angkot 3");

switch (angkot) {
    case "Angkot 1":
        alert("Jurusan Angkot 1: Terminal A - Stasiun X");
        break;
    case "Angkot 2":
        alert("Jurusan Angkot 2: Terminal B - Stasiun Y");
        break;
    case "Angkot 3":
        alert("Jurusan Angkot 3: Terminal C - Stasiun Z");
        break;
    default:
        alert("Maaf, angkot yang Anda masukkan tidak tersedia.");
        break;
}

