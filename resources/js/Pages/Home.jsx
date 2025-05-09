import React from "react";
import { Link, Head } from "@inertiajs/react";
import FlashMessage from "../Components/FlashMessage";
import { useState, useEffect } from "react";
import PostCard from "../Components/PostCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faNewspaper } from "@fortawesome/free-solid-svg-icons";
import HeroSection from "../Components/HeroSection";
import useFlashMessage from "../hooks/useFlashMessage";
import VerifyEmailMessage from "../Components/VerifyEmailMessage";

function Home({ posts }) {
    const { flashMessage, flashType, setFlashMessage } = useFlashMessage();
    console.log(posts);
    const [activeTag, setActiveTag] = useState(null);

    const handleTagClick = (tag) => {
        setActiveTag(tag === activeTag ? null : tag); // toggle tag
    };

    const filteredPosts = activeTag
        ? posts.filter((post) =>
              post.tags
                  ?.split(",")
                  .map((t) => t.trim())
                  .includes(activeTag)
          )
        : posts;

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

            <VerifyEmailMessage />

            <HeroSection />
            <div className="md:max-w-screen-xl container mx-auto px-4 py-10">
                <h1 className="text-teal-700 text-bold text-2xl mb-6">
                    Latest News
                </h1>

                {activeTag && (
                    <div className="mb-6 text-sm text-gray-700">
                        Filtering by tag:{" "}
                        <span className="font-semibold text-emerald-600">
                            {activeTag}
                        </span>
                        <button
                            onClick={() => setActiveTag(null)}
                            className="ml-4 text-red-400 hover:text-red-600 hover:cursor-pointer underline text-sm"
                        >
                            Clear Filter
                        </button>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 justify-center">
                    {filteredPosts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            onTagClick={handleTagClick}
                            isSaved={post.is_saved}
                        />
                    ))}
                </div>
                <div className="my-12 flex flex-col items-center gap-4">
                    <h1 className="text-teal-800 font-bold text-2xl">
                        Want more news?
                    </h1>
                    <Link
                        className="md:min-w-[30%] md:mx-auto flex justify-center items-center rounded-md bg-teal-600 md:px-5  px-10 py-4  md:text-md md:font-medium text-white transition hover:bg-teal-700 "
                        href="/posts"
                    >
                        <FontAwesomeIcon icon={faNewspaper} className="mr-2" />
                        All News
                    </Link>
                </div>
            </div>
        </>
    );
}

export default Home;
