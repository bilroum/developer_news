import React from "react";
import { Link, router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faRightToBracket,
    faUserPlus,
    faUser,
    faPen,
} from "@fortawesome/free-solid-svg-icons";

function Navbar() {
    const { auth } = usePage().props;

    function handleLoggout(e) {
        e.preventDefault();
        router.post("/logout");
    }
    return (
        <>
            <div className="bg-gray-50 w-full">
                <div className="max-w-screen-xl mx-auto flex h-20 items-center gap-8 px-6">
                    {/* Logo */}
                    <a className="block text-teal-600" href="/">
                        <span className="sr-only">Home</span>
                        <h3 className="text-2xl font-bold">dev.news</h3>
                    </a>

                    {/* Links */}
                    <div className="flex flex-1 items-center justify-end md:justify-between">
                        <nav aria-label="Global" className="hidden md:block">
                            <ul className="flex items-center gap-6 text-sm">
                                <li>
                                    <Link
                                        className="text-gray-500 transition hover:text-gray-500/75"
                                        href="#"
                                    >
                                        {" "}
                                        About{" "}
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        className="text-gray-500 transition hover:text-gray-500/75"
                                        href="#"
                                    >
                                        {" "}
                                        News{" "}
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        className="text-gray-500 transition hover:text-gray-500/75"
                                        href="#"
                                    >
                                        {" "}
                                        Meetups{" "}
                                    </Link>
                                </li>
                            </ul>
                        </nav>

                        {/* Login/Register */}
                        <div className="flex items-center gap-4">
                            <div className="sm:flex sm:gap-4">
                                {!auth.user ? (
                                    <>
                                        <Link
                                            className="block rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
                                            href="login"
                                        >
                                            <FontAwesomeIcon
                                                icon={faRightToBracket}
                                                className="mr-2"
                                            />
                                            <span>Login</span>
                                        </Link>

                                        <Link
                                            className="hidden rounded-md bg-gray-100 px-5 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75 sm:block"
                                            href="register"
                                        >
                                            <FontAwesomeIcon
                                                icon={faUserPlus}
                                                className="mr-2"
                                            />
                                            <span>Register</span>
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <h1 className="py-2.5 px-5 text-sm font-medium text-gray-400">
                                            Welcome{" "}
                                            <FontAwesomeIcon
                                                icon={faUser}
                                                className="mr-1 ml-2"
                                            />
                                            <span>{auth.user.name}</span>
                                        </h1>
                                        <Link
                                            className="block rounded-md bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
                                            href="/posts/create"
                                        >
                                            <FontAwesomeIcon
                                                icon={faPen}
                                                className="mr-2"
                                            />
                                            <span>Create</span>
                                        </Link>

                                        <button
                                            className="hidden rounded-md px-5 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75 hover:cursor-pointer sm:block"
                                            onClick={handleLoggout}
                                        >
                                            <FontAwesomeIcon
                                                icon={faRightToBracket}
                                                className="mr-2"
                                            />
                                            <span>Log out</span>
                                        </button>
                                    </>
                                )}
                            </div>

                            <button className="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 md:hidden">
                                <span className="sr-only">Toggle menu</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="size-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    stroke-width="2"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Navbar;
