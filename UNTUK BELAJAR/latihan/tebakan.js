// ...existing code...
let tanya = true;

while (tanya) {
    // membangkitkan angka random tiap ronde
    const angkaRandom = Math.floor(Math.random() * 10) + 1;
    let menang = false;

    // beri 3 kesempatan
    for (let attempt = 1; attempt <= 3; attempt++) {
        const input = prompt('Tebak angka antara 1-10\nKesempatan ke: ' + attempt + ' dari 3');
        if (input === null) { // pemain batal input
            tanya = false;
            break;
        }

        const pilih = Number(input);
        if (isNaN(pilih)) {
            alert('Masukkan angka yang valid!');
            continue; // tidak menghitung sebagai tebakan valid? (di sini tetap menghitung sebagai percobaan)
        }

        if (pilih === angkaRandom) {
            alert('Selamat Anda Benar! Angka nya adalah ' + angkaRandom);
            menang = true;
            break;
        } else {
            if (attempt < 3 && input < angkaRandom) {

                alert('Salah. Coba lagi.\nAngka terlalu rendah');
            } else if (attempt < 3 && input > angkaRandom) {
                alert('Salah. Coba lagi.\nAngka terlalu tinggi');
            } else {
                alert('Maaf Anda Salah! Angka yang benar adalah ' + angkaRandom);
            }
        }
    }

    if (!tanya) break; // keluar kalau user batal prompt
    tanya = confirm('Ingin bermain lagi?');
}