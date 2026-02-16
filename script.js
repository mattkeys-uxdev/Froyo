const order = prompt("Place your order here! Use commas between items!");

const flavorsArray = userInputString.split(",");

function getFlavorCounts(arr) {
  const counts = {};

  for (let i = 0; i < arr.length; i++) {
    const flavor = arr[i].trim();

    if (counts[flavor]) {
      counts[flavor] += 1;
    } else {
      counts[flavor] = 1;
    }
  }

  return counts;
}

const finalOrder = getFlavorCounts(flavorsArray);

console.table(finalOrder);
