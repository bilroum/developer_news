import React from "react";
import FormInput from "../../Components/FormInput";
import FormSubmitButton from "../../Components/FormSubmitButton";
import { useForm } from "@inertiajs/react";

function ForgotPassword() {
    const { data, setData, post, errors, setError } = useForm({
        email: "",
    });

    function handleRegister(e) {
        e.preventDefault();
        post("/forgot-password");

        console.log(data);
    }
    return (
        <div className=" flex flex-col justify-center items-center py-12 px-8">
            <form
                onSubmit={handleRegister}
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

                {/* Submit Button */}
                <FormSubmitButton submitText="Send reset link" />
            </form>
        </div>
    );
}

export default ForgotPassword;
