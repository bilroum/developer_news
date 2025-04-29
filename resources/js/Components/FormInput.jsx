import React from "react";

function FormInput({
    label,
    id,
    name,
    type = "text",
    value,
    onChange,
    error,
    placeholder,
    children, // for buttons or icons
    autocomplete, // optional
}) {
    return (
        <div className="relative mb-4">
            <label
                htmlFor={id}
                className="block text-sm font-medium text-teal-700"
            >
                {label}
            </label>
            <input
                type={type}
                id={id}
                name={name}
                className="mt-1  w-full bg-gray-100 rounded  border-gray-200 p-2 sm:text-sm placeholder:text-gray-400 text-teal-800"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                autocomplete={autocomplete}
            />
            {children}
            {error && <p className="text-red-500 text-sm">{error}</p>}
        </div>
    );
}

export default FormInput;
