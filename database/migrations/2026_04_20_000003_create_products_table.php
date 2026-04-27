// File: database/migrations/2026_04_20_000003_create_products_table.php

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
        Schema::create('products', function (Blueprint $table) {
            $table->id('product_id');
            $table->unsignedBigInteger('category_id');
            $table->string('product_name');
            $table->string('brand', 100)->nullable();
            $table->text('description')->nullable();
            $table->decimal('price', 10, 2);
            $table->enum('bag_condition', ['Excellent', 'Good', 'Fair']);
            $table->string('color', 50)->nullable();
            $table->string('material', 50)->nullable();
            $table->integer('stock')->default(0);
            $table->enum('status', ['available', 'sold_out', 'inactive'])->default('available');
            $table->timestamps();

            // Foreign key
            $table->foreign('category_id')
                ->references('category_id')
                ->on('categories')
                ->onDelete('restrict');

            // Indexes
            $table->index('category_id');
            $table->index('status');
            $table->index('product_name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
