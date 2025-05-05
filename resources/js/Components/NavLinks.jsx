import { Link } from "@inertiajs/react";
import React from "react";

function NavLinks() {
    return (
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
    );
}

export default NavLinks;
