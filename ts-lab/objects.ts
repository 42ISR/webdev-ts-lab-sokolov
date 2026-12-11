type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

interface IMenuItem {
  readonly id: string
  title: string
  price: number
  tags?: string[]
  label(): string
}

const menu: IMenuItem[] = [
  {
    id: "m1",
    title: "Капучино",
    price: 250,
    label() {
      return `${this.title} — ${this.price} ₽`
    },
  },
  {
    id: "m2",
    title: "Круассан",
    price: 180,
    label() {
      return `${this.title} — ${this.price} ₽`
    },
  },
  {
    id: "m3",
    title: "Чизкейк",
    price: 320,
    label() {
      return `${this.title} — ${this.price} ₽`
    },
  },
]

menu.forEach(item => {
  console.log(item.label())
})


interface IOrderItem {
  menuItemId: string
  title: string
  price: number
  quantity: number
  comment?: string
}

function itemTotal(item: IOrderItem): number {
  return item.price * item.quantity
}

const orderItem: IOrderItem = {
  menuItemId: "m1",
  title: "Капучино",
  price: 250,
  quantity: 2,
}

console.log(itemTotal(orderItem))

interface ICustomer {
  name: string
  phone: string
}

interface IOrder {
  id: string
  customer: ICustomer
  items: IOrderItem[]
  status: OrderStatus
  createdAt: string
}

function orderTotal(order: IOrder): number {
  return order.items.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)
}

const order: IOrder = {
  id: "o1",
  customer: {
    name: "Алексей",
    phone: "+79991234567",
  },
  items: [
    {
      menuItemId: "m1",
      title: "Капучино",
      price: 250,
      quantity: 2,
    },
    {
      menuItemId: "m2",
      title: "Круассан",
      price: 180,
      quantity: 1,
    },
  ],
  status: "new",
  createdAt: "2026-12-03",
}

console.log(orderTotal(order))