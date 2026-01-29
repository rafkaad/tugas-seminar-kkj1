//jawaban no 1// 
let nilai = 85;

if (nilai >= 85) {
    console.log("LULUS");
} else if (nilai >= 75) {
    console.log("TIDAK LULUS")
} else if (nilai >= 65) {
    console.log("TIDAK LULUS")
}

//jawaban no 2//

let daftarNamaSiswa = ["Rafka", "Rafa", "Azzam"]
for (let i = 0 ; i < daftarNamaSiswa.length; i++){
    console.log("siswa ke-" + (i + 1) + " : " + daftarNamaSiswa[i]);
    
}

//jawaban no 3//

let statusPesanan = 3
switch (statusPesanan){
    case 1:
        console.log("Pesanan sedang diproses");


        break;

    case 2:
        console.log("Pesanan sedang disiapkan dapur");

        break;

    
    case 3:
        console.log("Pesanan sedang diantar");


        break;


        default:
        console.log("Pesanan selesai");

        break;
        
        
        
}