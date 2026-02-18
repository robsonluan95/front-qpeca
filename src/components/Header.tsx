import { CarFront, LogOut, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../services/auth";

export function Header() {
    const navigate = useNavigate();
    const isAuthenticated = authService.isAuthenticated();
    const user = authService.getCurrentUser();
    const isAdminUser = authService.isAdmin();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    return (
        <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md py-5 sticky top-0 z-[100] shadow-sm">
            <div className="container flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-orange-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-orange-500/20">
                        <CarFront className="h-6 w-6 text-white" />
                    </div>
                    <h1 className="text-2xl font-black tracking-tighter text-slate-950">
                        Q-PECA<span className="text-orange-600">.</span>
                    </h1>
                </Link>

                <nav className="hidden md:flex gap-10 text-slate-500 font-black uppercase tracking-widest text-[10px] items-center">
                    <Link to="/" className="hover:text-orange-600 transition-colors">Início</Link>
                    <Link to="/categories" className="hover:text-orange-600 transition-colors">Categorias</Link>
                    <Link to="/about" className="hover:text-orange-600 transition-colors">Sobre</Link>
                    {isAdminUser && (
                        <Link to="/dashboard" className="text-orange-600 hover:text-orange-700 transition-colors bg-orange-50 px-3 py-1 rounded-lg border border-orange-100">Painel ADM</Link>
                    )}
                </nav>

                <div className="flex items-center gap-6">
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl">
                                <User className="h-4 w-4 text-slate-400" />
                                <span className="text-xs font-black text-slate-950 uppercase tracking-tight">{user?.name}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                title="Sair"
                            >
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-8">
                            <Link
                                to="/signup"
                                className="text-slate-500 hover:text-orange-600 font-black uppercase tracking-widest text-[10px] transition-all"
                            >
                                Criar Conta
                            </Link>
                            <Link
                                to="/login"
                                className="bg-slate-950 hover:bg-orange-600 text-white px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all shadow-xl shadow-slate-950/10 active:scale-[0.98]"
                            >
                                Entrar
                            </Link>
                        </div>
                    )
                    }
                </div>
            </div>
        </header>
    );
}
