import React from "react";
import Layout from "../Layouts/Layout";
import { Link, usePage, Head } from "@inertiajs/react";
import Pagination from "../Components/Pagination";
import { formatDate } from "../utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faBookOpen } from "@fortawesome/free-solid-svg-icons";
import FlashMessage from "../Components/FlashMessage";
import { useState, useEffect } from "react";

function Home({ posts }) {
    const { flash } = usePage().props;
    const [flashMessage, setFlashMessage] = useState(flash?.message || "");
    const [flashType, setFlashType] = useState(flash?.type || "success");

    useEffect(() => {
        if (flash?.message) {
            setFlashMessage(flash.message);
            setFlashType(flash.type || "success");
        }
    }, [flash]);
    console.log(posts.data);
    return (
        <>
            <Head>
                <title>Test Title</title>
            </Head>
            {flashMessage && (
                <FlashMessage
                    message={flashMessage}
                    type={flashType}
                    onClose={() => setFlashMessage("")}
                />
            )}
            <h1 className="text-teal-700 text-bold text-2xl px-4 mt-10 mb-6">
                All News
            </h1>
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 justify-center">
                    {posts.data.map((post) => (
                        <div key={post.id} className="mb-4">
                            <div
                                href="#"
                                className="hover:rounded-lg bg-white p-4 shadow-md sm:p-6 flex flex-col h-full hover:bg-gray-50 transition-all duration-200"
                            >
                                <div className="sm:flex sm:justify-between sm:gap-4 lg:gap-6 flex-grow">
                                    <div className="sm:order-last sm:shrink-0">
                                        <img
                                            alt=""
                                            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1180&q=80"
                                            className="size-16 rounded-full object-cover sm:size-[72px]"
                                        />
                                    </div>

                                    <div className="mt-4 sm:mt-0">
                                        <h3 className="text-lg font-medium text-pretty text-gray-900">
                                            {post.title}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-700">
                                            By {post.user?.name ?? "Unknown"}
                                        </p>

                                        <p className="mt-4 line-clamp-2 text-sm text-pretty text-gray-700">
                                            {post.content}
                                        </p>
                                    </div>
                                </div>

                                <dl className="mt-6 flex gap-4 lg:gap-6">
                                    <div className="flex items-center gap-2">
                                        <dt className="text-gray-700">
                                            <span className="sr-only">
                                                {" "}
                                                Published on{" "}
                                            </span>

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
                                            <span className="sr-only">
                                                {" "}
                                                Reading time{" "}
                                            </span>

                                            <FontAwesomeIcon
                                                icon={faBookOpen}
                                                className="text-teal-500 text-lg"
                                            />
                                        </dt>

                                        <dd className="text-xs text-gray-700">
                                            12 minutes
                                        </dd>
                                    </div>
                                </dl>

                                <Link
                                    className="self-start mt-4 rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
                                    href={`/posts/${post.id}`}
                                >
                                    Read more...
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="my-6 text-center">
                    {/* Your news feed here */}
                    <Pagination posts={posts} />
                </div>
            </div>
        </>
    );
}

export default Home;
