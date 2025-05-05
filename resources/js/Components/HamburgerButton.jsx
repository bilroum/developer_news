import React from 'react'

function HamburgerButton({ onClick, hamburgerRef}) {
    return (
        <button
            ref={hamburgerRef}
            onClick={onClick
            }
            className="block rounded-sm bg-gray-100 p-2.5 text-gray-600 transition hover:text-gray-600/75 hover:cursor-pointer lg:hidden"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                />
            </svg>
        </button>
    );
}

export default HamburgerButton