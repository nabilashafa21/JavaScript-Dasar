// operasi string

// 1. char at
let dataString = "abcde";
let dataChar = dataString.charAt(0);
console.log('character pada index 0 = ${dataChart}');
dataChar = dataString.charAt(1);
console.log('character pada index 1 = ${dataChart}');
dataChar = dataString.charAt(2);
console.log('character pada index 2 = ${dataChart}'); 
dataChar = dataString.charAt(3); 
console.log('character pada index 3 = ${dataChart}');
dataChar = dataString.charAt(4);
console.log('character pada index 4 = ${dataChart}');
dataChar = dataString.charAt(5);
console.log('character pada index 5 = ${dataChart}'); // tidak ada character

// 2. menyambung string
let namaDepan = "Bila";
let namaBelakang = "Shv";

let namaLengkap = namaDepan.concat('',namaBelakang,'si imup');
console.log(namaLengkap);

// 3. mengambil index
console.log(namaLengkap.indexOf('K'));
console.log(namaLengkap.indexOf('C'));
console.log(namaLengkap.indexOf('u'));
console.log(namaLengkap.indexOf('U'));

// 4. substring
let namaLengkap_5_12 = namaLengkap.substring(5,12);
console.log(namaLengkap.substring(5,12));
console.log(namaLengkap.substring(12,5));

// 5. slice
console.log(namaLengkap.slice(5,12));
console.log(namaLengkap.slice(12,5)); // menjadi kosong

// 6. replace
let namaLBaru = namaLengkap.replace('Bila shv','Luvleya');
console.log(namaLengkap);

// 7. toLower
console.log(namaLengkap.toLowerCase());
    
// 8. uppercase
console.log(namaLengkap.toUpperCase());

// 9. extract data number
let dataString2 ='10';
console.log(typeof dataString2);
let dataInteger = parseInt(dataString2);
console.log(dataInteger);
console.log(typeof dataInteger);

let dataString3 = '10.125';
console.log(typeof dataString3);
let dataFloat = parseFloat(dataString3);
console.log(dataFloat);
console.log(typeof dataFloat);