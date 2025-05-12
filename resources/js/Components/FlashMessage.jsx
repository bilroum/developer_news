import React from "react";
import { useState, useEffect } from "react";

function FlashMessage({ message, onClose, type = "success" }) {
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
        if (message) {
            // Automatically close the message after 5 seconds
            const timer = setTimeout(() => {
                setIsClosing(true); // Trigger the slide-out animation
                setTimeout(onClose, 500); // Wait for the animation to finish before calling onClose
            }, 5000); // Change this duration as per your requirement

            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    if (!message) return null;

    // Define background colors based on type
    const bgColor =
        type === "error"
            ? "bg-red-200 text-red-800"
            : "bg-green-50 text-green-800";

    return (
        <>
            <div
                className={`z-30 fixed top-[5.5rem] left-1/2 transform -translate-x-1/2 ${bgColor} border border-gray-300 p-3 shadow-lg flex items-center gap-3 rounded-md max-w-md w-auto ${
                    isClosing ? "animate-slide-out-top" : "animate-slide-in-top"
                }`}
            >
                <div className="flex items-start gap-4">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        className={`size-6 ${
                            type == "error" ? "text-red-800" : "text-green-600"
                        }`}
                    >
                        {type === "error" ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        )}
                    </svg>

                    <div className="flex-1">
                        <strong className="font-medium text-gray-900">
                            {" "}
                            {message}
                        </strong>
                    </div>

                    <button
                        className="-m-3 rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700 "
                        type="button"
                        aria-label="Dismiss alert"
                        onClick={() => {
                            setIsClosing(true);
                            setTimeout(onClose, 500);
                        }}
                    >
                        <span className="sr-only">Dismiss popup</span>

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            className="size-5"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </>
    );
}

export default FlashMessage;
