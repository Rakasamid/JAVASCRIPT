// ...existing code...
let tanya = true;

while (tanya) {
    // membangkitkan angka random tiap ronde
    const angkaRandom = Math.floor(Math.random() * 3) + 1;

    const input = prompt('Pilih antara batu, gunting, kertas.');
    if (input === null) { // pemain batal input
        tanya = false;
        break;
    }
    const player = input.toLowerCase();

    // validasi input pemain
    if (player !== 'batu' && player !== 'gunting' && player !== 'kertas') {
        alert('Input tidak valid! Silakan pilih antara batu, gunting, kertas.');
        continue; // ulangi ronde tanpa mengubah angka random
    }
    let komputer = '';
    if (angkaRandom === 1) {
        komputer = 'batu';
    } else if (angkaRandom === 2) {
        komputer = 'gunting';
    } else {
        komputer = 'kertas';
    }
    // menentukan pemenang
    if (player === komputer) {
        alert(`Seri! Komputer juga memilih ${komputer}.`);
    } else if (
        (player === 'batu' && komputer === 'gunting') ||
        (player === 'gunting' && komputer === 'kertas') ||
        (player === 'kertas' && komputer === 'batu')
    ) {
        alert(`Kamu menang! Komputer memilih ${komputer}.`);
    } else {
        alert(`Kamu kalah! Komputer memilih ${komputer}.`);
    }



if (!tanya) break; // keluar kalau user batal prompt
tanya = confirm('Ingin bermain lagi?');
}
alert('Jika ingin bermain lagi, silakan mulai ulang permainan.\nTerima kasih sudah bermain!');