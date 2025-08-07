const isPrime = (n: number): boolean => {
    if (n < 2) return false
    for (let i = 2; i <= Math.sqrt(n); i++) if (n % i == 0) return false
    return true
}
const processInput = (str: number | string | boolean): void => {
    if (typeof str == "string") {
        if(!isNaN(Number(str))) console.log(Number(str) * Number(str))
        else {
            const letters = str.match(/[a-zA-Z]/g)
            console.log(`${letters?.length} kí tự chữ cái`)
        }
    }
    else if (typeof str == "number") {
        if (isPrime(str)) console.log("Là số nguyên tố")
        else console.log("Không phải là số nguyên tố")
    } else {
        if (str) console.log("Giá trị là true - tiến hành xử lý")
        else console.log("Giá trị là false - dừng xử lý")
    }
}
processInput("30")
processInput("abc123!")
processInput(15)
processInput(23)
processInput(true)
processInput(false)