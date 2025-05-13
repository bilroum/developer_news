import React from "react";
import FlashMessage from "../../Components/FlashMessage";
import useFlashMessage from "../../hooks/useFlashMessage";

function SentInfo() {
    const { flashMessage, flashType, setFlashMessage } = useFlashMessage();

    return (
        <div className=" flex flex-col justify-center items-center py-12 px-8">
            {flashMessage && (
                <FlashMessage
                    message={flashMessage}
                    type={flashType}
                    onClose={() => setFlashMessage("")}
                />
            )}
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl ">
                <h1 className="text-2xl text-center font-bold mb-6 text-teal-900">
                    Reset Link sent
                </h1>

                <p className="text-center texxt-sm text-gray-800">
                  Please check out your emails to reset your password.
                </p>
            </div>
        </div>
    );
}

export default SentInfo;
