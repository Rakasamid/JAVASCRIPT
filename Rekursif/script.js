function duaVariable(n) {
    if (n === 0) {
        return;
}
    console.log('Nilai n:', n);
    duaVariable(n - 1);
}

duaVariable(5);