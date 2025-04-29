import React, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faRightToBracket,
    faUserPlus,
    faPen,
    faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";
import { useRef, useEffect } from "react";
import SearchBar from "./SearchBar";

function Navbar() {
    const { auth } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const dropdownRef = useRef();
    const hamburgerRef = useRef();

    function handleLoggout(e) {
        e.preventDefault();
        setMobileMenuOpen(false);

        router.post("/logout");
    }

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                hamburgerRef.current &&
                !hamburgerRef.current.contains(event.target)
            ) {
                setMobileMenuOpen(false);
            }
        }

        if (mobileMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <div className="bg-gray-50 w-full relative">
                <div className="max-w-screen-xl mx-auto flex h-20 items-center gap-8 px-6">
                    {/* Logo */}
                    <a className="block text-teal-600" href="/">
                        <h3 className="text-2xl font-bold">dev.news</h3>
                    </a>

                    {/* Links */}
                    <div className="flex flex-1 items-center justify-end md:justify-between">
                        <nav aria-label="Global" className="hidden md:block">
                            <ul className="flex items-center gap-6 text-sm">
                                <li>
                                    <Link
                                        className="text-gray-500 transition hover:text-gray-500/75"
                                        href="/"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="text-gray-500 transition hover:text-gray-500/75"
                                        href="/posts"
                                    >
                                        All News
                                    </Link>
                                </li>
                            </ul>
                        </nav>

                        {/* User/Auth Section */}
                        <div className="flex  items-center gap-4">
                            <div className="flex items-center gap-2">
                                <SearchBar />
                                {!auth.user ? (
                                    <>
                                        <Link
                                            className=" hidden md:flex justify-center items-center rounded-md bg-teal-600 md:px-5  px-2 py-2.5  text-sm md:font-medium text-white transition hover:bg-teal-700 "
                                            href="login"
                                        >
                                            <FontAwesomeIcon
                                                icon={faRightToBracket}
                                                className="mr-2"
                                            />
                                            Login
                                        </Link>
                                        <Link
                                            className="hidden md:flex justify-center items-center rounded-md bg-gray-100 md:px-5  px-2 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75"
                                            href="register"
                                        >
                                            <FontAwesomeIcon
                                                icon={faUserPlus}
                                                className="mr-2"
                                            />
                                            Register
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        {/* Avatar and name (always visible) */}
                                        <div className="flex items-center gap-2">
                                            <Link href="/dashboard">
                                                <img
                                                    src={
                                                        auth.user.profile_photo
                                                            ? `/storage/${auth.user.profile_photo}`
                                                            : "/images/default-profile.png"
                                                    }
                                                    alt="Profile"
                                                    className="w-10 h-10 rounded-full object-cover border-3 border-gray-200 hover:border-teal-600 transition"
                                                />
                                            </Link>
                                            <span className="hidden text-sm font-bold md:block">
                                                {auth.user.name}
                                            </span>
                                        </div>

                                        {/* Desktop links */}
                                        <div className="hidden md:flex gap-2">
                                            <Link
                                                className="text-sm font-medium py-2.5 px-2 text-teal-600 transition hover:text-teal-700"
                                                href="/dashboard"
                                            >
                                                <FontAwesomeIcon
                                                    icon={faGaugeHigh}
                                                    className="mr-2"
                                                />
                                                Dashboard
                                            </Link>

                                            <button
                                                className="bg-gray-100 rounded-md px-4 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75"
                                                onClick={handleLoggout}
                                            >
                                                <FontAwesomeIcon
                                                    icon={faRightToBracket}
                                                    className="mr-2"
                                                />
                                                Log out
                                            </button>

                                            <Link
                                                className="rounded-md bg-teal-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
                                                href="/posts/create"
                                            >
                                                <FontAwesomeIcon
                                                    icon={faPen}
                                                    className="mr-2"
                                                />
                                                Create
                                            </Link>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Hamburger */}
                            <button
                                ref={hamburgerRef}
                                onClick={() =>
                                    setMobileMenuOpen(!mobileMenuOpen)
                                }
                                className="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 hover:cursor-pointer md:hidden"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="size-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Dropdown Menu on small screens */}
                {mobileMenuOpen && (
                    <div
                        ref={dropdownRef}
                        className={`absolute top-20 left-0 w-full bg-white shadow-md z-50 transform transition-all duration-500 ease-in md:hidden ${
                            mobileMenuOpen
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 -translate-y-4 pointer-events-none"
                        }`}
                    >
                        <div className="max-w-screen-xl mx-auto px-6 py-4 space-y-3">
                            {/* General Navigation */}
                            {auth.user?.name && (
                                <div className="flex items-center space-x-2 mb-4 border-b-teal-700 border-b-2">
                                    <h3 className='text-gray-600'>Welcome</h3> 
                                <span className=" font-bold">
                                    {auth.user.name}
                                </span>
                                </div>
                            )}

                            <Link
                                className="block text-sm font-medium text-gray-700 hover:text-teal-600"
                                href="/"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                className="block text-sm font-medium text-gray-700 hover:text-teal-600"
                                href="/posts"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                All News
                            </Link>

                            <hr className="border-t border-gray-200 my-2" />

                            {/* Auth/User Links */}
                            {auth.user ? (
                                <>
                                    <Link
                                        className="block text-sm font-medium text-teal-600 hover:text-teal-700"
                                        href="/dashboard"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <FontAwesomeIcon
                                            icon={faGaugeHigh}
                                            className="mr-2"
                                        />
                                        Dashboard
                                    </Link>

                                    <Link
                                        className="block text-sm font-medium text-teal-600 hover:text-teal-700 rounded"
                                        href="/posts/create"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <FontAwesomeIcon
                                            icon={faPen}
                                            className="mr-2"
                                        />
                                        Create
                                    </Link>

                                    <button
                                        className="block text-sm font-medium text-teal-600 hover:text-teal-700 "
                                        onClick={handleLoggout}
                                    >
                                        <FontAwesomeIcon
                                            icon={faRightToBracket}
                                            className="mr-2"
                                        />
                                        Log out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        className=" flex justify-center items-center rounded-md  bg-teal-600 md:px-5  px-2 py-2.5  text-sm md:font-medium text-white transition hover:bg-teal-700 "
                                        href="/login"
                                        onClick={() =>
                                            setMobileMenuOpen(!mobileMenuOpen)
                                        }
                                    >
                                        <FontAwesomeIcon
                                            icon={faRightToBracket}
                                            className="mr-2"
                                        />
                                        Login
                                    </Link>
                                    <Link
                                        className="flex justify-center items-center rounded-md bg-gray-100 md:px-5  px-2 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75"
                                        href="/register"
                                        onClick={() =>
                                            setMobileMenuOpen(!mobileMenuOpen)
                                        }
                                    >
                                        <FontAwesomeIcon
                                            icon={faUserPlus}
                                            className="mr-2"
                                            onClick={() =>
                                                setMobileMenuOpen(
                                                    !mobileMenuOpen
                                                )
                                            }
                                        />
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default Navbar;
