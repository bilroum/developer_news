import React from "react";
import { Link, useForm } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faCalendarDays,
    faEdit,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { formatDate } from "../utils/formatDate";
import VerifyEmailMessage from "../Components/VerifyEmailMessage";
import BackButton from "../Components/backButton";

function Show({ post, relatedPosts = [], can }) {
    const { delete: destroy } = useForm();
    console.log(relatedPosts);
    const handleDelete = (e) => {
        e.preventDefault();

        if (confirm("Are you sure you want to delete this post?")) {
            destroy(`/posts/${post.id}`);
        }
    };

    return (
        <>
            <VerifyEmailMessage />
            <div className="bg-gray-100 min-h-screen px-4">
                <div className="container mx-auto py-10">
                    <BackButton />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Main Article - Takes 2 Columns */}
                        <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2">
                            <h1 className="text-teal-700 font-bold text-3xl mb-2">
                                {post.title}
                            </h1>

                            {/* Author & Date */}
                            <div className="flex items-center space-x-4 my-4">
                                <img
                                    alt="Author"
                                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1180&q=80"
                                    className="size-12 rounded-full object-cover"
                                />
                                <div>
                                    <p className="text-gray-700 text-sm">
                                        <span className="font-semibold">
                                            By {post.user?.name ?? "Unknown"}
                                        </span>
                                    </p>
                                    <p className="text-xs text-gray-500 flex items-center">
                                        <FontAwesomeIcon
                                            icon={faCalendarDays}
                                            className="text-teal-500 text-sm mr-2"
                                        />
                                        {formatDate(post.created_at)}
                                    </p>
                                </div>
                            </div>

                            {/* Article oimage */}
                            <img src={post.image_url} />

                            {/* Article Content */}
                            <p className="mt-4 text-lg text-gray-800 leading-relaxed">
                                {post.content}
                            </p>

                            {/* Buttons - Positioned Below Content */}

                            <div className="mt-10 flex gap-4">
                                {/* Edit Button */}
                                {can.update && (
                                    <Link
                                        href={`/posts/${post.id}/edit?from=post`}
                                        className="bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center hover:bg-teal-700 transition"
                                    >
                                        <FontAwesomeIcon
                                            icon={faEdit}
                                            className="mr-2"
                                        />
                                        Edit
                                    </Link>
                                )}

                                {/* Delete Button */}
                                {can.delete && (
                                    <form onSubmit={handleDelete}>
                                        <button
                                            type="submit"
                                            className="bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium flex items-center hover:bg-red-800 hover:cursor-pointer transition"
                                        >
                                            <FontAwesomeIcon
                                                icon={faTrash}
                                                className="mr-2"
                                            />
                                            Delete
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Sidebar - Takes 1 Column */}
                        <div className="bg-white rounded-lg shadow-md p-6 md:col-span-1">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">
                                Related Posts
                            </h2>
                            {relatedPosts.length > 0 ? (
                                <ul className="space-y-4">
                                    {relatedPosts.map((related) => (
                                        <li
                                            key={related.id}
                                            className="flex items-start space-x-4"
                                        >
                                            {/* Thumbnail */}
                                            {(related.image_url || related) && (
                                                <img
                                                    src={
                                                        related.image_url ||
                                                        "/images/default-profile.png"
                                                    }
                                                    alt={related.title}
                                                    className="w-16 h-16 object-cover rounded"
                                                />
                                            )}

                                            {/* Post Info */}
                                            <div className="flex-1">
                                                <Link
                                                    href={`/posts/${related.id}`}
                                                    className="text-sm font-semibold text-teal-700 hover:underline block"
                                                >
                                                    {related.title}
                                                </Link>

                                                <p className="text-xs text-gray-600 mt-1">
                                                    By{" "}
                                                    {related.user?.name ??
                                                        "Unknown"}{" "}
                                                    •{" "}
                                                    {formatDate(
                                                        related.created_at
                                                    )}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-500">
                                    No related posts available.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Show;
