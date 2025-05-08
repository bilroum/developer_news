<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Response;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\RedirectResponse;
use Illuminate\Auth\Events\Registered;
use App\Notifications\CustomVerifyEmail;
use Illuminate\Foundation\Auth\EmailVerificationRequest;

class RegisterController extends Controller
{
    public function register(): Response
    {
        return inertia('Auth/Register');
    }

    public function store(Request $request)
    {
        // Validate the incoming request data
        $validateData = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:4|confirmed',
        ]);

        $validateData['password'] = Hash::make($validateData['password']);

        $user = User::create($validateData);

        $user->notify(new CustomVerifyEmail());

        auth()->login($user);

        //return redirect('/')->with(['message' => 'Registered successfully. You can now log in!', 'type' => 'success']);
        return redirect()->route('verification.notice');
    }

    /* Verifying email */

    /* verify email- notice */
    public function verifyNotice()
    {
        return inertia('Auth/VerifyEmail');
    }

    /* verification handler  */
    public function verificationHandler(EmailVerificationRequest $request)
    {
        $request->fulfill();

        return redirect('/')->with(['message' => 'Verification success. You are logged in!', 'type' => 'success']);
    }

    /* Verify send */
    public function verifySend(Request $request)
    {
        $request->user()->sendEmailVerificationNotification();

        return back()->with(['message' => 'Verification link sent!', 'type' => 'success']);
    }
}
