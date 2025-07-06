import React from 'react';
import Link from 'next/link';

import { Mail, Phone, MapPin, ExternalLink, Home, Users, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 justify-items-start md:justify-items-center">

                    {/* İletişim Bilgileri */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-white mb-6">
                            İletişim Bilgileri
                        </h3>

                        <div className="flex items-start space-x-3">
                            <Mail className="w-5 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-gray-300 text-sm">
                                    info@avcihukuk.av.tr
                                </p>

                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <Phone className="w-5 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-gray-300 text-sm">
                                    +90 555 169 16 16
                                </p>

                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <MapPin className="w-5 h-5 text-gray-300 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-gray-300 text-sm">
                                    Kemalpaşa Mah.
                                    Adnan Menderes Blv.
                                    No:38/2
                                </p>
                                <p className="text-gray-300 text-sm">
                                    İnegöl / Bursa
                                </p>

                            </div>
                        </div>
                    </div>

                    {/* Faydalı Bağlantılar */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white mb-6">
                            Faydalı Bağlantılar
                        </h3>
                        <ul className="space-y-3">

                            <li>
                                <Link
                                    href="https://www.barobirlik.org.tr/"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    <span>Türkiye Barolar Birliği</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="https://bursabarosu.org.tr/tr/"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    <span>Bursa Barosu</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="https://inegol.adalet.gov.tr/"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    <span>İnegöl Adalet Sarayı</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="https://www.turkiye.gov.tr/"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    <span>E-Devlet</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Sağ Sütun - Hızlı Erişim */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white mb-6">
                            Hızlı Erişim
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <Link
                                    href="#"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2"
                                >
                                    <Home className="w-4 h-4" />
                                    <span>Ana Sayfa</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2"
                                >
                                    <Users className="w-4 h-4" />
                                    <span>Hakkımızda</span>
                                </Link>
                            </li>
                            <li>
                                <Link

                                    href="/contact"
                                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center space-x-2"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    <span>İletişim</span>
                                </Link
                                >
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
