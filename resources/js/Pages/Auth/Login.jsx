import React from "react";
import { useState } from "react";
import { Link, useForm } from "@inertiajs/react";
import FlashMessage from "../../Components/FlashMessage";
import { usePage } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import FormInput from "../../Components/FormInput";
import ShowHideButton from "../../Components/ShowHideButton";
import FormSubmitButton from "../../Components/FormSubmitButton";
import ExistAccount from "../../Components/ExistAccount";
import FormRadio from "../../Components/FormRadio";
import useFlashMessage from "../../hooks/useFlashMessage";

function Login() {
     const { flashMessage, flashType, setFlashMessage } = useFlashMessage();
    const [remember, setRemember] = useState(false);
    const { data, setData, post, errors, setError } = useForm({
        email: "",
        password: "",
        remember: remember,
    });

    const [showPassword, setShowPassword] = useState(false);

    console.log(data);
    function handleRegister(e) {
        e.preventDefault();
        post("/login");
    }
    return (
        <>
            <div className=" flex flex-col justify-center items-center py-12 px-8">
                {flashMessage && (
                    <FlashMessage
                        message={flashMessage}
                        type={flashType}
                        onClose={() => setFlashMessage("")}
                    />
                )}
                <form
                    onSubmit={handleRegister}
                    className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl "
                >
                    <h1 className="text-2xl text-center font-bold mb-6 text-teal-900">
                        Login
                    </h1>

                    {/* email input */}
                    <FormInput
                        label="Email"
                        id="email"
                        name="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        error={errors.email}
                        placeholder="test@test.com"
                    />
                    {/*password input*/}
                    <FormInput
                        label="Password"
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        onChange={(e) => setData("password", e.target.value)}
                        placeholder="Enter your password"
                        autocomplete="password"
                        error={errors.password}
                    >
                        <ShowHideButton
                            onClick={() => setShowPassword(!showPassword)}
                            show={showPassword}
                        />
                    </FormInput>

                    {/* Submit Button */}
                    <FormSubmitButton submitText="Login" />

                    <FormRadio
                        label="Remember me"
                        id="remember"
                        name="remember"
                        checked={remember}
                        onChange={(e) => {
                            setRemember(e.target.checked);
                            setData("remember", e.target.checked);
                        }}
                        error={errors.password}
                    ></FormRadio>

                    <ExistAccount
                        text="Don't have an account?"
                        route="/register"
                        textLink="Register"
                    />
                    <ExistAccount
                        text="Forgot Password?"
                        route="/forgot-password"
                        textLink="Password Reset"
                    />
                </form>
            </div>
        </>
    );
}

export default Login;
