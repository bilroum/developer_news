import React from "react";

import { usePage } from "@inertiajs/react";

function VerifyEmailMessage() {
    const { auth } = usePage().props;

    return (
        <>
            {auth?.user?.id && !auth.user?.email_verified_at && (
                <div className="border-b border-gray-200 bg-red-300 px-4 py-2 text-gray-900">
                    <p className="text-center font-medium">
                        Please verify your Email or{" "}
                        <a
                            href="/email/verify"
                            className="inline-block underline"
                        >
                            {" "}
                            get resend link{" "}
                        </a>
                    </p>
                </div>
            )}
        </>
    );
}

export default VerifyEmailMessage;
