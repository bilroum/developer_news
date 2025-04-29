import React from "react";
import { Link, usePage } from "@inertiajs/react";

function AutoBreadcrumb() {
    const location = window.location.pathname;

    const segments = location.split("/").filter((segment) => segment !== "");

    const crumbs = segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");
        return {
            label: decodeURIComponent(segment.replace(/-/g, " ")),
            href: index !== segments.length - 1 ? href : null,
        };
    });

    return (
        <nav className="text-sm text-gray-500 mb-4 py-4 container mx-auto px-4">
            <ol className="list-none p-0 inline-flex">
                <li className="flex items-center">
                    <Link href="/" className="hover:text-teal-600">
                        Home
                    </Link>
                </li>
                {crumbs.map((crumb, index) => (
                    <li key={index} className="flex items-center">
                        <span className="mx-2 text-gray-400">/</span>
                        {crumb.href ? (
                            <Link
                                href={crumb.href}
                                className="hover:text-teal-600"
                            >
                                {crumb.label}
                            </Link>
                        ) : (
                            <span className="text-teal-800 font-medium">
                                {crumb.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

export default AutoBreadcrumb;
