/*
負の数: -6 ～ -1
正の数: 1 ～　10, 11, 18
*/
const numbers = [-5, 4, 11, -2, 5, 6, 18, 1, 8, -3, 2, 3, -6, -4 ,7, 10, 9, -1];
numbers.sort((m, n) => m - n);
console.log(numbers);

/*
配列の合計値を求める
*/
function array_sum(numbers) {
  let total = 0;
  for (const num of numbers) {
    total += num;
  }
  return total;
}

console.log(array_sum(numbers));

/*
負の数値のみの合計
*/
function array_sum2(numbers) {
  let total = 0;
  for (const num of numbers) {
    if (num < 0) {
      total += num;
    }
  }
  return total;
}

console.log(`負数の合計: ${array_sum2(numbers)}`);

function array_sum3(numbers) {
  let total = 0;
  for (const num of numbers) {
    if (num > 0) {
      total += num;
    }
  }
  return total;
}

console.log(`正数の合計: ${array_sum3(numbers)}`);

/*
正の偶数の合計
*/
function array_sum4(numbers) {
  let total = 0;
  for (const num of numbers) {
    if (num > 0 && num % 2 === 0) {
      total += num;
    }
  }
  return total;
}

console.log(array_sum4(numbers));

/*
1～10までに存在する偶数の合計
*/
function array_sum5(numbers) {
  let total = 0;
  for (const num of numbers) {
    if (num >= 1 && num <= 10 && num % 2 === 0) {
      total += num;
    }
  }
  return total;
}

console.log(array_sum5(numbers));

function array_sum_higher(numbers, func) {
  let total = 0;
  for (const num of numbers) {
    if (func(num)) {
      total += num;
    }
  }
  return total;
}

console.log(`負数の合計: ${array_sum_higher(numbers, (num) => num < 0)}`);
console.log(`正数の合計: ${array_sum_higher(numbers, (num) => num > 0)}`);
console.log(`1～10までに存在する偶数の合計: ${array_sum_higher(numbers, (num) => num >= 1 && num <= 10 && num % 2 === 0)}`);