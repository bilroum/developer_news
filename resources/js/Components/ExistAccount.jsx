import React from "react";
import { Link } from "@inertiajs/react";

function ExistAccount({ text, route, textLink }) {
    return (
        <p className="mt-4 text-gray-500">
            {text}
            <Link
                href={route}
                className="ml-1 text-teal-600 hover:text-teal-700"
            >
                {textLink}
            </Link>
        </p>
    );
}

export default ExistAccount;
