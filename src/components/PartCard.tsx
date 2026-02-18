import { ShoppingCart, CheckCircle2 } from "lucide-react";

interface PartProps {
    part: {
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
    };
}

export function PartCard({ part }: PartProps) {
    return (
        <div className="group bg-white rounded-[2rem] border border-slate-100 overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:shadow-[0_32px_64px_-15px_rgba(255,92,0,0.1)] flex flex-col h-full">
            <div className="p-8 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex-1">
                        <span className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100/50 block w-fit mb-3">
                            {part.category.name}
                        </span>
                        <h3 className="text-2xl font-black text-slate-950 leading-tight group-hover:text-orange-600 transition-colors duration-300">
                            {part.name}
                        </h3>
                        <p className="text-slate-400 text-xs mt-2 font-bold tracking-wider uppercase">Cód: {part.partNumber || 'N/A'}</p>
                    </div>
                </div>

                <div className="space-y-6 flex-1">
                    <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50">
                        <h4 className="text-xs font-black text-slate-400 mb-3 flex items-center gap-2 uppercase tracking-widest">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                            Compatibilidade
                        </h4>
                        <ul className="text-sm text-slate-600 space-y-2">
                            {part.applications.slice(0, 2).map((app, index) => (
                                <li key={index} className="flex flex-col">
                                    <span className="text-slate-900 font-bold leading-tight">
                                        {app.vehicle.make} {app.vehicle.model}
                                    </span>
                                    <span className="text-[11px] text-slate-400 font-medium">({app.vehicle.yearStart} - {app.vehicle.yearEnd || 'Atual'})</span>
                                </li>
                            ))}
                            {part.applications.length > 2 && (
                                <li className="text-[11px] text-orange-600 font-black uppercase tracking-tighter">
                                    + {part.applications.length - 2} outros modelos
                                </li>
                            )}
                        </ul>
                    </div>

                    <div className="flex flex-col gap-3 pt-4">
                        {part.prices.length > 0 ? (
                            part.prices.slice(0, 1).map((price, idx) => (
                                <a
                                    key={idx}
                                    href={price.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="relative overflow-hidden flex items-center justify-between p-5 rounded-2xl bg-slate-950 hover:bg-orange-600 transition-all duration-300 group/btn shadow-xl shadow-slate-950/20 active:scale-[0.98]"
                                >
                                    <div className="flex flex-col z-10">
                                        <span className="text-[10px] text-slate-400 group-hover/btn:text-orange-100 font-black uppercase tracking-widest transition-colors">Menor Preço em {price.store.name}</span>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-xs text-orange-500 group-hover/btn:text-white font-black transition-colors">R$</span>
                                            <span className="text-2xl font-black text-white leading-none">
                                                {Number(price.value).toFixed(2).split('.')[0]}
                                                <span className="text-sm opacity-60">,{Number(price.value).toFixed(2).split('.')[1]}</span>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="bg-white/10 p-2.5 rounded-xl text-white group-hover/btn:rotate-12 transition-all duration-300 z-10 shadow-inner">
                                        <ShoppingCart className="w-6 h-6" />
                                    </div>
                                    {/* Glass reflection effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                                </a>
                            ))
                        ) : (
                            <div className="flex items-center justify-center p-4 rounded-2xl bg-slate-100 border border-slate-200 border-dashed text-slate-400 text-xs font-black uppercase tracking-widest">
                                Indisponível
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
