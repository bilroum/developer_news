import React from "react";
import { useState } from "react";
import { useEffect } from "react";

function PostForm({
    data,
    setData,
    handleSubmit,
    errors,
    processing,
    isEditing = false,
}) {
    const [previewUrl, setPreviewUrl] = useState(null);
    // Set preview image if editing and there's already an image_url
    useEffect(() => {
        if (isEditing && data.image_url && typeof data.image_url === "string") {
            setPreviewUrl(data.image_url);
        }
    }, [isEditing, data.image_url]);

    return (
        <>
            <form
                onSubmit={handleSubmit}
                encType="multipart/form-data"
                className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl "
            >
                <h1 className="text-2xl text-center font-bold mb-6 text-teal-900">
                    {isEditing ? "Update the post" : "Create a new post"}
                </h1>

                {/* Title Input */}
                <div className="mb-4">
                    <label
                        htmlFor="title"
                        className="block text-sm font-medium text-teal-700"
                    >
                        Title
                    </label>
                    <input
                        type="text"
                        id="title"
                        className="mt-1 w-full rounded border border-gray-200 p-2  sm:text-sm"
                        placeholder="React Native..."
                        value={data.title}
                        onChange={(e) =>
                            setData({ ...data, title: e.target.value })
                        }
                    />
                    {errors.title && (
                        <p className="text-red-500 text-sm">{errors.title}</p>
                    )}
                </div>

                {/* Tags */}
                <div className="mb-4">
                    <label
                        htmlFor="content"
                        className="block text-sm font-medium text-teal-700"
                    >
                        Tags
                    </label>
                    <input
                        type="text"
                        id="tags"
                        className="mt-1 w-full rounded border border-gray-200 p-2  sm:text-sm"
                        placeholder="Tags seperated by comma or space"
                        value={data.tags || ""}
                        onChange={(e) =>
                            setData({ ...data, tags: e.target.value })
                        }
                    />
                    {errors.tags && (
                        <p className="text-red-500 text-sm">{errors.tags}</p>
                    )}
                </div>

                {/* Content */}
                <div className="mb-4">
                    <label
                        htmlFor="content"
                        className="block text-sm font-medium text-teal-700"
                    >
                        Content
                    </label>
                    <textarea
                        name="content"
                        id="content"
                        rows={7}
                        className="mt-1 w-full rounded border border-gray-200 p-2 shadow-sm sm:text-sm"
                        placeholder="Lorem ipsum dolor est..."
                        value={data.content}
                        onChange={(e) =>
                            setData({ ...data, content: e.target.value })
                        }
                    ></textarea>
                    {errors.content && (
                        <p className="text-red-500 text-sm">
                            {errors.image_url}
                        </p>
                    )}
                </div>

                {/* Image */}
                <div className="mb-4">
                    <label
                        htmlFor="image_url"
                        className="block text-sm font-medium text-teal-700"
                    >
                        Image{" "}
                    </label>

                    <div className="mb-4">
                        {previewUrl && (
                            <img
                                src={previewUrl}
                                alt="Image for card header"
                                className="md:w-48 md:h-48 w-24 h-24 object-cover rounded-lg border-4 border-gray-200"
                            />
                        )}
                    </div>

                    <input
                        type="file"
                        id="image_url"
                        name="image_url"
                        accept="image/*"
                        onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                                setData("image_url", file);
                                setPreviewUrl(URL.createObjectURL(file)); // Show live preview
                            }
                        }}
                        className="mt-1 block w-full text-sm text-gray-500
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-lg file:border-0
                   file:text-sm file:font-semibold
                   file:bg-teal-50 file:text-teal-700
                   hover:file:bg-teal-100"
                    />

                    {errors.profile_photo && (
                        <div className="text-red-500 text-sm">
                            {errors.profile_photo}
                        </div>
                    )}
                </div>

                {/* Submit Button */}
                <div className="text-center">
                    <button
                        className="w-full rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 hover:cursor-pointer"
                        disabled={processing}
                    >
                        {isEditing ? "Update" : "Create"}
                    </button>
                </div>
            </form>
        </>
    );
}

export default PostForm;
