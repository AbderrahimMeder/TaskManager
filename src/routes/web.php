<?php

use Illuminate\Support\Facades\Route;

// Single Page Application routes for React
Route::get('/{any?}', function () {
    return view('app');
})->where('any', '.*');