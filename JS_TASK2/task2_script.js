let mehsulAdi = "komputer";
let mehsulQiymeti = 2500;
let endirimFaizi = 20;
let stokdaVarmi = true;

let endirimliQiymet = mehsulQiymeti - (mehsulQiymeti * endirimFaizi /100);

console.log(`Mehsul: ${mehsulAdi}, Endirimli Qiymet: ${endirimliQiymet} AZN`);

let mehsul = ((mehsulQiymeti > 50) && (stokdaVarmi ===true));
console.log("Qiymet 50-den yuxaridir ve stokda var: " , mehsul);