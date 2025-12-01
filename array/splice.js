var arr = ['rabbit', 'cat', 'dog', 'sheep', 'cow'];
// rumus splice: splice(indexAwal, jumlahDataYangDihapus, dataBaru1, dataBaru2, ...);
arr.splice(1, 2, 'lion', 'tiger');
console.log(arr.join(' - ')); 