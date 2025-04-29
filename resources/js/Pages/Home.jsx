import React from "react";
import { Link, usePage, Head } from "@inertiajs/react";
import FlashMessage from "../Components/FlashMessage";
import { useState, useEffect } from "react";
import PostCard from "../Components/PostCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faNewspaper } from "@fortawesome/free-solid-svg-icons";
import HeroSection from "../Components/HeroSection";

function Home({ posts }) {
    const { flash } = usePage().props;
    const [flashMessage, setFlashMessage] = useState(flash?.message || "");
    const [flashType, setFlashType] = useState(flash?.type || "success");

    useEffect(() => {
        console.log(posts);

        if (flash?.message) {
            setFlashMessage(flash.message);
            setFlashType(flash.type || "success");
        }
    }, [flash]);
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

            <HeroSection/>
            
            <div className="md:max-w-screen-xl container mx-auto px-4 py-10">
                <h1 className="text-teal-700 text-bold text-2xl mb-6">
                    Latest News
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 justify-center">
                    {posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
                <div className="my-12 flex flex-col items-center gap-4">
                    <h1 className="text-teal-800 font-bold text-2xl">
                        Want more news?
                    </h1>
                    <Link
                        className="md:min-w-[30%] md:mx-auto flex justify-center items-center rounded-md bg-teal-600 md:px-5  px-10 py-4  md:text-md md:font-medium text-white transition hover:bg-teal-700 "
                        href="/news"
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
