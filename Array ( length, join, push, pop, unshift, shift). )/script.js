var arr = ['raka', 'jaka', 'taka', 'maka'];

//console.log(arr[3]) // output : maka

/*for (var i = 0; i < arr.length; i++) {
    console.log(arr[i]);
} */ /* output : raka
                jaka
                taka
                maka */

//console.log(arr.join(' - ')); // output : raka - jaka - taka - maka

/*arr.push('paka'); menambah index akhir
console.log(arr.join(' - ')); output : raka - jaka - taka - maka - paka */

/*arr.pop(); menghilangkan index akhir
console.log(arr.join(' - ')); output : raka - jaka - taka */

/*arr.shift(); menghilangkan index awal
console.log(arr.join(' - ')); output : jaka - taka - maka */

/*arr.unshift('rff'); menambah index awal
console.log(arr.join(' - ')); output : rff - raka - jaka - taka - maka  */