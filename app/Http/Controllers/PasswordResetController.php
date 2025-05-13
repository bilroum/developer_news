<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Auth\Events\PasswordReset;

use function PHPSTORM_META\type;

class PasswordResetController extends Controller
{
    //
    public function index()
    {
        return inertia('Auth/ForgotPassword');
    }

    public function sentLinkHandler(Request $request)
    {
        $validateData = $request->validate(['email' => 'required|email']);

        $status = Password::sendResetLink(
            $request->only('email')
        );

        return $status === Password::ResetLinkSent
            ? redirect('/sent-link-info')->with(['message' => __($status), 'type' =>'success'])
            : back()->withErrors(['email' => __($status)]);
    }

    public function sentInfo(){
        return inertia('Auth/SentInfo');
    }

    public function resetPassword(string $token)
    {
        return inertia('Auth/ResetPassword', ['token' => $token]);
    }

    public function resetPasswordHandler(Request $request)
    {
        $request->validate([
            'token' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:4|confirmed',
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ])->setRememberToken(Str::random(60));

                $user->save();

                event(new PasswordReset($user));
            }
        );

        return $status === Password::PasswordReset
            ? redirect()->route('login')->with(['message' => __($status), 'type' => 'success'])
            : back()->withErrors(['email' => [__($status)]]);
    }
}
