import React from "react";
import FormInput from "../../Components/FormInput";
import FormSubmitButton from "../../Components/FormSubmitButton";
import { useForm } from "@inertiajs/react";
import ShowHideButton from "../../Components/ShowHideButton";
import { useState } from "react";

function ResetPassword({ token }) {
    const { data, setData, post, errors, setErrors } = useForm({
        token: token || "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [showPassword, setShowPassword] = useState(false); // For toggling password visibility
    const [showConfirmPassword, setShowConfirmPassword] = useState(false); // For toggling confirm password visibility

    function handleResetPassword(e) {
        e.preventDefault();
        post("/reset-password");
        console.log(data);
    }
    return (
        <div className=" flex flex-col justify-center items-center py-12 px-8">
            <form
                onSubmit={handleResetPassword}
                className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl "
            >
                <h1 className="text-2xl text-center font-bold mb-6 text-teal-900">
                    Password Reset
                </h1>
                <p className="text-center mb-4 text-sm text-gray-800">
                    Enter your email address below and we will sent you a reset
                    Link.
                </p>
                {/* email input */}
                <FormInput
                    label="Email"
                    id="email"
                    name="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    error={errors.email}
                    placeholder="Your email address"
                />

                {/*password input*/}
                <FormInput
                    label="New Password"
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

                <FormInput
                    label="Confirm new Password"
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
                <FormSubmitButton submitText="Save new password" />
            </form>
        </div>
    );
}

export default ResetPassword;
