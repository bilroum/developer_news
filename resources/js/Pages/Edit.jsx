import { useForm } from "@inertiajs/react";
import React from "react";

function Edit({ post }) {
    const { data, setData, put, errors, setErrors, processing } = useForm(post);

    function handleSubmit(e) {
        e.preventDefault();
        put(`/posts/${post.id}`);
    }

    return (
        <>
            <div className="flex flex-col justify-center items-center py-12 px-8">
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-6 rounded-lg shadow-md w-full max-w-2xl "
                >
                    <h1 className="text-2xl text-center font-bold mb-6 text-teal-900">
                        Update the blogpost: {data.title}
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
                            value={data.title || ""}
                            onChange={(e) =>
                                setData({ ...data, title: e.target.value })
                            }
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    {/* Content Textarea */}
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
                            value={data.content !== " " ? data.content : ""}
                            onChange={(e) =>
                                setData({ ...data, content: e.target.value })
                            }
                        ></textarea>
                        {errors.content && (
                            <p className="text-red-500 text-sm">
                                {errors.content}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="text-center">
                        <button
                            className="w-full rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700 hover:cursor-pointer"
                            disabled={processing}
                        >
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

export default Edit;
