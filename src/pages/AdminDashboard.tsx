import React, { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import api from '../services/api';
import { Plus, Trash2, Package, Layers, X } from 'lucide-react';

interface Category {
    id: string;
    name: string;
}

interface Part {
    id: string;
    name: string;
    partNumber: string;
    category: { name: string };
}

export const AdminDashboard: React.FC = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [parts, setParts] = useState<Part[]>([]);
    const [newCategory, setNewCategory] = useState('');
    const [loading, setLoading] = useState(true);
    const [showPartModal, setShowPartModal] = useState(false);

    // Form de Peça
    const [name, setName] = useState('');
    const [partNumber, setPartNumber] = useState('');
    const [description, setDescription] = useState('');
    const [categoryId, setCategoryId] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        setLoading(true);
        try {
            const [catRes, partRes] = await Promise.all([
                api.get('/categories'),
                api.get('/parts')
            ]);
            setCategories(catRes.data);
            setParts(partRes.data);
        } catch (err) {
            console.error('Erro ao carregar dados:', err);
        } finally {
            setLoading(false);
        }
    }

    async function handleCreateCategory(e: React.FormEvent) {
        e.preventDefault();
        if (!newCategory) return;

        try {
            await api.post('/category', { name: newCategory });
            setNewCategory('');
            loadData();
        } catch (err) {
            alert('Erro ao criar categoria');
        }
    }

    async function handleCreatePart(e: React.FormEvent) {
        e.preventDefault();
        try {
            await api.post('/part', {
                name,
                partNumber,
                description,
                categoryId
            });
            setShowPartModal(false);
            setName('');
            setPartNumber('');
            setDescription('');
            setCategoryId('');
            loadData();
        } catch (err) {
            alert('Erro ao criar peça');
        }
    }

    async function handleDeleteCategory(id: string) {
        if (!window.confirm('Deseja excluir esta categoria?')) return;
        try {
            await api.delete(`/category?id=${id}`);
            loadData();
        } catch (err) {
            alert('Erro ao excluir categoria');
        }
    }

    async function handleDeletePart(id: string) {
        if (!window.confirm('Deseja excluir esta peça?')) return;
        try {
            await api.delete(`/part?id=${id}`);
            loadData();
        } catch (err) {
            alert('Erro ao excluir peça');
        }
    }

    return (
        <div className="min-h-screen bg-bg-primary">
            <Header />

            <main className="container mx-auto py-12 px-4">
                {loading && !showPartModal ? (
                    <div className="text-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                        <p className="text-slate-500">Carregando painel...</p>
                    </div>
                ) : (
                    <>
                        <h1 className="text-3xl font-bold text-slate-100 mb-8">Painel Administrativo</h1>

                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Categorias */}
                            <section className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200 h-fit">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                        <Layers className="text-orange-500" /> Categorias
                                    </h2>
                                </div>

                                <form onSubmit={handleCreateCategory} className="flex gap-2 mb-6">
                                    <input
                                        type="text"
                                        placeholder="Nova categoria..."
                                        className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none"
                                        value={newCategory}
                                        onChange={(e) => setNewCategory(e.target.value)}
                                    />
                                    <button type="submit" className="bg-orange-600 text-white p-2 rounded-xl hover:bg-orange-700 transition-colors">
                                        <Plus />
                                    </button>
                                </form>

                                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                    {categories.map(cat => (
                                        <div key={cat.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                            <span className="font-medium text-slate-700">{cat.name}</span>
                                            <button onClick={() => handleDeleteCategory(cat.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                    {categories.length === 0 && <p className="text-slate-400 text-center py-4">Nenhuma categoria cadastrada.</p>}
                                </div>
                            </section>

                            {/* Peças */}
                            <section className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                        <Package className="text-orange-500" /> Peças
                                    </h2>
                                    <button
                                        onClick={() => setShowPartModal(true)}
                                        className="flex items-center gap-1 text-sm font-bold text-orange-600 hover:text-orange-700 bg-orange-50 px-3 py-1.5 rounded-lg transition-colors"
                                    >
                                        <Plus size={16} /> Nova Peça
                                    </button>
                                </div>

                                <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                    {parts.map(part => (
                                        <div key={part.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                                            <div>
                                                <span className="font-bold text-slate-800 block">{part.name}</span>
                                                <div className="flex gap-2 items-center mt-1">
                                                    <span className="text-[10px] uppercase font-black bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                                                        {part.partNumber}
                                                    </span>
                                                    <span className="text-[10px] uppercase font-black bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded">
                                                        {part.category.name}
                                                    </span>
                                                </div>
                                            </div>
                                            <button onClick={() => handleDeletePart(part.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ))}
                                    {parts.length === 0 && <p className="text-slate-400 text-center py-4">Nenhuma peça cadastrada.</p>}
                                </div>
                            </section>
                        </div>
                    </>
                )}
            </main>

            {/* Modal de Criação de Peça */}
            {showPartModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                            <h2 className="text-xl font-bold text-slate-900">Cadastrar Nova Peça</h2>
                            <button onClick={() => setShowPartModal(false)} className="text-slate-400 hover:text-slate-600">
                                <X />
                            </button>
                        </div>
                        <form onSubmit={handleCreatePart} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Nome da Peça</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-orange-500"
                                    required
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    placeholder="Ex: Pastilha de Freio Dianteira"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Cód. Peça</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-orange-500"
                                        required
                                        value={partNumber}
                                        onChange={e => setPartNumber(e.target.value)}
                                        placeholder="Ex: AC-123"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Categoria</label>
                                    <select
                                        className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                                        required
                                        value={categoryId}
                                        onChange={e => setCategoryId(e.target.value)}
                                    >
                                        <option value="">Selecionar...</option>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Descrição</label>
                                <textarea
                                    className="w-full px-4 py-2 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-orange-500 h-24 resize-none"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    placeholder="Detalhes técnicos, marca, etc..."
                                />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowPartModal(false)}
                                    className="flex-1 py-3 px-4 border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 px-4 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 shadow-lg shadow-orange-500/20 transition-all"
                                >
                                    Salvar Peça
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};
