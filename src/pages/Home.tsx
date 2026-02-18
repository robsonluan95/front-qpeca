import { useState, useEffect } from 'react';
import { Search, PackageOpen, LayoutGrid, List } from "lucide-react";
import api from '../services/api';
import { Header } from '../components/Header';
import { PartCard } from '../components/PartCard';
import { Banner } from '../components/Banner';
import { Footer } from '../components/Footer';

// Tipagem baseada no retorno da API
interface Part {
    id: string;
    name: string;
    partNumber: string | null;
    description: string | null;
    category: { name: string };
    applications: {
        vehicle: { make: string; model: string; yearStart: number; yearEnd: number | null };
        notes: string | null;
    }[];
    prices: {
        value: string;
        url: string;
        store: { name: string };
    }[];
}

export function Home() {
    const [query, setQuery] = useState('');
    const [parts, setParts] = useState<Part[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Função para buscar peças
    async function handleSearch(e?: React.FormEvent) {
        if (e) e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await api.get(`/parts${query ? `?q=${query}` : ''}`);
            setParts(response.data);
        } catch (err) {
            console.error("Erro ao buscar peças:", err);
            setError("Não foi possível carregar as peças no momento.");
        } finally {
            setLoading(false);
        }
    }

    // Carregar peças iniciais ao montar a tela
    useEffect(() => {
        handleSearch();
    }, []);

    return (
        <div className="min-h-screen bg-[#fcfcfc] text-slate-950 font-sans selection:bg-orange-500 selection:text-white">
            <Header />

            {/* Hero Section - Search Area */}
            <section className="relative pt-24 pb-32 overflow-hidden bg-white">
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#fcfcfc] to-transparent"></div>

                <div className="container relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 mb-8 animate-fade-in">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Mercado de Peças em Tempo Real</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-slate-950 mb-8 leading-[1.1] tracking-tight">
                        Encontre a peça <span className="text-orange-600 italic">exata</span> <br />
                        para o seu veículo.
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg text-slate-500 font-medium mb-12">
                        O maior portal de compatibilidade do Brasil. Compare preços em dezenas de lojas e garanta a peça certa agora.
                    </p>

                    <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative group">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                            <Search className="h-6 w-6 text-slate-300 group-focus-within:text-orange-500 group-focus-within:rotate-12 transition-all duration-300" />
                        </div>
                        <input
                            type="text"
                            placeholder="Qual peça você procura? (ex: Pastilha de Freio, Alternador...)"
                            className="w-full pl-16 pr-40 py-6 bg-white border border-slate-100 rounded-[2.5rem] text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500/50 transition-all text-lg font-bold shadow-[0_20px_50px_rgba(0,0,0,0.04)]"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="absolute right-3 top-3 bottom-3 bg-slate-950 hover:bg-orange-600 text-white px-8 rounded-[2rem] font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-xl active:scale-[0.98]"
                        >
                            Pesquisar
                        </button>
                    </form>
                </div>
            </section>

            {/* Banner / Promotion Section */}
            <section className="container -mt-16 relative z-20">
                <div className="p-2 bg-white rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] border border-slate-50">
                    <Banner />
                </div>
            </section>

            {/* Results Section */}
            <main className="container py-24">
                <div className="flex flex-col gap-16 mt-12">
                    <section>
                        <div className="flex items-end justify-between mb-12 border-b border-slate-100 pb-8">
                            <div>
                                <h2 className="text-3xl font-black text-slate-950 flex items-center gap-3">
                                    <PackageOpen className="w-8 h-8 text-orange-500" />
                                    {query ? 'Resultados da Busca' : 'Peças em Destaque'}
                                    <span className="ml-2 text-sm font-black bg-slate-100 text-slate-400 py-1 px-3 rounded-full border border-slate-200 uppercase">
                                        {parts.length}
                                    </span>
                                </h2>
                                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-2">
                                    {query ? `Mostrando ofertas para "${query}"` : 'As ofertas mais buscadas hoje'}
                                </p>
                            </div>

                            <div className="hidden sm:flex items-center gap-1 bg-slate-50 border border-slate-200 p-1.5 rounded-2xl">
                                <button className="p-2 bg-white text-orange-600 rounded-xl shadow-sm"><LayoutGrid size={18} /></button>
                                <button className="p-2 text-slate-400 hover:text-slate-600 rounded-xl"><List size={18} /></button>
                            </div>
                        </div>

                        {loading ? (
                            <div className="text-center py-32 bg-white rounded-[3rem] border border-slate-100 border-dashed">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-6"></div>
                                <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px]">Sincronizando mercado...</p>
                            </div>
                        ) : error ? (
                            <div className="text-center py-20 bg-red-50 rounded-[3rem] border border-red-100 p-8">
                                <p className="text-red-500 font-bold">{error}</p>
                                <button onClick={() => window.location.reload()} className="mt-4 text-sm font-black uppercase tracking-widest bg-red-100 text-red-600 px-6 py-2 rounded-full">Tentar novamente</button>
                            </div>
                        ) : parts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                {parts.map((part) => (
                                    <PartCard key={part.id} part={part} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white border border-slate-100 rounded-[3rem] p-32 text-center shadow-sm">
                                <div className="bg-slate-50 inline-flex p-8 rounded-full mb-8 text-slate-200">
                                    <PackageOpen size={48} />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-2">Nenhuma peça encontrada</h3>
                                <p className="text-slate-400 font-medium max-w-sm mx-auto">
                                    Tente buscar por termos mais simples ou confira a grafia.
                                </p>
                            </div>
                        )}
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}
