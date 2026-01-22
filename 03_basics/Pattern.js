let n = Number(prompt("Enter a number"));
let pattern = "";

for (let i = 0; i < n * n; i++) {
  let row = Math.floor(i / n);
  let col = i % n;

  if (row === col || row + col === n - 1) {
    pattern += "*";
  } else {
    pattern += " ";
  }

  if (col === n - 1) {
    pattern += "\n";
  }
}

console.log(pattern);
