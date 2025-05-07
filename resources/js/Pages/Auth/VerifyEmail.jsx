import React from "react";
import { useForm } from "@inertiajs/react";

export default function VerifyEmail() {
    const { post, processing } = useForm();

    const resendVerification = () => {
        post(route("verification.send"));
    };

    return (
        <div className="flex flex-col items-center mt-12 container mx-auto min-h-screen p-4">
            <h1 className="text-xl font-bold text-teal-800 mb-4">
                Verify Your Email Address
            </h1>
            <p className="mb-4 text-center text-gray-700 max-w-2xl">
                Before proceeding, please check your email for a verification
                link. If you didn’t receive the email, click the button below to
                request another.
            </p>
            <button
                onClick={resendVerification}
                disabled={processing}
                className="bg-teal-600 mt-2 hover:bg-teal-700 text-white font-semibold py-2 px-4 rounded"
            >
                Resend Verification Email
            </button>
        </div>
    );
}
