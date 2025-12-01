let s = '';

// Pola meningkat
for (let i = 1; i <= 10; i++) {
    for (let j = 0; j < i; j++) {
        s += '*';
    }
    s += '\n';
}

// Pola menurun
for (let i = 9; i > 0; i--) {
    for (let j = 0; j < i; j++) {
        s += '*';
    }
    s += '\n';
}

console.log(s);