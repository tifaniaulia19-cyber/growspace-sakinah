<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('book_rentals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('rental_book_id')->constrained('rental_books')->restrictOnDelete();
            $table->unsignedTinyInteger('weeks');
            $table->unsignedInteger('total_price');
            $table->string('status', 30)->default('pending_payment')->index();
            $table->string('payment_method', 20)->nullable();
            $table->string('payment_proof')->nullable();
            $table->string('admin_note')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->date('start_date')->nullable();
            $table->date('due_date')->nullable();
            $table->timestamp('returned_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('book_rentals');
    }
};
