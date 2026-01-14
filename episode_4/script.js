
console.log(TTL);// jadi ini adalah komen, jadi bebas aja

// variabel dengan let
let nama = "bila shv";

// tampilkan data
console.log(nama);

// kita ubah nilai variabel nama
nama = "luvleya";
console.log(nama);

// 2. variabel dengan var
var namaDepan = "bila";
console.log(namaDepan);
namaDepan = "luvleya";
console.log(namaDepan);

// kelakukan dari var
let namaBelakang = "shv";
{
    let namaBelakang = "serotop";
    console.log(namaBelakang);
}
console.log(namaBelakang);

//kelakukan dari var
var namaTengah ="Keren";
{
    var namaTengah = "cantik"
    console.log(namaTengah);
}
console.log(namaTengah);

// kasus khusus tanpa keyboard akan jadi var
gorengan = "bala-bala";
{
    gorengan = "Combro"
}
console.log(gorengan);

// 3. const

const TTL = "10 Maret 2022";
// TTL = "11 Maret 2025"; gak boleh dilakukan karena sudah janji konstan