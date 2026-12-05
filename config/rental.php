<?php

return [
    // Data pembayaran. Ubah lewat .env (RENTAL_BANK_NAME, dst).
    'bank_name'    => env('RENTAL_BANK_NAME', 'Nama Bank'),
    'bank_account' => env('RENTAL_BANK_ACCOUNT', '0000000000'),
    'bank_holder'  => env('RENTAL_BANK_HOLDER', 'Sakinah Jambi'),

    // Simpan gambar QRIS di public/images/qris.jpg (opsional)
    'qris_image'   => '/images/qris.jpg',

    // Batas waktu bayar (jam). Lewat dari ini, pesanan batal dan stok kembali.
    'hold_hours'   => 24,
];
