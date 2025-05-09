import { Link } from "@inertiajs/react";
import { getDisplayPages } from "../utils/getDisplayedPages";

function Pagination({ posts }) {
    const currentPage = posts.current_page;
    const lastPage = posts.last_page;

    const displayPages = getDisplayPages(currentPage, lastPage);

    const createPageUrl = (page) => {
        const url = new URL(window.location.href);
        url.searchParams.set("page", page);
        return url.toString();
    };

    return (
        <div className="my-12">
            {/* Small screens: simple pagination */}
            <div className="sm:hidden flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                    {posts.prev_page_url && (
                        <Link
                            href={posts.prev_page_url}
                            className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-teal-300"
                            preserveScroll
                        >
                            &lt;&lt; Prev
                        </Link>
                    )}
                    <span className="text-sm text-gray-600">
                        Page {currentPage} of {lastPage}
                    </span>
                    {posts.next_page_url && (
                        <Link
                            href={posts.next_page_url}
                            className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100"
                            preserveScroll
                        >
                            Next &gt;&gt;
                        </Link>
                    )}
                </div>
            </div>

            {/* Large screens: full pagination */}
            <ul className="hidden sm:flex justify-center flex-wrap gap-1 text-gray-900">
                {/* Prev button */}
                {posts.prev_page_url && (
                    <li>
                        <Link
                            href={posts.prev_page_url}
                            className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded hover:bg-teal-500"
                            preserveScroll
                        >
                            &lt;&lt;
                        </Link>
                    </li>
                )}

                {/* Page links with ellipsis */}
                {displayPages.map((page, i) => (
                    <li key={i}>
                        {page === "..." ? (
                            <span className="w-10 h-10 flex items-center justify-center text-gray-500">
                                ...
                            </span>
                        ) : (
                            <Link
                                href={createPageUrl(page)}
                                className={`w-10 h-10 flex items-center justify-center border  border-gray-300 rounded text-sm font-medium transition-colors ${
                                    currentPage === page
                                        ? "border-teal-700 bg-teal-700 text-white"
                                        : "border-gray-300 hover:bg-teal-500"
                                }`}
                                preserveScroll
                            >
                                {page}
                            </Link>
                        )}
                    </li>
                ))}

                {/* Next button */}
                {posts.next_page_url && (
                    <li>
                        <Link
                            href={posts.next_page_url}
                            className="w-10 h-10 flex items-center justify-center border  border-gray-300 rounded hover:bg-teal-500"
                            preserveScroll
                        >
                            &gt;&gt;
                        </Link>
                    </li>
                )}
            </ul>
        </div>
    );
}

export default Pagination;
