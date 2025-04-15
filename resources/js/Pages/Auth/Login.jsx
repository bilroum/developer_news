import React from "react";
import { useState } from "react";
import { Link, useForm } from "@inertiajs/react";
import FlashMessage from "../../Components/FlashMessage";
import { usePage } from "@inertiajs/react";

function Login() {
    const { data, setData, post, errors, setError } = useForm({
        email: "",
        password: "",
    });

    const { flash } = usePage().props;
    const [flashMessage, setFlashMessage] = useState(flash?.message || "");
    const [flashType, setFlashType] = useState(flash?.type || "success");

    const [showPassword, setShowPassword] = useState(false);

    console.log(errors);
    function handleRegister(e) {
        e.preventDefault();
        post("/login");
    }
    return (
        <>
            <div className="flex flex-col justify-center items-center py-12 px-8">
                <form
                    onSubmit={handleRegister}
                    className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl "
                >
                    <h1 className="text-2xl text-center font-bold mb-6 text-teal-900">
                        Login
                    </h1>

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
                            className="absolute right-2 top-2/3 transform -translate-y-1/2 text-medium text-gray-400 sm:text-sm hover:cursor-pointer hover:text-teal-700"
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    {/* Submit Button */}
                    <div className="text-center">
                        <button
                            type="submit"
                            className="w-full rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 hover:cursor-pointer"
                        >
                            Login
                        </button>
                    </div>

                    <p className="mt-4 text-gray-500">
                        Don't have an account?
                        <Link
                            href="/register"
                            className="ml-1 text-teal-600 hover:text-teal-700"
                        >
                            Register
                        </Link>
                    </p>
                </form>
            </div>
        </>
    );
}

export default Login;
