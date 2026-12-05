<?php

namespace Database\Seeders;

use App\Models\RentalBook;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            ['Buku Contoh: Menata Hati', 'Penulis Contoh', 'Akhlak', 'Contoh buku tentang menata hati. Ganti lewat panel admin.', 3, 5000],
            ['Buku Contoh: Rutinitas Ibadah', 'Penulis Contoh', 'Ibadah', 'Contoh buku tentang menyusun rutinitas ibadah.', 2, 5000],
            ['Buku Contoh: Keluarga Sakinah', 'Penulis Contoh', 'Keluarga', 'Contoh buku tentang keharmonisan keluarga.', 2, 7500],
        ];
        foreach ($rows as [$title, $author, $cat, $desc, $stock, $price]) {
            RentalBook::firstOrCreate(['title' => $title], [
                'author' => $author, 'category' => $cat, 'description' => $desc,
                'stock' => $stock, 'price_per_week' => $price, 'is_active' => true,
            ]);
        }
    }
}
