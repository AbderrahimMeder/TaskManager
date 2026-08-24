<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});
Route::get('/about',function(){
    return view('about page ');
});
Route::get('/help',function(){
    return view('help page ');
});
Route::get('/contact',function(){
    return view('contact page ');
});
Route::get('/task',function(){
    return view('task page ');
});

