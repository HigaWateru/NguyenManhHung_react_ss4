let arr1: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3]
let sum: number = 0
for (let point of arr1) sum += point
console.log(sum / arr1.length)