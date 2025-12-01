var arr = [1, 3, 2, 5, 4];
arr.sort(function(a, b) {
    return a - b;
});

console.log(arr.join(' - ')); // Output: [1, 2, 3, 4, 5]

/* ascending numerik
[3,1,10,2].sort((a,b) => a - b); // [1,2,3,10]

// descending numerik
[3,1,10,2].sort((a,b) => b - a); // [10,3,2,1]

// tanpa comparator (string sort)
[3,1,10,2].sort(); // ["1","10","2","3"] */