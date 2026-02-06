const algo = (n, step) => {
  let cosa = n % step;
  return n - cosa + (cosa < step / 2 ? 0 : step);
}
console.log(algo(5,6));