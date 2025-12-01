function Dua(n) {
    if (n === 0) {
    return 1;
}
    return n * Dua(n - 1);
}
console.log(Dua(6)); // Output: 120

/*
Penjelasan Rumus 
F(n): Bilangan suku ke-n (bilangan yang ingin kita cari).
F(n-1): Bilangan suku sebelumnya (satu langkah ke belakang).
F(n-2): Bilangan dua suku sebelumnya (dua langkah ke belakang). 
Penerapan Rumus pada Soal Deret awal kita adalah: 
1, 1, 2, 3, 5, ... 
Kita ingin mencari suku ke-6, ke-7, ke-8, dan ke-9. 
1. Mencari Bilangan ke-6 (F(6)) Suku terakhir yang diketahui adalah \(F(5)=5\).
Suku sebelumnya adalah 
\(F(4)=3\). 
\(F(6)=F(6-1)+F(6-2)\)
\(F(6)=F(5)+F(4)\)
\(F(6)=5+3\)
\(F(6)=8\)
Deret sekarang: 1, 1, 2, 3, 5, 8, ...
*/