import React from 'react'

function PostForm({
    data,
    setData,
    handleSubmit,
    errors,
    processing,
    isEditing = false,
}) {
    return (
        <>
            <form
                onSubmit={handleSubmit}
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
                        value={data.title || ""}
                        onChange={(e) =>
                            setData({ ...data, title: e.target.value })
                        }
                    />
                    {errors.title && (
                        <p className="text-red-500 text-sm">{errors.title}</p>
                    )}
                </div>

                {/* Content Textarea */}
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
                        <p className="text-red-500 text-sm">{errors.content}</p>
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

export default PostForm