<?php

namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Services\UserService;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->only(['email', 'password']);
        $user = UserService::getUserByEmail($credentials['email']);
        if(!$user){
            return response()->json([
                'success' => false,
                'message' => 'User not found'
            ], 404);
        }
        if (Auth::attempt($credentials)) {
            return response()->json([
                'success' => true,
                'message' => 'Logged in successfully'
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Invalid credentials'
        ], 401);
    }

    public function register(Request $request)
    {

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255',
            'password' => 'required|string|min:8',
            'password_confirmation' => 'required|string|min:8',
        ]);
        $existUser = UserService::getUserByEmail($validated['email']);
        if($existUser){
            return response()->json([
                'success' => false,
                'message' => 'Email already exist'
            ], 409);
        }
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);
        if($user){
            return response()->json([
                'success' => true,
                'message' => 'User logged in successfully'
            ]);
        }
        return response()->json([
            'success' => false,
            'message' => 'User creation failed'
        ], 500);
        
    }
}