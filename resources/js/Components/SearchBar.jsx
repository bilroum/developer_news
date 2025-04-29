import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useForm } from "@inertiajs/react";

function SearchBar() {
    const [isExpanded, setIsExpanded] = useState(false); // desktop
    const [showMobileSearch, setShowMobileSearch] = useState(false); // mobile
    const { data, setData, get } = useForm({
        keywords: "",
    });
    const desktopInputRef = useRef(null);
    const mobileInputRef = useRef(null);

    function handleSubmit(e) {
        e.preventDefault();
        console.log("data", data);
        if (data.keywords.trim() !== "") {
            get(
                "/search",
                { keywords: data.keywords },
                {
                    preserveScroll: true,
                    preserveState: false,
                }
            );
            setIsExpanded(false); // for desktop
            setShowMobileSearch(false); // for mobile
            setData("keywords", ""); // optional: clear input
        }
    }
    // Focus input on open
    useEffect(() => {
        if (isExpanded && desktopInputRef.current) {
            desktopInputRef.current.focus();
        }
    }, [isExpanded, showMobileSearch]);

    return (
        <>
            {/* Desktop (md and up) inline expanding input */}
            <form
                onSubmit={handleSubmit}
                className="hidden md:flex items-center relative"
            >
                <button
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className="text-gray-600 hover:text-teal-600 focus:outline-none"
                >
                    <FontAwesomeIcon icon={faSearch} className="w-5 h-5" />
                </button>

                <input
                    ref={desktopInputRef}
                    type="text"
                    name="keywords"
                    value={data.keywords}
                    onChange={(e) => setData("keywords", e.target.value)}
                    placeholder="Search..."
                    className={`ml-2 px-3 py-1 border border-gray-300 rounded-md transition-all duration-300 ease-in-out 
                        ${
                            isExpanded
                                ? "w-48 opacity-100"
                                : "w-0 opacity-0 pointer-events-none"
                        }
                    `}
                />
                <button
                    type="submit"
                    className="hidden"
                    aria-hidden="true"
                    tabIndex={-1}
                >
                    Submit
                </button>
            </form>

            {/* Mobile (sm and down) fullscreen search */}
            <div className="flex md:hidden items-center">
                <button
                    onClick={() => setShowMobileSearch(true)}
                    className="text-gray-600 hover:text-teal-600 focus:outline-none"
                >
                    <FontAwesomeIcon icon={faSearch} className="w-5 h-5" />
                </button>
            </div>

            {showMobileSearch && (
                <form
                    onSubmit={handleSubmit}
                    className="fixed inset-0 z-50 bg-white p-4 flex flex-col"
                >
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Search
                        </h2>
                        <button
                        type="button"
                            className="text-gray-500 text-xl"
                            onClick={() => {
                                setShowMobileSearch(false);
                                setData("keywords", "");
                            }}
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                    </div>

                    <input
                        ref={mobileInputRef}
                        type="text"
                        name="keywords"
                        value={data.keywords}
                        onChange={(e) => setData("keywords", e.target.value)}
                        placeholder="Keywords..."
                        className="border border-gray-300 rounded px-4 py-2 text-sm"
                    />
                    <button
                        type="submit"
                        className="hidden"
                        aria-hidden="true"
                        tabIndex={-1}
                    >
                        Submit
                    </button>
                </form>
            )}
        </>
    );
}

export default SearchBar;
