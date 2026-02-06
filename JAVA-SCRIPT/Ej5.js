const redondeo = function(n, step) {
let resto = n % step;
return n - resto + (resto < step / 2 ? 0 : step);
}

console.log(redondeo(23, 10));


const redondeox = function(n, j) {
let resto = n % j;
return n - resto + (resto < j / 2 ? 0 : j);
}

console.log(redondeox(50, 13));
