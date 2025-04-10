import { Link } from "@inertiajs/react";

function Pagination({ posts }) {
    return (
        <ul className="flex justify-center gap-1 text-gray-900 my-12">
            {posts.links.map((link, index) => {
                const isPrev = link.label.includes("Previous");
                const isNext = link.label.includes("Next");
                const isDisabled = link.url === null; 
                
                return (
                    <li key={index}>
                        <Link
                            href={isDisabled ? "#" : link.url}
                            className={`flex items-center justify-center w-10 h-10 rounded border text-sm font-medium transition-colors ${
                                isDisabled
                                    ? "border-gray-300 bg-gray-200 text-gray-500 cursor-not-allowed pointer-events-none" // Disabled styles
                                    : link.active
                                    ? "border-teal-700 bg-teal-700 text-white"
                                    : "border-gray-300 hover:bg-gray-100"
                            }`}
                            preserveScroll
                            aria-disabled={isDisabled} // Accessibility
                        >
                            {isPrev ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            ) : isNext ? (
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-4 h-4"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            ) : (
                                link.label
                            )}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}

export default Pagination;
