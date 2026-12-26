// task 1 - Done !
let title = "Alifbo"; // string
const pages = 120; // 120 chunki const
let total = 5 * 2; // number
const label = "Narxi: " + 5; // string

// task 2 - Done !
const country = "O'zbekiston"; // "O'zbekiston" yoki let da string boladi
let winner: string; // value yo'q
const isOpen = true; // true db qarimiz let da boolean boladi

// task 3 - Done !
const input: unknown = "salom";

if (typeof input === "string") {
  console.log(input.length);
}

// task 4 - Done !
const inputNumber: unknown = 7;

if (typeof inputNumber === "number") {
  console.log(inputNumber * 2);
}

// task 5 - Done !
const a = ["25", "true", "null"];

for (let i = 0; i < a.length; i++) {
  const elemnt = a[i];
  const value: unknown = JSON.parse(elemnt);

  if (typeof value === "number") {
    console.log("Bu son");
  } else if (typeof value === "boolean") {
    console.log("Bu ha yoki yoq");
  } else {
    console.log("Bilmiman");
  }
}
