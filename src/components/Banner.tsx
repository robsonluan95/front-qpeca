import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BannerItem {
    id: number;
    title: string;
    description: string;
    image: string; // URL da imagem ou cor de fundo para exemplo
    buttonText: string;
    link: string;
}

const bannerData: BannerItem[] = [
    {
        id: 1,
        title: "Promoção de Óleo Motor",
        description: "Descontos de até 20% em toda a linha de óleos sintéticos.",
        image: "https://images.unsplash.com/photo-1635773175888-00569137021e?q=80&w=2532&auto=format&fit=crop", // Exemplo
        buttonText: "Confira Oferta",
        link: "#"
    },
    {
        id: 2,
        title: "Pneus em Oferta",
        description: "Compre 4 pneus e ganhe alinhamento e balanceamento grátis.",
        image: "https://images.unsplash.com/photo-1578844251758-2f71da645217?q=80&w=2671&auto=format&fit=crop",
        buttonText: "Ver Modelos",
        link: "#"
    },
    {
        id: 3,
        title: "Baterias Automotivas",
        description: "Toda a linha com instalação gratuita na loja parceira.",
        image: "https://images.unsplash.com/photo-1628522338072-50d4ca18c7c9?q=80&w=2670&auto=format&fit=crop",
        buttonText: "Saiba Mais",
        link: "#"
    }
];

export function Banner() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev === bannerData.length - 1 ? 0 : prev + 1));
        }, 5000); // Muda a cada 5 segundos

        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? bannerData.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === bannerData.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-2xl shadow-xl group">
            {/* Slides */}
            <div
                className="flex transition-transform duration-500 ease-out h-full"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {bannerData.map((item) => (
                    <div
                        key={item.id}
                        className="w-full flex-shrink-0 h-full relative"
                    >
                        {/* Background Image with Overlay */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url(${item.image})` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-slate-100/95 via-slate-100/70 to-transparent"></div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 max-w-2xl text-slate-900">
                            <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-sm">{item.title}</h2>
                            <p className="text-lg md:text-xl text-slate-700 mb-8 font-medium">{item.description}</p>
                            <a
                                href={item.link}
                                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors w-fit shadow-lg hover:shadow-orange-500/20"
                            >
                                {item.buttonText}
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {/* Left Arrow */}
            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-4 -translate-y-1/2 bg-slate-100/50 hover:bg-slate-100/80 text-slate-800 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronLeft size={24} />
            </button>

            {/* Right Arrow */}
            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-4 -translate-y-1/2 bg-slate-100/50 hover:bg-slate-100/80 text-slate-800 p-2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <ChevronRight size={24} />
            </button>

            {/* Dots Navigation */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {bannerData.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-orange-500 w-8' : 'bg-slate-300 hover:bg-orange-300'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
