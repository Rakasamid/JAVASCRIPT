let s = '';
const n = 10;

// Pola meningkat
for (let i = 1; i <= 10; i++) {
    for (let k = 0; k < n - i; k++) {
        s += ' ';
    }
    for (let j = 0; j < 2 * i - 1; j++) {
        s += '*';
    }
    s += '\n';
}

for (let i = n - 1; i >= 1; i--) {
    for (let k = 0; k < n - i; k++) {
        s += '0';
    }
    for (let j = 0; j < 2 * i - 1; j++) {
        s += '*';
    }
    s += '\n';
}
console.log(s)