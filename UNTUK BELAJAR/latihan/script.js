let s = ''

for (let i = 10; i > 0; i--) {
    for (let j = 0; j < i; j++) {
        s += '*'
        s += ' '
    }
    for (let k = 0; k < 10 - i + k; k++) {
        s += ' ';
    }
    for (let k = 0; k < i; k++) {
        s += '*'
        s += ' '
        
    }
    s += '\n'
}
for (let i = 1; i <= 10; i++) {
    for (let j = 0; j < i; j++) {
        s += '*'
        s += ' '
    }
    s += '\n'
}
console.log(s)