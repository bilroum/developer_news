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
import VerifyEmailMessage from "../Components/VerifyEmailMessage";

function News({ posts }) {
    const [activeTag, setActiveTag] = useState(null);

    const handleTagClick = (tag) => {
        setActiveTag(tag === activeTag ? null : tag); // toggle tag
    };
    return (
        <>
        <VerifyEmailMessage/>
            <Head>
                <title>Test Title</title>
            </Head>

            <div className="md:max-w-screen-xl container mx-auto px-4 py-10">
                <h1 className="text-teal-700 text-bold text-2xl mb-6">
                    All News
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 justify-center">
                    {posts.data.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            onTagClick={handleTagClick}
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
