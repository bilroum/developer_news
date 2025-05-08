import { useForm, Link } from "@inertiajs/react";
import React from "react";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import FormInput from "../../Components/FormInput";
import ShowHideButton from "../../Components/ShowHideButton";
import FormSubmitButton from "../../Components/FormSubmitButton";
import ExistAccount from "../../Components/ExistAccount";

function Register() {
    const { data, setData, post, errors, setError } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [showPassword, setShowPassword] = useState(false); // For toggling password visibility
    const [showConfirmPassword, setShowConfirmPassword] = useState(false); // For toggling confirm password visibility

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
                    <FormInput
                        label="Name"
                        id="name"
                        name="name"
                        type="name"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        error={errors.name}
                        placeholder="test@test.com"
                    />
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
                    {/* confirm password input*/}
                    <FormInput
                        label="Password"
                        id="password_confirmation"
                        name="password_confirmation"
                        type={showConfirmPassword ? "text" : "password"}
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                        placeholder="Connfirm your password"
                        autocomplete="password-confirmation"
                        error={errors.password_confirmation}
                    >
                        <ShowHideButton
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            show={showConfirmPassword}
                        />
                    </FormInput>

                    {/* Submit Button */}
                    <FormSubmitButton submitText="Register" />

                    <ExistAccount
                        text="Already have an account?
"
                        route="/login"
                        textLink="Login"
                    />
                </form>
            </div>
        </>
    );
}

export default Register;
