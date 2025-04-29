import React from "react";

function FormSubmitButton({ submitText }) {
    return (
        <div className="text-center mt-8">
            <button
                type="submit"
                className="w-full rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 hover:cursor-pointer"
            >
                {submitText}
            </button>
        </div>
    );
}

export default FormSubmitButton;
