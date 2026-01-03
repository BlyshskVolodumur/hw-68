const delayedPromise = (value, delay) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(value);
    }, delay);
  });
};

const promisesAll = [
  delayedPromise('Promise 1', 1000),
  delayedPromise('Promise 2', 2000),
  delayedPromise('Promise 3', 1500),
  delayedPromise('Promise 4', 3000),
  delayedPromise('Promise 5', 500),
];

Promise.all(promisesAll)
  .then(results => {
    console.log('Результати Promise.all:');
    console.log(results);
  })
  .catch(error => {
    console.error('Помилка:', error);
  });



const randomDelay = value => {
  const delay = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000;

  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ value, delay });
    }, delay);
  });
};

const promisesRace = [
  randomDelay('Race 1'),
  randomDelay('Race 2'),
  randomDelay('Race 3'),
  randomDelay('Race 4'),
  randomDelay('Race 5'),
];

Promise.race(promisesRace)
  .then(result => {
    console.log('Найшвидший проміс (Promise.race):');
    console.log(`Значення: ${result.value}, Затримка: ${result.delay}ms`);
  })
  .catch(error => {
    console.error('Помилка:', error);
  });
