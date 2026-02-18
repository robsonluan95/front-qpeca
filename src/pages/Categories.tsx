import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Settings, Disc, Droplets, Battery, Wind, Wrench, Lightbulb, Shield, HelpCircle } from 'lucide-react';
import api from '../services/api';

interface Category {
    id: string;
    name: string;
}

const ICON_MAP: Record<string, any> = {
    'Motor': Settings,
    'Freios': Disc,
    'Suspensão': Droplets,
    'Elétrica': Battery,
    'Ar Condicionado': Wind,
    'Acessórios': Wrench,
    'Iluminação': Lightbulb,
    'Carroceria': Shield,
};

export const Categories: React.FC = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadCategories() {
            try {
                const response = await api.get('/categories');
                setCategories(response.data);
            } catch (err) {
                console.error('Erro ao carregar categorias:', err);
            } finally {
                setLoading(false);
            }
        }

        loadCategories();
    }, []);

    return (
        <div className="min-h-screen bg-[#fcfcfc]">
            <Header />

            <main className="container mx-auto py-20 px-4">
                <div className="mb-16 text-center">
                    <h1 className="text-5xl font-black text-slate-950 mb-4 tracking-tight">Categorias</h1>
                    <p className="text-slate-500 text-lg font-medium">Navegue por todas as sessões do nosso catálogo premium</p>
                </div>

                {loading ? (
                    <div className="text-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Buscando categorias...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {categories.map((cat) => {
                            const Icon = ICON_MAP[cat.name] || HelpCircle;
                            return (
                                <div
                                    key={cat.id}
                                    className="group bg-white border border-slate-100 p-10 rounded-[2.5rem] hover:border-orange-500/20 transition-all duration-500 cursor-pointer hover:shadow-[0_32px_64px_-15px_rgba(255,92,0,0.08)] active:scale-[0.98]"
                                >
                                    <div className="bg-orange-500/5 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-orange-600 group-hover:scale-110 transition-all duration-500 shadow-sm">
                                        <Icon className="w-10 h-10 text-orange-500 group-hover:text-white transition-colors duration-500" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-950 mb-3 group-hover:text-orange-600 transition-colors">{cat.name}</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="text-orange-600 text-xs font-black uppercase tracking-widest">Ver catálogo</span>
                                        <div className="h-1 w-0 bg-orange-600 transition-all duration-500 group-hover:w-8 rounded-full"></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="mt-20 bg-gradient-to-r from-orange-600 to-orange-400 rounded-3xl p-10 text-white text-center">
                    <h2 className="text-3xl font-bold mb-4">Não encontrou o que procurava?</h2>
                    <p className="mb-8 opacity-90 max-w-2xl mx-auto">
                        Nossa equipe de especialistas está pronta para ajudar você a encontrar qualquer peça para o seu veículo.
                    </p>
                    <button className="bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-colors shadow-xl">
                        Falar com um Especialista
                    </button>
                </div>
            </main>

            <Footer />
        </div>
    );
};
