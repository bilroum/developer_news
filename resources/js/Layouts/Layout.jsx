import { Link } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function Layout({ children }) {
    return (
        <>
            <div className="flex flex-col min-h-screen bg-gray-100">
                <header>
                    <Navbar />
                </header>

                <main className=" bg-gray-100">
                    {children}
                </main>

                <footer className="mt-auto">
                    <Footer />
                </footer>
            </div>
        </>
    );
}
