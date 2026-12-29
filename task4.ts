const order = "Order#1456; date=2026-01-26 09:07:05; amount=15.3";

// преобразовать строку в формат:
// Заказ № 1456 от 26/01/2026 09:07 на сумму 16 рублей

const stringOrderNumber: string = order.slice(order.indexOf("#") + 1, order.indexOf(";"));
const orderNumber = Number.parseInt(stringOrderNumber);
console.log(orderNumber);

const dateStartPosition: number = order.indexOf("date=") + "date=".length;
const dateFinishPosition: number = order.indexOf(";", dateStartPosition);
const stringDateTime: string = order.slice(dateStartPosition, dateFinishPosition);
const dateTime = new Date(stringDateTime);
const day = dateTime.getDate().toString().padStart(2, "0");
const month = (dateTime.getMonth() + 1).toString().padStart(2, "0");
const year = dateTime.getFullYear();
const hours = dateTime.getHours().toString().padStart(2, "0");
const minutes = dateTime.getMinutes().toString().padStart(2, "0");
const formattedDateTime: string = `${day}/${month}/${year} ${hours}:${minutes}`;
console.log(formattedDateTime);

const amountStartPosition: number = order.indexOf("amount=") + "amount=".length;
const amount: string = order.slice(amountStartPosition, order.length + 1);

const formattedAmount: number = Math.ceil(Number(amount));

const newOrder: string = `Заказ № ${orderNumber} от ${formattedDateTime} на сумму ${formattedAmount} рублей`;
console.log(newOrder);
