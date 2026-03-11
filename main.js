/**
 * todos This Project is to learn new things and write good comment
 */
function factorial(n) {
  if (n <= 1) {
    return 1;
  }
  console.log(n);
  return n * factorial(n - 1);
}
console.log(factorial(5));

function multiply(arr, n) {
  let product = 1;
  for (let i = 0; i < n; i++) {
    product *= arr[i];
  }
  console.log(product);
  return product;
}
console.log(multiply([2, 3, 9, 4], 4));

function recursive(arr, n) {
  if (n <= 0) {
    return 1;
  }
  return arr[n - 1] * recursive(arr, n - 1);
}
console.log(recursive([2, 3, 4], 3));
