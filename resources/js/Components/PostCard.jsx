import React from "react";
import { Link } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faBookOpen } from "@fortawesome/free-solid-svg-icons";
import { formatDate } from "../utils/formatDate";
import { calculateReadingTime } from "../utils/calculateReadingTime";
import { truncateText } from "../utils/truncateText";
import { faBookmark as solidBookmark } from "@fortawesome/free-solid-svg-icons";
import { faBookmark as regularBookmark } from "@fortawesome/free-regular-svg-icons";
import { useForm } from "@inertiajs/react";

function PostCard({ post, onTagClick, isSaved }) {
    const tags =
        typeof post.tags === "string"
            ? post.tags.split(",").filter((tag) => tag.trim() !== "")
            : [];
    const { post: sendPost } = useForm();

    const toggleSave = () => {
        sendPost(`/posts/${post.id}/toggle-save`, {});
    };

    return (
        <>
            <div className="mb-4">
                <div
                    href="#"
                    className="relative rounded-lg bg-white p-4 shadow-md sm:p-6 flex flex-col h-full hover:bg-gray-50 transition-all duration-200"
                >
                    {/* Post image (user-uploaded or fallback) */}
                    <div
                        className={`${post.image_url ? 'h-38 w-full overflow-hidden rounded-md mb-4' : 'hidden'}`}
                    >
                        <img
                            src={post.image_url || ""}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="sm:flex sm:justify-between sm:gap-4 lg:gap-6 flex-grow">
                        <div className="mt-4 sm:mt-0">
                            <h3 className="text-lg font-medium text-pretty text-gray-900">
                                {post.title}
                            </h3>

                            <div className="flex items-center gap-1">
                                <span className="mt-1 text-sm text-gray-700 mr-2">
                                    written by
                                </span>

                                <img
                                    alt=""
                                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1180&q=80"
                                    className="size-5 rounded-full object-cover md:size-8"
                                />
                                <span className="mt-1 text-sm text-gray-700">
                                    {" "}
                                    {post.user?.name ?? "Unknown"}
                                </span>
                            </div>

                            <p className="mt-4  text-sm text-pretty text-gray-700">
                                {truncateText(post.content)}
                            </p>
                        </div>
                    </div>
                    {/* Tags */}
                    <div className="flex items-center gap-2 mt-4">
                        <h4 className="text-gray-500 text-sm">Tags:</h4>
                        {tags &&
                            tags.map((tag, index) => (
                                <button
                                    key={index}
                                    onClick={() => onTagClick?.(tag.trim())}
                                    className="inline-flex items-center justify-center rounded-full border border-emerald-500 px-2.5 py-0.5 text-emerald-700 hover:bg-emerald-100 hover:cursor-pointer transition"
                                >
                                    <p className="text-sm whitespace-nowrap">
                                        {tag.trim()}
                                    </p>
                                </button>
                            ))}
                    </div>

                    <dl className="mt-6 flex gap-4 lg:gap-6">
                        <div className="flex items-center gap-2">
                            <dt className="text-gray-700">
                                <span className="sr-only"> Published on </span>

                                <FontAwesomeIcon
                                    icon={faCalendarDays}
                                    className="text-teal-500 text-lg"
                                />
                            </dt>

                            <dd className="text-xs text-gray-700">
                                {formatDate(post.created_at)}
                            </dd>
                        </div>

                        <div className="flex items-center gap-2">
                            <dt className="text-gray-700">
                                <span className="sr-only"> Reading time </span>

                                <FontAwesomeIcon
                                    icon={faBookOpen}
                                    className="text-teal-500 text-lg"
                                />
                            </dt>

                            <dd className="text-xs text-gray-700">
                                {calculateReadingTime(post.content)}
                            </dd>
                        </div>
                    </dl>

                    <Link
                        className="self-start mt-4 rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
                        href={`/posts/${post.id}`}
                    >
                        Read more...
                    </Link>

                    <button
                        onClick={toggleSave}
                        className="absolute text-yellow-600 hover:text-teal-800 top-0.5 right-0.5"
                    >
                        <FontAwesomeIcon
                            icon={isSaved ? solidBookmark : regularBookmark}
                            className="mr-2 text-2xl"
                        />
                    </button>
                </div>
            </div>
        </>
    );
}

export default PostCard;
