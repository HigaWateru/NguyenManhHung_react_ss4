interface Product2 {
    readonly id: string,
    name: string,
    price: number
}
interface OrderItem {
    product: Product2,
    quantity: number
}
interface Order {
    orderId: string,
    customerName: string,
    items: OrderItem[],
    node?: string
}
const order: Order = {
    orderId: "#ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        {
            product: {id: "a01", name: "Áo sơ mi", price: 500000},
            quantity: 2
        },{
            product: {id: "q01", name: "Quần tây", price: 400000},
            quantity: 1
        }
    ],
    node: "Giao sau 18h"
}
const calculate = (order: Order): number => order.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
const printOrder = (order: Order): void => {
    console.log(`Đơn hàng: ${order.orderId}`)
    console.log(`Khách hàng: ${order.customerName}`)
    console.log(`Sản phẩm:`)
    for (let item of order.items) console.log(`- ${item.product.name} x ${item.quantity} → ${item.product.price} VND`)
    console.log(`Tổng cộng: ${calculate(order)} VND`)
    if(order.node) console.log(`Ghi chú: ${order.node}`)
}
printOrder(order)