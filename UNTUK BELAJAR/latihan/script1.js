let s = '';

for (let i = 10; i > 0; i--) {
    // Tambahkan spasi di awal setiap baris
    for (let k = 0; k < 10 - i; k++) {
        s += ' ';
    }
    // Tambahkan bintang setelah spasi
    for (let j = 0; j < i; j++) {
        s += '*';
    }
    s += '\n'; // Tambahkan baris baru setelah setiap baris selesai
}

console.log(s);