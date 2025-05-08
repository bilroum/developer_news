<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Verify Your Email</title>
</head>
<body style="margin: 0; padding: 0; background-color: #ffffff; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
    <table width="100%" cellspacing="0" cellpadding="0">
        <tr>
            <td align="center" style="padding: 2rem;">
                <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border-radius: 0.5rem; overflow: hidden;">
                    <tr>
                        <td style="padding: 2rem; text-align: center; background-color: #0f766e; color: white;">
                            <h1 style="margin: 0; font-size: 24px;">👋 Welcome to Devnews</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 2rem; color: #334155;">
                            <p style="font-size: 16px;">Hi {{ $user->name }},</p>
                            <p style="font-size: 16px; margin-top: 1rem;">
                                Thank you for signing up for Devnews! To complete your registration, please confirm your email address by clicking the button below:
                            </p>
                            <div style="text-align: center; margin: 2rem 0;">
                                <a href="{{ $verificationUrl }}"
                                   style="background-color: #14b8a6; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; display: inline-block;">
                                    Verify Email
                                </a>
                            </div>
                            <p style="font-size: 14px; color: #64748b;">
                                If you didn’t create an account, no further action is required.
                            </p>
                            <p style="margin-top: 2rem;">Thanks,<br>The Devnews Team</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="background-color: #f8fafc; padding: 1rem; text-align: center; font-size: 12px; color: #94a3b8;">
                            © {{ date('Y') }} Devnews. All rights reserved.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
