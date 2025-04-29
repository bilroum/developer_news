import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faXmark } from "@fortawesome/free-solid-svg-icons";

function SearchBar() {
    const [isExpanded, setIsExpanded] = useState(false); // desktop
    const [showMobileSearch, setShowMobileSearch] = useState(false); // mobile
    const inputRef = useRef(null);

    // Focus input on open
    useEffect(() => {
        if ((isExpanded || showMobileSearch) && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isExpanded, showMobileSearch]);

    return (
        <>
            {/* Desktop (md and up) inline expanding input */}
            <div className="hidden md:flex items-center relative">
                <button
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className="text-gray-600 hover:text-teal-600 focus:outline-none"
                >
                    <FontAwesomeIcon icon={faSearch} className="w-5 h-5" />
                </button>

                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search..."
                    className={`ml-2 px-3 py-1 border border-gray-300 rounded-md transition-all duration-300 ease-in-out 
                        ${
                            isExpanded
                                ? "w-48 opacity-100"
                                : "w-0 opacity-0 pointer-events-none"
                        }
                    `}
                />
            </div>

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
                <div className="fixed inset-0 z-50 bg-white p-4 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-gray-800">
                            Search
                        </h2>
                        <button
                            className="text-gray-500 text-xl"
                            onClick={() => setShowMobileSearch(false)}
                        >
                            <FontAwesomeIcon icon={faXmark} />
                        </button>
                    </div>

                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Keywords..."
                        className="border border-gray-300 rounded px-4 py-2 text-sm"
                    />
                </div>
            )}
        </>
    );
}

export default SearchBar;
