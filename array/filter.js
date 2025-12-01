var arr = [1, 2, 3, 4, 5];
var filteredArr = arr.filter(function(num) {
    return num > 2; // Keep only even numbers
})
console.log(filteredArr.join(' - ')); // Output: [3 - 4 - 5]