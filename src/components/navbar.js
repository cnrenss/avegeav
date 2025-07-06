"use client";
import { useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();

    const navLinks = [
        { href: "/", label: "Ana Sayfa" },
        { href: "/about", label: "Hakkımızda" },
        { href: "/contact", label: "İletişim" },
    ];

    return (
        <nav className="bg-[#111827] fixed top-0 left-0 w-full z-50 ">
            <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-4 md:px-8 lg:px-12">

                <Link href="/" className="flex items-center" aria-label="Anasayfa">
                    <Image src="/MainLogo.png" alt="Avci Hukuk" width={45} height={45} priority />
                </Link>

                <span className="text-white text-sm font-medium md:hidden block">
          Avcı Hukuk & Danışmanlık
        </span>

                <button
                    className="md:hidden text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Mobil menüyü aç/kapat"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                         viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                              d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>

                <div className="hidden md:flex items-center space-x-20">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-white font-semibold hover:underline underline-offset-4 transition-all duration-150 ${
                                router.pathname === link.href ? "underline underline-offset-4" : ""
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center space-x-5">
                    <Link
                        href="https://www.instagram.com/avegeav/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram sayfası"
                    >
                        <Image src="/instalogo.png" alt="instagram" width={30} height={30} />
                    </Link>

                    <a href="mailto:cnrenss@gmail.com" aria-label="E-posta gönder">
                        <Image src="/maillogo.png" alt="mail" width={30} height={30} />
                    </a>
                </div>
            </div>

            {menuOpen && (
                <div className="md:hidden flex flex-col items-center bg-[#111827] px-4 py-4 space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`text-white font-medium text-lg ${
                                router.pathname === link.href ? "underline underline-offset-4" : ""
                            }`}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}

                    <div className="flex space-x-5 pt-3">
                        <Link
                            href="https://www.instagram.com/avegeav/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram sayfası"
                        >
                            <Image src="/instalogo.png" alt="instagram" width={30} height={30} />
                        </Link>
                        <a href="mailto:cnrenss@gmail.com" aria-label="E-posta gönder">
                            <Image src="/maillogo.png" alt="mail" width={30} height={30} />
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
