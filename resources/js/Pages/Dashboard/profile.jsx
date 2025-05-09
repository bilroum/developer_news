import { useForm, Link } from "@inertiajs/react";
import React, { useEffect } from "react";
import { useState } from "react";
import { router } from "@inertiajs/react";
import FlashMessage from "../../Components/FlashMessage";
import DashboardLayout from "../../Components/DashboardLayout";
import FormInput from "../../Components/FormInput";
import ShowHideButton from "../../Components/ShowHideButton";
import useFlashMessage from "../../hooks/useFlashMessage";

function profile({ user }) {
    const { data, setData, patch, errors, setError } = useForm({
        name: user?.name || "",
        email: user?.email || "",
        current_password: "",
        password: "",
        password_confirmation: "",
        profile_photo: null,
    });

    const [userPhoto, setUserPhoto] = useState(
        user.profile_photo ? `/storage/${user.profile_photo}` : null
    );

    const [previewUrl, setPreviewUrl] = useState(
        user.profile_photo
            ? `/storage/${user.profile_photo}`
            : "/images/default-profile.png"
    );

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setshowNewPassword] = useState(false); // For toggling password visibility
    const [showConfirmPassword, setShowConfirmPassword] = useState(false); // For toggling confirm password visibility

    /*    function handleSubmit(e) {
        e.preventDefault();
        patch("/dashboard/profile", {
            // Reset the password fields if the update is successful
            onSuccess: () => {
                setData({
                    ...data, // Preserve other fields (name, email)
                    password: "",
                    password_confirmation: "",
                    current_password: "", // Clear current password as well
                    profile_photo: null, 
                });
            },
        });
    } */
    function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("email", data.email);

        // Only append if present
        if (data.current_password) {
            formData.append("current_password", data.current_password);
        }

        if (data.password) {
            formData.append("password", data.password);
            formData.append(
                "password_confirmation",
                data.password_confirmation
            );
        }

        if (data.profile_photo) {
            formData.append("profile_photo", data.profile_photo);
        }

        router.post("/dashboard/profile", formData, {
            forceFormData: true, // Important: tells Inertia to send as multipart/form-data
            onSuccess: () => {
                setData((prev) => ({
                    ...prev,
                    current_password: "",
                    password: "",
                    password_confirmation: "",
                    profile_photo: null,
                }));
            },
        });
    }
    const { flashMessage, flashType, setFlashMessage } = useFlashMessage();

    useEffect(() => {
        if (data.profile_photo instanceof File) {
            const objectUrl = URL.createObjectURL(data.profile_photo);
            setPreviewUrl(objectUrl);

            return () => URL.revokeObjectURL(objectUrl); // Clean up
        }
    }, [data.profile_photo]);

    return (
        <>
            {flashMessage && (
                <FlashMessage
                    message={flashMessage}
                    type={flashType}
                    onClose={() => setFlashMessage("")}
                />
            )}

            <DashboardLayout>
                {/* Profile*/}
                <h2 className="text-lg font-bold text-gray-900 mb-4">
                    Profile
                </h2>
                <div className="flex flex-col space-y-4">
                    <form
                        onSubmit={handleSubmit}
                        encType="multipart/form-data" // ← ADD THIS
                        className="bg-white  rounded-lg  w-full max-w-2xl "
                    >
                        {/* Name Input */}
                        <FormInput
                            label="Name"
                            id="name"
                            name="name"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            error={errors.name}
                            placeholder="Your name"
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

                        {/* Photo */}
                        <div className="mb-4">
                            <label
                                htmlFor="profile_photo"
                                className="block text-sm font-medium text-teal-700"
                            >
                                Profile Photo
                            </label>

                            <div className="mb-4">
                                <img
                                    src={previewUrl}
                                    alt="Current Profile"
                                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                                />
                            </div>

                            <input
                                type="file"
                                id="profile_photo"
                                name="profile_photo"
                                accept="image/*"
                                capture="environment"
                                onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        setData("profile_photo", file);
                                        setPreviewUrl(
                                            URL.createObjectURL(file)
                                        ); // Show live preview
                                    }
                                }}
                                className="mt-1 block w-full text-sm text-gray-500
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-md file:border-0
                   file:text-sm file:font-semibold
                   file:bg-teal-50 file:text-teal-700
                   hover:file:bg-teal-100"
                            />

                            {/* Delete button only shows when a new image is selected */}
                            {data.profile_photo && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setData("profile_photo", null);
                                        setPreviewUrl(
                                            user.profile_photo
                                                ? `/storage/${user.profile_photo}`
                                                : "/images/default-profile.png"
                                        );
                                    }}
                                    className="bg-teal-50 mt-2 text-red-500 hover:text-red-700 text-sm "
                                >
                                    Delete selected photo
                                </button>
                            )}

                            {errors.profile_photo && (
                                <div className="text-red-500 text-sm">
                                    {errors.profile_photo}
                                </div>
                            )}
                        </div>

                        {/* current password*/}
                        <FormInput
                            label="Current Password"
                            id="current_password"
                            name="current_password"
                            type={showNewPassword ? "text" : "password"}
                            onChange={(e) =>
                                setData("current_password", e.target.value)
                            }
                            placeholder="Enter current password to change password"
                            autocomplete="current-password"
                            error={errors.pacurrent_password}
                        >
                            <ShowHideButton
                                onClick={() =>
                                    setShowCurrentPassword(!showCurrentPassword)
                                }
                                show={showCurrentPassword}
                            />
                        </FormInput>

                        {/* New Password */}
                        <FormInput
                            label="New Password"
                            id="new_password"
                            name="new_password"
                            type={showNewPassword ? "text" : "password"}
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            error={errors.pacurrent_password}
                            placeholder="Leave blank to keep current"
                            autocomplete="new-password"
                        >
                            <ShowHideButton
                                onClick={() =>
                                    setshowNewPassword(!showNewPassword)
                                }
                                show={showNewPassword}
                            />
                        </FormInput>

                        {/* Confirm New Password */}
                        <FormInput
                            label="Confirm New Password"
                            id="password_confirmation"
                            name="password_confirmation"
                            type={showConfirmPassword ? "text" : "password"}
                            value={data.password_confirmation}
                            onChange={(e) =>
                                setData("password_confirmation", e.target.value)
                            }
                            autocomplete="new-password"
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
                        <div className="text-center">
                            <button
                                type="submit"
                                className="w-full rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 hover:cursor-pointer"
                            >
                                Save changes
                            </button>
                        </div>
                    </form>
                </div>
            </DashboardLayout>
        </>
    );
}

export default profile;
