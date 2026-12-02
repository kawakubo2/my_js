function array_sum(nums) {
  if (!Array.isArray(nums)) throw new Error('引数は配列を渡してください。');
  let total = 0;
  for (const num of nums) {
    if (Array.isArray(num)) {
      total += array_sum(num);
    } else {
      if (typeof num !== 'number') throw new Error(`配列には数値だけ格納してください: ${num}`);
      total += num;
    }
  }
  return total;
}

function main() {
  const numbers = [[1, 2], [3, [4, 5], [[6, 7], 8, 9], 10]];
  try {
    console.log(array_sum(numbers));
  } catch (e) {
    console.log(e.message);
  }
}

main();