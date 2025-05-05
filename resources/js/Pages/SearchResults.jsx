import React from "react";
import Pagination from "../Components/Pagination";
import PostCard from "../Components/PostCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleExclamation } from "@fortawesome/free-solid-svg-icons";

function SearchResults({ posts = [], keyword }) {
    return (
        <div className="md:max-w-screen-xl container mx-auto px-4 py-10">
            <h1 className="text-teal-700 text-bold text-2xl mb-6">
                Search Results
            </h1>

            {posts.data.length > 0 ? (
                <>
                    <h3 className="mb-4 text-gray-600">
                        {`Result: ${posts.data.length} posts match `}
                        <span className="text-teal-600 font-medium">{`"${keyword}"`}</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 justify-center">
                        {posts.data.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>

                    <div className="my-6 text-center">
                        {/* Your news feed here */}
                        <Pagination posts={posts} />
                    </div>
                </>
            ) : (
                <div className="flex gap-2 items-center">
                    <FontAwesomeIcon icon={faCircleExclamation} />{" "}
                    <p className="text-gray-800">
                        No posts found with this keywords.
                    </p>
                </div>
            )}
        </div>
    );
}

export default SearchResults;
