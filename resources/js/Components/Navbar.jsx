import React, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import { useRef, useEffect } from "react";
import SearchBar from "./SearchBar";
import NavLinks from "./NavLinks";
import MobileDropdown from "./MobileDropdown";
import HamburgerButton from "./HamburgerButton";
import DesktopAuthLinks from "./DesktopAuthLinks";
import UserInfo from "./UserInfo";
import AuthenticationButtons from "./AuthenticationButtons";

function Navbar() {
    const { auth } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const dropdownRef = useRef();
    const hamburgerRef = useRef();

    function handleLoggout(e) {
        e.preventDefault();
        setMobileMenuOpen(false);

        // Todoremove Router get it via data
        router.post("/logout");
    }

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                hamburgerRef.current &&
                !hamburgerRef.current.contains(event.target)
            ) {
                setMobileMenuOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <div className="bg-gray-50 w-full relative">
                <div className="max-w-screen-xl mx-auto flex h-20 items-center gap-8 px-6">
                    {/* Logo */}
                    <Link className="block text-teal-600" href="/">
                        <h3 className="text-2xl font-bold">dev.news</h3>
                    </Link>

                    {/* Links */}
                    <div className="flex flex-1 items-center justify-end md:justify-between">
                        <nav aria-label="Global" className="hidden md:block">
                            <NavLinks />
                        </nav>

                        {/* User/Auth Section */}
                        <div className="flex  items-center gap-4">
                            <div className="flex items-center gap-2">
                                <SearchBar />
                                {!auth.user ? (
                                    /*  Logi/Register Buttons  */
                                    <AuthenticationButtons />
                                ) : (
                                    <>
                                        {/* Avatar and name (always visible) */}
                                        <UserInfo auth={auth} />

                                        {/* Desktop links */}
                                        <DesktopAuthLinks
                                            onLogout={handleLoggout}
                                        />
                                    </>
                                )}
                            </div>

                            {/* Hamburger */}
                            <HamburgerButton
                                onClick={() =>
                                    setMobileMenuOpen(!mobileMenuOpen)
                                }
                                hamburgerRef={hamburgerRef}
                            />
                        </div>
                    </div>
                </div>

                {/* Dropdown Menu on small,medium screens */}
                {mobileMenuOpen && (
                    <MobileDropdown
                        dropdownRef={dropdownRef}
                        mobileMenuOpen={mobileMenuOpen}
                        auth={auth}
                        onClose={() => setMobileMenuOpen(false)}
                        onLogout={handleLoggout}
                    />
                )}
            </div>
        </>
    );
}

export default Navbar;
