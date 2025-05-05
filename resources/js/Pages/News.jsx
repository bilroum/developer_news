import React from "react";
import Layout from "../Layouts/Layout";
import { Link, usePage, Head } from "@inertiajs/react";
import Pagination from "../Components/Pagination";
import { formatDate } from "../utils/formatDate";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faBookOpen } from "@fortawesome/free-solid-svg-icons";
import FlashMessage from "../Components/FlashMessage";
import { useState, useEffect } from "react";
import PostCard from "../Components/PostCard";

function News({ posts }) {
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
            <div className="md:max-w-screen-xl container mx-auto px-4 py-10">
                <h1 className="text-teal-700 text-bold text-2xl mb-6">
                    All News
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 justify-center">
                    {posts.data.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            isSaved={post.is_saved}
                        />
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

export default News;
