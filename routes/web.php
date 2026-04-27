<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// SPA fallback: send non-API routes to React.
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '^(?!api).*$');
