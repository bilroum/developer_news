import React from "react";
import { Link } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faRightToBracket,
    faUserPlus,
    faPen,
    faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";

function MobileDropdown({
    auth,
    onClose,
    onLogout,
    mobileMenuOpen,
    dropdownRef,
}) {
    return (
        <div
            ref={dropdownRef}
            className={`absolute top-20 left-0 w-full bg-white shadow-md z-50 transform transition-all duration-500 ease-in lg:hidden ${
                mobileMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-4 pointer-events-none"
            }`}
        >
            <div className="max-w-screen-xl mx-auto px-6 py-4 space-y-3">
                {/* General Navigation */}
                {auth.user?.name && (
                    <div className="flex items-center space-x-2 mb-4 border-b-teal-700 border-b-2">
                        <h3 className="text-gray-600">Welcome</h3>
                        <span className=" font-bold">{auth.user.name}</span>
                    </div>
                )}

                <Link
                    className="block text-sm font-medium text-gray-700 hover:text-teal-600"
                    href="/"
                    onClick={onClose}
                >
                    Home
                </Link>
                <Link
                    className="block text-sm font-medium text-gray-700 hover:text-teal-600"
                    href="/posts"
                    onClick={onClose}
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
                            onClick={onClose}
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
                            onClick={onClose}
                        >
                            <FontAwesomeIcon icon={faPen} className="mr-2" />
                            Create
                        </Link>

                        <button
                            className="block text-sm font-medium text-teal-600 hover:text-teal-700 hover:cursor-pointer "
                            onClick={onLogout}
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
                            onClick={onClose}
                        >
                            <FontAwesomeIcon
                                icon={faRightToBracket}
                                className="mr-2"
                            />
                            Login
                        </Link>
                        <Link
                            className="flex justify-center items-center rounded-md bg-gray-100 md:px-5 px-2 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75"
                            href="/register"
                            onClick={onClose}
                        >
                            <FontAwesomeIcon
                                icon={faUserPlus}
                                className="mr-2"
                            />
                            Register
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}

export default MobileDropdown;
