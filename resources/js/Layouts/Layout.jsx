import { Link } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AutoBreadcrumb from "../Components/AutoBreadcrump";

export default function Layout({ children }) {
    return (
        <>
            <div className="flex flex-col min-h-screen bg-gray-100">
                <header>
                    <Navbar />
                </header>

                <main className="bg-gray-100">
                    {/*   <AutoBreadcrumb /> */}
                    {children}
                </main>

                <footer className="mt-auto">
                    <Footer />
                </footer>
            </div>
        </>
    );
}
