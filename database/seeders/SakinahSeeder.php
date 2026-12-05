<?php

namespace Database\Seeders;

use App\Models\Assessment;
use App\Models\LibraryItem;
use App\Models\StudySession;
use App\Models\User;
use Illuminate\Database\Seeder;

class SakinahSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@sakinahjambi.test'],
            ['name' => 'Admin GrowSpace', 'password' => 'password', 'role' => 'admin']
        );

        User::updateOrCreate(
            ['email' => 'peserta@sakinahjambi.test'],
            ['name' => 'Peserta Contoh', 'password' => 'password', 'role' => 'peserta']
        );

        $assessment = Assessment::firstOrCreate(
            ['title' => 'Refleksi Ketenangan Diri'],
            ['description' => 'Dua belas pernyataan singkat untuk melihat kebiasaan menjaga ketenangan hati. Ini alat refleksi, bukan alat diagnosis. (Data contoh)']
        );

        if ($assessment->wasRecentlyCreated) {
            $questions = [
                'Saya menyempatkan waktu untuk berdoa dan berzikir dengan tenang.',
                'Saya bisa menerima hal yang di luar kendali saya dengan lapang.',
                'Saya bersyukur atas hal-hal kecil dalam keseharian.',
                'Saya mampu menenangkan diri ketika sedang marah atau kecewa.',
                'Saya menjaga hubungan baik dengan keluarga dan sahabat.',
                'Saya menyisihkan waktu belajar ilmu agama secara rutin.',
                'Saya tidur dan beristirahat cukup untuk menjaga kesehatan.',
                'Saya berani bercerita kepada orang yang saya percaya saat sedang berat.',
            ];

            foreach ($questions as $i => $q) {
                $assessment->questions()->create(['question' => $q, 'sort' => $i + 1]);
            }
        }

        $library = [
            ['Menata Hati di Tengah Kesibukan', 'Akhlak', 'Catatan ringkas tentang membangun jeda harian: kapan berhenti sejenak, apa yang dilakukan, dan bagaimana menjaganya tetap konsisten.'],
            ['Panduan Menyusun Rutinitas Ibadah Harian', 'Ibadah', 'Cara menyusun rutinitas ibadah yang realistis, dimulai dari kebiasaan kecil lalu ditambah bertahap.'],
            ['Komunikasi Hangat dalam Keluarga', 'Keluarga', 'Ringkasan praktik komunikasi yang lembut: mendengarkan dulu, memilih waktu bicara, dan menyampaikan kebutuhan tanpa menyalahkan.'],
        ];

        foreach ($library as [$title, $category, $summary]) {
            LibraryItem::firstOrCreate(
                ['title' => $title],
                [
                    'author' => 'Tim GrowSpace (contoh)',
                    'category' => $category,
                    'summary' => $summary,
                    'content' => $summary."\n\nIni konten contoh. Ganti dengan isi sebenarnya lewat panel admin.",
                ]
            );
        }

        $sessions = [
            ['Kajian Pekanan: Menjaga Hati', 'Ustadzah (nama contoh)', 3, false, 'Masjid (lokasi contoh)'],
            ['Kajian Online: Muslimah dan Waktu', 'Ustadzah (nama contoh)', 10, true, 'Zoom (tautan menyusul)'],
            ['Kajian Keluarga Sakinah', 'Ustadzah (nama contoh)', 17, false, 'Aula (lokasi contoh)'],
        ];

        foreach ($sessions as [$title, $speaker, $days, $online, $location]) {
            StudySession::firstOrCreate(
                ['title' => $title],
                [
                    'speaker' => $speaker,
                    'description' => 'Jadwal contoh. Ubah lewat panel admin.',
                    'location' => $location,
                    'starts_at' => now()->addDays($days)->setTime(9, 0),
                    'is_online' => $online,
                ]
            );
        }
    }
}
