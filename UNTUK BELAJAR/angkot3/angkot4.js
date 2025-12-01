let noAngkot = 1,
    angkotBeroperasi = 6,
    jmlhAngkot = 10;

for (noAngkot = 1; noAngkot <= jmlhAngkot; noAngkot++) {
    if (noAngkot <= angkotBeroperasi && noAngkot !== 5) {
        console.log("Angkot No. " + noAngkot + " beroperasi dengan baik.");
    } else if ( noAngkot === 8 || noAngkot === 10 || noAngkot === 5) {
        console.log('Angkot No. ' + noAngkot + ' sedang lembur')
    } else {
        console.log("Angkot No. " + noAngkot + " sedang tidak beroperasi.");
    }
}

