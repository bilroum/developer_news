import { useForm, Link } from "@inertiajs/react";
import React from "react";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function Register() {
    const { data, setData, post, errors, setError } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [showPassword, setShowPassword] = useState(false); // For toggling password visibility
    const [showConfirmPassword, setShowConfirmPassword] = useState(false); // For toggling confirm password visibility
    //cdn.idealo.com/folder/Product/203234/9/203234993/s1_produktbild_gross/jack-wolfskin-ather-down-jacket-men-black.jpg
    https: console.log(errors);
    function handleRegister(e) {
        e.preventDefault();
        post("/register");
    }
    return (
        <>
            <div className="flex flex-col justify-center items-center py-12 px-8">
                <form
                    onSubmit={handleRegister}
                    className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl "
                >
                    <h1 className="text-2xl text-center font-bold mb-6 text-teal-900">
                        Register
                    </h1>
                    {/* Name Input */}
                    <div className="mb-4">
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-teal-700"
                        >
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="mt-1 w-full rounded border border-gray-200 p-2  sm:text-sm"
                            placeholder="Full Name"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm">
                                {errors.name}
                            </p>
                        )}
                    </div>
                    {/* email input */}
                    <div className="mb-4">
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-teal-700"
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="mt-1 w-full rounded border border-gray-200 p-2  sm:text-sm"
                            placeholder="youremail@email.com"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm">
                                {errors.email}
                            </p>
                        )}
                    </div>
                    {/*password input*/}
                    <div className="relative mb-4">
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-teal-700"
                        >
                            Password
                        </label>
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            className="mt-1 w-full rounded border border-gray-200 p-2  sm:text-sm"
                            placeholder="Enter a password"
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm">
                                {errors.password}
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-2 top-2/3 transform -translate-y-1/2 text-medium text-teal-600 sm:text-sm hover:cursor-pointer hover:text-teal-700"
                        >
                            <FontAwesomeIcon
                                icon={showPassword ? faEyeSlash : faEye}
                                className="mr-2"
                            />
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                    {/* confirm password input*/}
                    <div className="relative mb-4">
                        <label
                            htmlFor="password_confirmation"
                            className="block text-sm font-medium text-teal-700"
                        >
                            Password confirmation
                        </label>
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            id="password_confirmation"
                            name="password_confirmation"
                            className="mt-1 w-full rounded border border-gray-200 p-2  sm:text-sm"
                            placeholder="Confirm the password"
                            value={data.password_confirmationn}
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                        />

                        {errors.password_confirmation && (
                            <p className="text-red-500 text-sm">
                                {errors.password_confirmation}
                            </p>
                        )}
                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            className="absolute right-2 top-2/3 transform -translate-y-1/2 text-medium text-teal-600 sm:text-sm hover:cursor-pointer hover:text-teal-700"
                        >
                            <FontAwesomeIcon
                                icon={showPassword ? faEyeSlash : faEye}
                                className="mr-2"
                            />
                            {showConfirmPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                    {/* Submit Button */}
                    <div className="text-center">
                        <button
                            type="submit"
                            className="w-full rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 hover:cursor-pointer"
                        >
                            Register
                        </button>
                    </div>
                    <p className="mt-4 text-gray-500">
                        Already have an account?
                        <Link
                            href="/login"
                            className="ml-1 text-teal-600 hover:text-teal-700"
                        >
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </>
    );
}

export default Register;
