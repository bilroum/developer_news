import React from "react";
import { Link } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faRightToBracket,
    faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

function AuthenticationButtons() {
    return (
        <>
            <Link
                className=" hidden md:flex justify-center items-center rounded-md bg-teal-600 md:px-5  px-2 py-2.5  text-sm md:font-medium text-white transition hover:bg-teal-700 "
                href="/login"
            >
                <FontAwesomeIcon icon={faRightToBracket} className="mr-2" />
                Login
            </Link>
            <Link
                className="hidden md:flex justify-center items-center rounded-md bg-gray-100 md:px-5  px-2 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75"
                href="/register"
            >
                <FontAwesomeIcon icon={faUserPlus} className="mr-2" />
                Register
            </Link>
        </>
    );
}

export default AuthenticationButtons;
