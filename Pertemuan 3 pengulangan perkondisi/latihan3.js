var jumlahAngkot = 10;
var angkotAktif = 6;

for(var noAngkot = 1; noAngkot <= jumlahAngkot; noAngkot++){
    if(noAngkot <= 6){
        console.log('Angkot no ' + noAngkot + 'beroperasi.');
    }else if(noAngkot === 9){
        console.log('Angkot no ' + noAngkot + 'lagi service');
    }else {
        console.log('Angkot no ' + noAngkot + 'lagi rusak');
    }
}