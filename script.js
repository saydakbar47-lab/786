let name = prompt("Ismingizni kiriting:");
let letter = prompt("Bironta harf kiriting:");

if (name.toLowerCase().includes(letter.toLowerCase())) {
    alert(`Ha, siz kiritgan ismingizda bu harf mavjud: ${letter}`);
}
else {
    alert(`Yo'q, siz kiritgan ismingizda bu harf mavjud emas: ${letter}`);
}