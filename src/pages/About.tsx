import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const About: React.FC = () => {
    return (
        <div className="min-h-screen bg-bg-primary">
            <Header />

            <main className="container max-w-4xl mx-auto py-16 px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6">
                        Sobre o <span className="text-orange-500">Q-Peca</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Conectando donos de veículos às melhores peças e preços do mercado brasileiro.
                    </p>
                </div>

                <section className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl space-y-12">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-100 mb-4">Nossa Missão</h2>
                            <p className="text-slate-400 leading-relaxed">
                                O Q-Peca nasceu da necessidade de transparência no mercado de reposição automotiva.
                                Nossa plataforma centraliza o inventário das maiores lojas de peças, permitindo que você
                                encontre exatamente o que seu carro precisa, pelo menor preço disponível.
                            </p>
                        </div>
                        <div className="bg-orange-600/10 rounded-2xl p-6 flex justify-center">
                            <ShieldCheck className="w-32 h-32 text-orange-500" />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="space-y-4">
                            <div className="bg-orange-500/10 w-12 h-12 rounded-xl flex items-center justify-center">
                                <Zap className="w-6 h-6 text-orange-500" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-100">Velocidade</h3>
                            <p className="text-slate-400 text-sm">
                                Encontre o código da peça e os preços em segundos, sem precisar ligar para dezenas de lojas.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-orange-500/10 w-12 h-12 rounded-xl flex items-center justify-center">
                                <CheckCircle2 className="w-6 h-6 text-orange-500" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-100">Confiança</h3>
                            <p className="text-slate-400 text-sm">
                                Trabalhamos apenas com parceiros verificados e peças de procedência garantida.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-orange-500/10 w-12 h-12 rounded-xl flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6 text-orange-500" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-100">Segurança</h3>
                            <p className="text-slate-400 text-sm">
                                Seus dados e transações são protegidos com tecnologia de ponta.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="mt-20">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-slate-100">Nossa Estrutura</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {['Escritório em SP', 'Hub de Distribuição', 'Time de Suporte', 'Engenharia de Software'].map((item) => (
                            <div key={item} className="bg-bg-secondary border border-slate-800 p-6 rounded-2xl text-center">
                                <p className="text-slate-100 font-semibold">{item}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};
