import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Navbar from "../components/navbar";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Form data:", formData);
        alert("Mesajınız gönderildi! En kısa sürede size dönüş yapacağız.");
        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: ""
        });
    };

    return (
        <>
            <Head>
                <title>İletişim - Avcı Hukuk & Danışmanlık</title>
                <meta name="description" content="Avcı Hukuk & Danışmanlık ile iletişime geçin" />
            </Head>

            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br bg-[#111827] text-white pt-20 pb-16">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        İletişim
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Hukuki sorunlarınız için bizimle iletişime geçin
                    </p>
                </div>
            </section>

            {/* Ana İçerik */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/*İletişim Bilgileri */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-800 mb-6">İletişim Bilgileri</h2>
                                <p className="text-gray-600 mb-8">
                                    Hukuki danışmanlık için bizimle iletişime geçebilirsiniz.
                                    Size en kısa sürede dönüş yapacağız.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                    <FaPhone className="text-2xl text-[#CA8A04]" />
                                    <div>
                                        <h3 className="font-semibold text-gray-800">Telefon</h3>
                                        <p className="text-gray-600">+90 555 169 16 16</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                    <FaEnvelope className="text-2xl text-[#CA8A04]" />
                                    <div>
                                        <h3 className="font-semibold text-gray-800">E-posta</h3>
                                        <p className="text-gray-600">info@avcihukuk.av.tr</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                    <FaMapMarkerAlt className="text-2xl text-[#CA8A04]" />
                                    <div>
                                        <h3 className="font-semibold text-gray-800">Adres</h3>
                                        <p className="text-gray-600">Kemalpaşa Mah.
                                            Adnan Menderes Blv.
                                            No:38/2 İnegöl, Bursa</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                                    <FaClock className="text-2xl text-[#CA8A04]" />
                                    <div>
                                        <h3 className="font-semibold text-gray-800">Çalışma Saatleri</h3>
                                        <p className="text-gray-600">Pazartesi - Cuma: 09:00 - 18:00</p>
                                    </div>
                                </div>
                            </div>

                            {/* Sosyal Medya */}
                            <div className="pt-6">
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Sosyal Medya</h3>
                                <div className="flex space-x-4">
                                    <a
                                        href="https://www.instagram.com/avegeav/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center space-x-2 text-[#CA8A04] hover:text-yellow-600 transition-colors"
                                    >
                                        <FaInstagram className="text-2xl" />
                                        <span>Instagram</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Sağ taraf - İletişim Formu */}
                        <div className="bg-gray-50 p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Mesaj Gönder</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                            Ad Soyad *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className=" text-gray-700 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                            E-posta *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className=" text-gray-700 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                        Telefon
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className=" text-gray-700 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                        Konu *
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="text-gray-700 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                        Mesajınız *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        className="text-gray-700 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-[#CA8A04] to-yellow-600 hover:from-yellow-600 hover:to-[#CA8A04] text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                                >
                                    Mesaj Gönder
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Harita Bölümü */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Konum</h2>
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                            <div className="text-center">
                                <FaMapMarkerAlt className="text-6xl text-[#CA8A04] mx-auto mb-4" />
                                <p className="text-gray-600">Harita burada görüntülenecek</p>
                                <p className="text-sm text-gray-500 mt-2">İnegöl, Bursa</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*  İletişim */}
            <section className="py-16 bg-gradient-to-r from-[#111827] to-[#1f2937] text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6">Acil Hukuki Destek Mi Arıyorsunuz?</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Hemen arayın, size yardımcı olalım.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">

                        <a
                            href="https://wa.me/+905551691616"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center space-x-2"
                        >
                            <FaWhatsapp />
                            <span>WhatsApp</span>
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
