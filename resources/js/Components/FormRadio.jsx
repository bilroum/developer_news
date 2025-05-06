import React from "react";

function FormRadio({
    label,
    id,
    name,
    type = "checkbox",
    checked=false,
    onChange,
    error,
    children, // for buttons or icons
}) {
    return (
        <div className="flex justify-start items-center mt-4">
            <label
                htmlFor={id}
                className="block text-sm font-medium text-teal-700 mr-2"
            >
                {label}
            </label>
            <input
                type={type}
                id={id}
                name={name}
                className="bg-gray-100 rounded  border-gray-200 p-2 sm:text-sm placeholder:text-gray-400 text-teal-800"
                checked={checked}
                onChange={onChange}
            />
            {children}
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
    );
}

export default FormRadio;
