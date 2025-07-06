import { useRef, useState } from "react";
import Link from "next/link";
import Head from "next/head";
import Navbar from "../components/navbar";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Footer from "@/components/footer";

const services = [
  {
    title: "Ceza Hukuku",
    icon: "/hizmettemplogo.png",
    text: "Lorem ipsum dolor sit amet consectetur. In amet purus et nunc eleifend arcu.",
  },
  {
    title: "Aile Hukuku",
    icon: "/hizmettemplogo.png",
    text: "Lorem ipsum dolor sit amet consectetur. In amet purus et nunc eleifend arcu.",
  },
  {
    title: "İcra Hukuku",
    icon: "/hizmettemplogo.png",
    text: "Lorem ipsum dolor sit amet consectetur. In amet purus et nunc eleifend arcu.",
  },
  {
    title: "Ticaret Hukuku",
    icon: "/hizmettemplogo.png",
    text: "Lorem ipsum dolor sit amet consectetur. In amet purus et nunc eleifend arcu.",
  },
  {
    title: "Emlak Hukuku",
    icon: "/hizmettemplogo.png",
    text: "Lorem ipsum dolor sit amet consectetur. In amet purus et nunc eleifend arcu.",
  },
];

// Adalet sözleri verisi
const quotes = [
  {
    id: 1,
    quote: "Adalet gücü bağımsız olmayan bir milletin, devlet halinde varlığı kabul olunamaz.",
    author: "Mustafa Kemal Atatürk",
    image: "/ataturk.png",
    position: "Türkiye Cumhuriyeti'nin Kurucusu"
  },
  {
    id: 2,
    quote: "Adalet, toplumun temel direğidir. Adalet olmadan hiçbir toplum ayakta kalamaz.",
    author: "Aristoteles",
    image: "/aristoteles.png",
    position: "Yunan Filozofu"
  },
  {
    id: 3,
    quote: "Adalet, herkesin hakkını almasıdır; merhamet, hakkı olandan fazlasını vermektir.",
    author: "İmam Gazali",
    image: "/imamgazali.png",
    position: "İslam Alimi ve Filozof"
  }
];

export default function Home() {
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scroll = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % quotes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
      <>
        <Head>
          <title>Avcı Hukuk & Danışmanlık </title>
          <meta name="description" content="Ana Sayfa" />
        </Head>

        <Navbar />

        {/* Hero Section */}
        <section className="bg-[#111827] text-white pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center md:justify-between gap-10">
            <div className="md:pl-40 flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-5">
              <h1 className="text-3xl md:text-4xl font-bold leading-snug">
                İletişime geçin, hukuki <br className="hidden md:inline" />
                gücünüz olalım.
              </h1>
              <Link
                  href="/contact"
                  className="bg-[#CA8A04] hover:bg-yellow-800 text-white font-semibold px-6 py-3 rounded-md transition duration-300"
              >
                İletişime Geç
              </Link>
            </div>

            <div className="flex-1 flex justify-center md:justify-end">
              <div className="w-[300px] h-[200px] md:w-[400px] md:h-[250px] bg-gray-300 rounded-md shadow-md md:mr-[60px]" />
            </div>
          </div>
        </section>

        {/* Hizmetlerimiz */}
        <section className="relative mt-10">




          {/* Hizmetlerimiz Başlığı */}
          <h2 className="text-center text-black text-[24px] sm:text-[30px] font-semibold mb-10">
            Hizmetlerimiz
          </h2>

          <div className="relative max-w-6xl mx-auto px-4">
            {/* Sol ok */}
            <button
                onClick={() => scroll(-300)}
                className="hidden md:flex absolute -left-10 top-1/2 -translate-y-1/2 z-10 bg-[#CA8A04] p-2 shadow rounded-full hover:bg-yellow-800 transition-colors duration-200"
            >
              <FaChevronLeft />
            </button>

            {/* Kartlar */}
            <div
                ref={scrollRef}
                className="flex gap-4 sm:gap-6 overflow-x-auto md:overflow-hidden scroll-smooth px-1 pb-4"
                style={{
                  scrollbarWidth: "thin",
                  scrollbarColor: "#CA8A04 #f3f4f6",
                }}
            >
              {services.map((service, idx) => (
                  <div
                      key={idx}
                      className="hover:scale-95 w-[240px] sm:w-[260px] h-[300px] sm:h-[327px] flex-shrink-0 border-2 border-black rounded-lg shadow bg-white/90 backdrop-blur-sm transition duration-300 ease-in-out hover:shadow-lg"
                  >
                    <div className="flex flex-col items-center pt-[30px] sm:pt-[40px]">
                      <img
                          src={service.icon}
                          alt="icon"
                          className="w-12 h-14 sm:w-14 sm:h-16 mb-3 sm:mb-4"
                      />
                      <h3 className="text-[#CA8A04] font-bold text-[20px] sm:text-[25px] text-center px-2">
                        {service.title}
                      </h3>
                    </div>
                    <div className="h-[2px] bg-black mt-[8px] sm:mt-[10px] mb-3 sm:mb-4"></div>
                    <p className="text-center px-3 sm:px-4 text-gray-700 leading-tight font-semibold text-[14px] sm:text-[16px]">
                      {service.text}
                    </p>
                  </div>
              ))}
            </div>

            {/* Sağ ok */}
            <button
                onClick={() => scroll(300)}
                className="hidden md:flex absolute -right-10 top-1/2 -translate-y-1/2 z-10 bg-[#CA8A04] p-2 shadow rounded-full hover:bg-yellow-800 transition-colors duration-200"
            >
              <FaChevronRight />
            </button>
          </div>

          {/* Mobil scroll  */}
          <div className="flex justify-center mt-4 md:hidden">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Kaydırın</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Özgeçmiş Bölümü */}
          <div className="mt-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-bold text-black mb-8 text-[30px] text-center">Özgeçmiş</h3>

            <div className="bg-white/90 backdrop-blur-sm border-2 border-black rounded-lg shadow-lg p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#CA8A04] rounded-tl-lg"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#CA8A04] rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#CA8A04] rounded-bl-lg"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#CA8A04] rounded-br-lg"></div>

              <div className="flex flex-col lg:flex-row items-start gap-8">
                <div className="flex-shrink-0 w-full lg:w-auto flex flex-col items-center lg:items-start">
                  <div className="relative">
                    <img
                        src="/avegeav.png"
                        alt="Avukat"
                        className="w-[280px] h-auto rounded-lg shadow-lg border-2 border-gray-200"
                    />

                    <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[#CA8A04]"></div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-[#CA8A04]"></div>
                    <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[#CA8A04]"></div>
                    <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[#CA8A04]"></div>
                  </div>

                  <div className="mt-4 text-center lg:text-left">
                    <h4 className="text-[#CA8A04] font-bold text-xl mb-2">Av. Egemen Avcı</h4>
                    <p className="text-gray-700 font-medium text-sm leading-relaxed max-w-[280px]">
                      Bursa Barosu İnegöl Temsilcisi<br />
                      15+ Yıl Deneyim<br />
                      info@avcihukuk.av.tr
                    </p>
                  </div>
                </div>

                <div className="hidden lg:block w-px h-full bg-gradient-to-b from-transparent via-gray-400 to-transparent mx-4"></div>
                <div className="lg:hidden w-full h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent my-4"></div>

                {/* Açıklama  */}
                <div className="flex-1">
                  <div className="bg-gray-50/80 backdrop-blur-sm p-6 rounded-lg border border-gray-200 relative">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-[#CA8A04] rounded-b-full"></div>

                    <div className="pt-2">
                      <p className="text-gray-800 text-base text-justify leading-relaxed mb-4">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed do eiusmod
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                        quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat.
                      </p>

                      <p className="text-gray-800 text-base text-justify leading-relaxed mb-4">
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
                        eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                        sunt in culpa qui officia deserunt mollit anim id est laborum.
                      </p>

                      <p className="text-gray-800 text-base text-justify leading-relaxed mb-4">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                        doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                        veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                      </p>

                      <p className="text-gray-800 text-base text-justify leading-relaxed">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                        doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
                        veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                      </p>
                    </div>

                    <div className="absolute bottom-0 right-6 w-12 h-1 bg-[#CA8A04] rounded-t-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>
        {/* Ne dediler*/}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-black text-[30px] font-semibold mb-12">Ne Dediler?</h2>
            <div className="bg-white rounded-2xl shadow-lg border-2 border-black overflow-hidden">
              <div className="flex flex-col lg:flex-row min-h-[300px]">
                <div className="lg:w-1/4 bg-white flex items-center justify-center p-8">
                  <div className="text-black text-center">
                    <div className="mb-4">
                      <img
                          src="/saylogo.png"
                          alt="Ne Dediler?"
                          className="w-[280px] h-auto"
                      />
                    </div>
                    <h3 className="text-xl font-bold">Avcı</h3>
                    <p className="text-sm opacity-90">Hukuk & Danışmanlık</p>
                  </div>
                </div>

                <div className="lg:w-3/4 p-8 lg:p-12 flex items-center relative">
                  <button
                      onClick={prevSlide}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-[#CA8A04] text-white p-2 rounded-full hover:bg-yellow-800 transition-colors duration-200 opacity-70 hover:opacity-100"
                  >
                    <FaChevronLeft size={16} />
                  </button>
                  <button
                      onClick={nextSlide}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-[#CA8A04] text-white p-2 rounded-full hover:bg-yellow-800 transition-colors duration-200 opacity-70 hover:opacity-100"
                  >
                    <FaChevronRight size={16} />
                  </button>

                  <div className="w-full text-center">
                    <div className="flex items-center justify-center mb-6">
                      <div className="relative">
                        <img
                            src={quotes[currentIndex].image}
                            alt={quotes[currentIndex].author}
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-[#CA8A04] shadow-lg object-cover"
                        />
                      </div>
                    </div>
                    <blockquote className="text-gray-800 text-lg lg:text-xl italic leading-relaxed mb-6 max-w-2xl mx-auto">
                      &ldquo;{quotes[currentIndex].quote}&rdquo;
                    </blockquote>

                    <div className="text-center">
                      <h4 className="text-[#CA8A04] font-bold text-lg">
                        {quotes[currentIndex].author}
                      </h4>
                      <p className="text-gray-600 text-sm">
                        {quotes[currentIndex].position}
                      </p>
                    </div>
                    <div className="flex justify-center mt-6 space-x-2">
                      {quotes.map((_, index) => (
                          <button
                              key={index}
                              onClick={() => goToSlide(index)}
                              className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                                  index === currentIndex
                                      ? 'bg-[#CA8A04]'
                                      : 'bg-gray-300 hover:bg-gray-400'
                              }`}
                          />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer/>
      </>
  );
}
