// components/DashboardLayout.js
import React, { useEffect } from "react";
import { Link } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHome,
    faUser,
    faBookmark,
    faPen,
} from "@fortawesome/free-solid-svg-icons";
import { usePage } from "@inertiajs/react";
import BackButton from "./backButton";

const DashboardLayout = ({ children }) => {
    const { auth } = usePage().props;
    const user = auth?.user;
    console.log(user);
    return (
        <div className="bg-gray-100 min-h-screen px-4">
            <div className="container mx-auto px-4 py-10">
                <h1 className="text-teal-700 text-bold text-2xl mb-6">
                    Dashboard <span className="md:hidden">-</span>
                    <span className="text-gray-600 font-bold md:hidden">
                        {user.name}
                    </span>
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Sidebar */}
                    <div className="bg-teal-700 rounded-lg shadow-lg p-6 md:h-auto h-full">
                        <h2 className="text-2xl font-bold text-white mb-6">
                            Menu
                        </h2>
                        <ul className="flex flex-col gap-6">
                            <li>
                                <Link
                                    href="/posts/create"
                                    className="flex items-center space-x-3 text-white hover:text-teal-300 transition duration-200 ease-in-out"
                                >
                                    <FontAwesomeIcon
                                        icon={faPen}
                                        className="text-xl"
                                    />
                                    <span className="text-lg">Create post</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/dashboard"
                                    className="flex items-center space-x-3 text-white hover:text-teal-300 transition duration-200 ease-in-out"
                                >
                                    <FontAwesomeIcon
                                        icon={faHome}
                                        className="text-xl"
                                    />
                                    <span className="text-lg">My posts</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/dashboard/profile"
                                    className="flex items-center space-x-3 text-white hover:text-teal-300 transition duration-200 ease-in-out"
                                >
                                    <FontAwesomeIcon
                                        icon={faUser}
                                        className="text-xl"
                                    />
                                    <span className="text-lg">Profile</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/dashboard/saved"
                                    className="flex items-center space-x-3 text-white hover:text-teal-300 transition duration-200 ease-in-out"
                                >
                                    <FontAwesomeIcon
                                        icon={faBookmark}
                                        className="text-xl"
                                    />
                                    <span className="text-lg">Saved posts</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Main Content */}
                    <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2 h-full">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;
