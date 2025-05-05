import React from "react";
import { Link } from "@inertiajs/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faRightToBracket,
    faPen,
    faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";

function DesktopAuthLinks({ onLogout }) {
    return (
        <div className="hidden lg:flex gap-2">
            <Link
                className="text-sm font-medium py-2.5 px-2 text-teal-600 transition hover:text-teal-700"
                href="/dashboard"
            >
                <FontAwesomeIcon icon={faGaugeHigh} className="mr-2" />
                Dashboard
            </Link>

            <button
                className="bg-gray-100 rounded-md px-4 py-2.5 text-sm font-medium text-teal-600 transition hover:text-teal-600/75"
                onClick={onLogout}
            >
                <FontAwesomeIcon icon={faRightToBracket} className="mr-2" />
                Log out
            </button>

            <Link
                className="rounded-md bg-teal-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
                href="/posts/create"
            >
                <FontAwesomeIcon icon={faPen} className="mr-2" />
                Create
            </Link>
        </div>
    );
}

export default DesktopAuthLinks;
