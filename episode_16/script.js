function hitungAritmatika() {
    let angka1 = Number(document.getElementById("angka1").value);
    let angka2 = Number(document.getElementById("angka2").value);
    let operator = document.getElementById("operator").value;
    let hasil;

    if (operator === "+") {
        hasil = angka1 + angka2;
    } else if (operator === "-") {
        hasil = angka1 - angka2;
    } else if (operator === "*") {
        hasil = angka1 * angka2;
    } else if (operator === "/") {
        hasil = angka2 !== 0 ? angka1 / angka2 : "Error";
    } else {
        hasil = "Pilih operator";
    }

    document.getElementById("hasilAritmatika").innerText = hasil;
}

function hitungLogika() {
    let logika1 = Boolean(Number(document.getElementById("logika1").value));
    let logika2 = Boolean(Number(document.getElementById("logika2").value));
    let operator = document.getElementById("operatorLogika").value;
    let hasil;

    if (operator === "&&") {
        hasil = logika1 && logika2;
    } else if (operator === "||") {
        hasil = logika1 || logika2;
    }

    document.getElementById("hasilLogika").innerText = hasil ? 1 : 0;
}
