// Object Literal

var arr = {
    saya : 'raka',
    kamu : 'dika',
    dia  : 'budi',
    raka : {
        umur : 20,
        hobi : 'ngoding',
        tempatLahir : 'bandung'
    }
}

// function declaration
function tampilkanDataOrangOrang(namaOrang, umur, beratBadan) {
    var orang = {};
    orang.namaOrang = namaOrang;
    orang.umur = umur;
    orang.beratBadan = beratBadan;
    return orang;
}
var orang1 = tampilkanDataOrangOrang('raka', 20, 70);
var orang2 = tampilkanDataOrangOrang('dika', 21, 65);
var orang3 = tampilkanDataOrangOrang('budi', 22, 80);

// Constructor
function Orang(namaOrang, umur, beratBadan) {
    this.namaOrang = namaOrang;
    this.umur = umur;
    this.beratBadan = beratBadan;
}
var orang4 = new Orang('raka', 20, 70);
var orang5 = new Orang('dika', 21, 65);
var orang6 = new Orang('budi', 22, 80);