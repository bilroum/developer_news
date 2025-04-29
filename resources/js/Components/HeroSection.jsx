import React from "react";
import { Link } from "@inertiajs/react";

function HeroSection() {
    return (
        <section className="bg-white px-8 sm:px-6 lg:px-8 py-8 overflow-hidden">
            <div className="mx-auto w-full max-w-screen-xl sm:px-6 sm:py-6 lg:py-0 md:grid md:grid-cols-2 md:items-center md:gap-4 lg:px-8">
                <div className="text-left">
                    <h1 className="text-4xl font-bold text-gray-700 sm:text-4xl">
                        Stay Ahead in the World of
                        <strong className="text-teal-600"> Development </strong>
                        community
                    </h1>

                    <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
                        Your daily dose of the latest trends, tools, and tech
                        stories— curated by developers, for developers.
                    </p>
                    
                    <div className="my-2 flex gap-4 sm:mt-2">
                        <Link
                            href="/posts"
                            className="mt-8 inline-block bg-teal-600 text-white px-8 py-4 rounded-lg text-sm font-semibold hover:bg-teal-700 transition"
                        >
                            Explore Latest Posts
                        </Link>
                    </div>
                </div>

                <img
                    src="/images/hero.svg"
                    alt="Hero Illustration"
                    className="hidden md:block w-full max-w-md h-auto object-contain mx-auto py-4"
                />
            </div>
        </section>
    );
}

export default HeroSection;
