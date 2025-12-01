function suhuUdara(suhu) {
    let hasil = suhu > 30 ? "Panas" :
        suhu >= 20 ? "Hangat" :
            suhu >= 10 ? "Dingin" : "Sangat Dingin";
            
            document.getElementById("suhu").innerHTML = `Suhu saat ini adalah ${suhu}°C, yang berarti cuacanya ${hasil}`;
}
suhuUdara(20);