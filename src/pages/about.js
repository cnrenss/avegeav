import Head from "next/head";
import Link from "next/link";
import Navbar from "../components/navbar";
import { FaScale, FaGavel, FaShieldAlt, FaHandshake, FaHome, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function About() {
    return (
        <>
            <Head>
                <title>Hakkımızda - Avcı Hukuk & Danışmanlık</title>
                <meta name="description" content="Avcı Hukuk & Danışmanlık hakkında detaylı bilgi" />
            </Head>

            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br bg-[#111827] text-white pt-20 pb-16">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Hakkımızda
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        15+ yıllık deneyimimizle hukuki sorunlarınızın çözümünde yanınızdayız
                    </p>
                </div>
            </section>

            {/* Ana İçerik */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#CA8A04] to-yellow-600 rounded-2xl transform rotate-6"></div>
                            <img
                                src="/avegeav.png"
                                alt="Avukat Egemen Avcı"
                                className="relative w-full h-auto rounded-2xl shadow-2xl border-4 border-white"
                            />
                        </div>

                        <div className="">
                            <h2 className="text-3xl font-bold text-gray-800 ">
                                Av. Egemen Avcı
                            </h2>
                            <p className="text-[#CA8A04] font-semibold"> Kurucu </p>
                            <p className="text-gray-600 leading-relaxed mt-5">
                                Bursa Barosu İnegöl Temsilcisi olarak görev yapmakta olup, özellikle ceza hukuku,
                                aile hukuku ve ticaret hukuku alanlarında uzmanlaşmış bulunmaktayım.
                            </p>
                            <p className="text-gray-600 leading-relaxed mt-5">
                                Hukuk alanında 15 yılı aşkın deneyimimle müvekkillerimin haklarını korumak için çalışıyorum.
                                Adaletin tecelli etmesi için her zaman en iyisini yapmaya odaklanarak,
                                müvekkillerimle güven temelinde uzun süreli ilişkiler kurmayı hedefliyorum.
                            </p>
                            <div className="flex flex-wrap gap-3 mt-5">
                                <span className="bg-[#CA8A04] text-white px-4 py-2 rounded-full text-sm font-medium">Ceza Hukuku</span>
                                <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium">Aile Hukuku</span>
                                <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium">İcra Hukuku</span>
                                <span className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium">Ticaret Hukuku</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Misyon ve Vizyon */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Misyonumuz</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Müvekkillerimizin hukuki haklarını en iyi şekilde korumak ve savunmak için
                                profesyonel, etik ve güvenilir hukuki hizmet sunmak.
                            </p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">Vizyonumuz</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Hukuki alanda güvenilir, saygın ve tercih edilen bir hukuk bürosu olarak
                                toplumda adaletin tecelli etmesine katkıda bulunmak.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* İletişim Bilgileri */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">İletişim Bilgileri</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6 bg-gray-50 rounded-xl">
                            <FaPhone className="text-3xl text-[#CA8A04] mx-auto mb-4" />
                            <h3 className="text-xl text-gray-600 font-semibold mb-2">Telefon</h3>
                            <p className="text-gray-600">+90 555 169 16 16</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 rounded-xl">
                            <FaEnvelope className="text-3xl text-[#CA8A04] mx-auto mb-4" />
                            <h3 className="text-xl text-gray-600 font-semibold mb-2">E-posta</h3>
                            <p className="text-gray-600">info@avcihukuk.av.tr</p>
                        </div>
                        <div className="text-center p-6 bg-gray-50 rounded-xl">
                            <FaMapMarkerAlt className="text-3xl text-[#CA8A04] mx-auto mb-4" />
                            <h3 className="text-xl text-gray-600 font-semibold mb-2">Adres</h3>
                            <p className="text-gray-600">Kemalpaşa Mah.
                                Adnan Menderes Blv.
                                No:38/2 İnegöl, Bursa</p>
                        </div>
                    </div>
                </div>
            </section>

            {/*iletişim*/}
            <section className="py-16 bg-gradient-to-r from-[#111827] to-[#1f2937] text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6">Hukuki Desteğe Mi İhtiyacınız Var?</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        Uzman kadromuzla size en iyi hukuki hizmeti sunmaya hazırız.
                    </p>
                    <Link
                        href="/contact"
                        className="bg-gradient-to-r from-[#CA8A04] to-yellow-600 hover:from-yellow-600 hover:to-[#CA8A04] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                    >
                        İletişime Geç
                    </Link>
                </div>
            </section>
        </>
    );
}
