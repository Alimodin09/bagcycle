// File: database/migrations/2026_04_20_000007_create_payments_table.php

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id('payment_id');
            $table->unsignedBigInteger('order_id')->unique();
            $table->timestamp('payment_date')->useCurrent();
            $table->decimal('amount_paid', 10, 2);
            $table->enum('payment_method', ['Cash on Delivery', 'GCash', 'Bank Transfer']);
            $table->enum('payment_status', ['Pending', 'Paid', 'Failed'])->default('Pending');

            // Foreign key
            $table->foreign('order_id')
                ->references('order_id')
                ->on('orders')
                ->onDelete('cascade');

            // Indexes
            $table->index('payment_status');
            $table->index('payment_date');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
