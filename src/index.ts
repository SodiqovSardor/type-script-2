// task 1 - Done !
const phone: string = "+998901234567";
const rating: number = 4.8;
const hasTicket: boolean = false;

// task 2 - Done !
const title: string = "kichkina shaxzoda";
const pages: number = 96;
const isFinished: boolean = true;
const author: string = "Antoine de Saint-Exupery";

console.log(`${title} , ${pages} , ${isFinished} , ${author}`);

// task 3 - Done !
const count: number = 3; // number type orniga katta bilan Number yozib qoyilgan va 3 qoshtirnoqlar ichida edi
const isOpen: boolean = false; // type boolean bolib turib false ni qoshtirnoq ichida yozib qoyilgan edi
const year: number = 2026; // type number bolib turib 2026 ni qoshtirnoq ichida yozib qoyilgan edi

// task 4 - Done ! 
// const priceInput = "4000";
// const countInput = "3";

// const price: number = Number(priceInput);
// const countproduct: number = Number(countInput);
// const total: number = price * countproduct;

// console.log(total);

// task 5 - Done !
const priceInput = "4000";
const countInput = "uch";

const price: number = Number(priceInput);
const countproduct: number = Number(countInput);

if (Number.isNaN(price) || Number.isNaN(countproduct)) {
  console.log("narx yoki countga son kiriting!");
} else {
  console.log(price * countproduct);
}
