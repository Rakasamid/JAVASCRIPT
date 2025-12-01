let noAngkot = 1,
    angkotBeroperasi = 6,
    jmlhAngkot = 10;

for (noAngkot = 1; noAngkot <= jmlhAngkot; noAngkot++) {
    if (noAngkot <= angkotBeroperasi) {
        console.log("Angkot No. " + noAngkot + " beroperasi dengan baik.");
    } else if (noAngkot === 8) {
        console.log('Angkot No. ' + noAngkot + ' sedang lembur')
    } else if (noAngkot === 10) {
        console.log('Angkot No. ' + noAngkot + ' sedang lembur')
    } else {
        console.log("Angkot No. " + noAngkot + " sedang tidak beroperasi.");
    }
}

