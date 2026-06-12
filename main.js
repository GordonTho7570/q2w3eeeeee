function printUser({ name, age, city }) {
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
}

function updateProduct(product, changes) {
  return { ...product, ...changes };
}

const person = {
  name: 'Timur',
  age: 25,
  city: 'Bishkek',
};
printUser(person);

const product = {
  id: 1,
  title: 'iPhone',
  price: 500,
  currency: 'USD',
};
const changes = {
  price: 450,
  currency: 'EUR',
};
const updated = updateProduct(product, changes);
console.log(updated);
