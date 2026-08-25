<?php
namespace App\Services;
use App\Models\User;
class UserService{
    public static function getUserByEmail($email)
    {
        $user = User::where('email', $email)->first();
        return $user;
    }
    public static function GetCurrentUser(){
        $user = Auth::user();
        if(!$user)return null;
        return $user;
    }
}   