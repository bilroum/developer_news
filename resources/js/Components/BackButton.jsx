// resources/js/Components/BackButton.jsx
import React from "react";
import { router } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function BackButton() {
    return (
        <button
            onClick={() => window.history.back()}
            className="px-5 py-2.5 rounded-lg text-sm font-medium text-teal-600 hover:text-teal-700 hover:cursor-pointer"
        >
            ← Back
        </button>
    );
}
