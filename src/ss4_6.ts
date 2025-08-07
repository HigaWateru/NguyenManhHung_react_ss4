interface Category {
    id: string,
    name: string
}
interface Product {
    id: string,
    name: string,
    price: number,
    category: Category,
    discount?: number
}
const products: Product[] = [
    {
        id: "a01",
        name: "Áo sơ mi",
        price: 300000,
        category: {
            id: "c01",
            name: "Thời trang nam"
        },
        discount: 5
    },{
        id: "q01",
        name: "Quần jean",
        price: 600000,
        category: {
            id: "c01",
            name: "Thời trang nam"
        },
        discount: 50
    },
]
const printProductInfo = (product: Product): void => {
    let discount = product.discount ? product.price * (product.discount / 100) : 0
    console.log(`Tên: ${product.name}`)
    console.log(`Giá gốc: ${product.price}`)
    if(product.discount) console.log(`Giá sau giảm: ${product.price - discount}`)
    console.log(`Danh mục: ${product.category.name}`)
    console.log("-------------------------")
}
for(const product of products) printProductInfo(product)