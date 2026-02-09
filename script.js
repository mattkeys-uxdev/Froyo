const order = prompt("Place your order here! Use commas between items!");

const ordersArr = orderString.split(",");

const ordersCount = {};

for (let i = 0; i < ordersArr.length; i++) {
  const currentFlavor = ordersArr[i];
  if (currentFlavor in orderCount) {
    ordersCount[currentFlavor] += 1;
  } else {
    orderCount[orderArr[i]] = 1;
  }
  console.table(ordersCount);
}
