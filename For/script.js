let buah = ["Mangga", "Apel", "Jeruk", "Pisang"];

for (let i = 0; i < buah.length; i++) {
    if (buah[i].startsWith("A")) break; // Lewati buah yang diawali 'A'
    document.getElementById("buah").innerHTML += `<li>${i + 1}. ${buah[i]}</li>`;
}
for (let i = 0; i < buah.length; i++) {
    if (buah[i].endsWith("k")) continue; // Lewati buah yang diawali 'A'
    document.getElementById("buahh").innerHTML += `<li>${i + 1}. ${buah[i]}</li>`;
}

buah.forEach(function(item, index) {
    document.getElementById("buahhh").innerHTML += `<li>${index + 1}. ${item}</li>`;
})

for (let item of buah) {
    document.getElementById("say").innerHTML += `<li>${item}</li>`;
}