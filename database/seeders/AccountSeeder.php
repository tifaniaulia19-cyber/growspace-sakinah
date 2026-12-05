<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AccountSeeder extends Seeder
{
    /**
     * Akun contoh untuk pengembangan lokal. Jangan dipakai di produksi.
     */
    public function run(): void
    {
        $accounts = [
            ['name' => 'Admin GrowSpace', 'email' => 'admin@sakinahjambi.test', 'role' => 'admin'],
            ['name' => 'Peserta Contoh', 'email' => 'peserta@sakinahjambi.test', 'role' => 'peserta'],
        ];

        foreach ($accounts as $a) {
            $user = User::where('email', $a['email'])->first() ?? new User();
            $user->name = $a['name'];
            $user->email = $a['email'];
            $user->password = Hash::make('password');
            $user->role = $a['role'];
            $user->save();
        }
    }
}
