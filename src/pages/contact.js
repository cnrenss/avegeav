import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import Navbar from "../components/navbar";
import { FaSpinner } from "react-icons/fa";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const phoneRef = useRef(null);
    const subjectRef = useRef(null);
    const messageRef = useRef(null);

    useEffect(() => {
        const setTurkishValidation = () => {
            const refs = [
                { ref: nameRef, message: 'Lütfen ad ve soyadınızı giriniz.' },
                { ref: emailRef, message: 'Lütfen e-posta adresinizi giriniz.', emailMessage: 'Lütfen geçerli bir e-posta adresi giriniz.' },
                { ref: phoneRef, message: 'Lütfen telefon numaranızı giriniz.' },
                { ref: subjectRef, message: 'Lütfen konu başlığı yazınız.' },
                { ref: messageRef, message: 'Lütfen mesajınızı yazınız.' }
            ];

            refs.forEach(({ ref, message, emailMessage }) => {
                if (ref.current) {
                    ref.current.addEventListener('invalid', function(e) {
                        e.preventDefault();

                        if (this.validity.valueMissing) {
                            this.setCustomValidity(message);
                        } else if (this.validity.typeMismatch && emailMessage) {
                            this.setCustomValidity(emailMessage);
                        }
                    });

                    ref.current.addEventListener('input', function() {
                        this.setCustomValidity('');
                    });
                }
            });
        };

        setTurkishValidation();
    }, []);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Lütfen ad ve soyadınızı giriniz.';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Lütfen e-posta adresinizi giriniz.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Lütfen geçerli bir e-posta adresi giriniz.';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Lütfen telefon numaranızı giriniz.';
        } else if (formData.phone.length < 9) {
            newErrors.phone = 'Lütfen geçerli bir telefon numarası giriniz.';
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'Lütfen konu başlığı yazınız.';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Lütfen mesajınızı yazınız.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'phone') {
            // Sadece rakam ve boşluk kabul et
            let phoneValue = value.replace(/[^0-9\s]/g, '');

            // Maksimum 9 karakter (05 hariç)
            if (phoneValue.length > 9) {
                phoneValue = phoneValue.substring(0, 9);
            }

            setFormData({
                ...formData,
                phone: phoneValue
            });
        } else {
            setFormData({
                ...formData,
                [name]: value
            });
        }

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        const phoneWithPrefix = formData.phone ? "05" + formData.phone : "";

        const submitData = {
            ...formData,
            phone: phoneWithPrefix
        };

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(submitData),
            });

            const result = await response.json();

            if (response.ok) {
                alert("Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.");
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                });
                setErrors({});
            } else {
                alert(result.message || 'Bir hata oluştu');
            }
        } catch (error) {
            console.error('Form gönderme hatası:', error);
            alert("Bağlantı hatası. Lütfen tekrar deneyin.");
        } finally {
            setIsSubmitting(false);
        }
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
                        {/* İletişim Bilgileri */}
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
                                        <p className="text-gray-600">Kemalpaşa Mah. Adnan Menderes Blv. No:38/2 İnegöl, Bursa</p>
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

                        {/* İletişim Formu */}
                        <div className="bg-gray-50 p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Mesaj Gönder</h2>
                            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                            Ad Soyad *
                                        </label>
                                        <input
                                            ref={nameRef}
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            className={`text-gray-700 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent disabled:opacity-50 ${
                                                errors.name ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                        />
                                        {errors.name && (
                                            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                            E-posta *
                                        </label>
                                        <input
                                            ref={emailRef}
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            className={`text-gray-700 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent disabled:opacity-50 ${
                                                errors.email ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                        />
                                        {errors.email && (
                                            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                        Telefon *
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-3 text-gray-700 font-medium bg-gray-200 px-2 py-1 rounded text-sm border-r border-gray-300">
                                            05
                                        </span>
                                        <input
                                            ref={phoneRef}
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            disabled={isSubmitting}
                                            placeholder="XX XXX XX XX"
                                            className={`text-gray-700 w-full pl-14 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent disabled:opacity-50 ${
                                                errors.phone ? 'border-red-500' : 'border-gray-300'
                                            }`}
                                        />
                                    </div>
                                    {errors.phone && (
                                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                                        Konu *
                                    </label>
                                    <input
                                        ref={subjectRef}
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        className={`text-gray-700 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent disabled:opacity-50 ${
                                            errors.subject ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    />
                                    {errors.subject && (
                                        <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                        Mesajınız *
                                    </label>
                                    <textarea
                                        ref={messageRef}
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        disabled={isSubmitting}
                                        rows="5"
                                        className={`text-gray-700 w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#CA8A04] focus:border-transparent resize-none disabled:opacity-50 ${
                                            errors.message ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    ></textarea>
                                    {errors.message && (
                                        <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-gradient-to-r from-[#CA8A04] to-yellow-600 hover:from-yellow-600 hover:to-[#CA8A04] text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <FaSpinner className="animate-spin mr-2" />
                                            Gönderiliyor...
                                        </>
                                    ) : (
                                        'Mesaj Gönder'
                                    )}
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
                        <div className="h-96 rounded-lg overflow-hidden">
                            <iframe
                                src="https://maps.google.com/maps?q=40.07363758314478,29.506531654933518+(Avcı+Hukuk+%26+Danışmanlık+-+Google+Haritalar)&z=16&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Avcı Hukuk & Danışmanlık Konum"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>

            {/*  Footer yan sanayi */}
            <section className="py-16 bg-gradient-to-r from-[#111827] to-[#1f2937] text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-6">Acil Hukuki Destek Mi Arıyorsunuz?</h2>
                    <p className="text-xl mb-8 text-gray-300">
                        İletişime Geçin, size yardımcı olalım.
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
