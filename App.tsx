
import React, { useState } from 'react';
import { TutorialCard } from './components/TutorialCard';
import { Assistant } from './components/Assistant';
import { TUTORIALS } from './constants';
import { Category } from './types';

const App: React.FC = () => {
  const [filter, setFilter] = useState<Category | 'Todos'>('Todos');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const filteredTutorials = filter === 'Todos' 
    ? TUTORIALS 
    : TUTORIALS.filter(t => t.category === filter);

  return (
    <div className="min-h-screen flex flex-col pb-20 lg:pb-12 bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40 border-b-4 border-blue-500">
        <div className="max-w-6xl mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 self-start md:self-auto">
              <div className="bg-blue-600 text-white w-12 h-12 flex items-center justify-center rounded-2xl text-2xl font-bold shadow-lg">CM</div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-blue-900 tracking-tight leading-none">Conecta Melhor</h1>
                <p className="text-gray-500 font-semibold text-sm md:text-base">Tecnologia para você</p>
              </div>
            </div>
            
            <nav className="w-full md:w-auto overflow-x-auto no-scrollbar py-2">
              <div className="flex gap-2 min-w-max">
                {['Todos', ...Object.values(Category)].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat as any)}
                    className={`px-5 py-3 rounded-2xl text-lg font-bold transition-all border-2 ${
                      filter === cat 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105' 
                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto w-full px-4 mt-6 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">Lições de hoje</h2>
            <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold text-sm hidden sm:block uppercase tracking-wider">
              {filteredTutorials.length} lições
            </div>
          </div>
          
          <div className="grid gap-6">
            {filteredTutorials.map(tutorial => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>

          {filteredTutorials.length === 0 && (
            <div className="bg-white p-12 text-center rounded-[3rem] border-4 border-dashed border-slate-200">
              <div className="text-7xl mb-4">🔎</div>
              <h3 className="text-2xl font-bold text-slate-400">Não encontramos nada aqui.</h3>
              <button 
                onClick={() => setFilter('Todos')}
                className="mt-4 text-blue-600 font-black text-xl underline"
              >
                Voltar para o início
              </button>
            </div>
          )}
        </div>

        <div className="w-full lg:w-96 space-y-8">
          <div className="hidden lg:block sticky top-32">
            <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="bg-blue-100 p-2 rounded-xl">💬</span> Falar com Neto
            </h2>
            <Assistant />
          </div>

          <section className="bg-red-50 p-6 rounded-[2.5rem] border-4 border-red-100 shadow-sm">
            <h3 className="text-2xl font-black text-red-700 mb-5 flex items-center gap-2 uppercase tracking-tight">
              <span>🚨</span> Ajuda Rápida
            </h3>
            <div className="space-y-4">
              <a href="tel:190" className="flex items-center justify-between bg-white p-5 rounded-2xl border-2 border-red-200 hover:bg-red-50 transition-colors shadow-sm active:scale-95">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">👮</span>
                  <span className="font-black text-xl text-slate-700">Polícia</span>
                </div>
                <span className="bg-red-600 text-white px-4 py-2 rounded-xl font-black text-xl">190</span>
              </a>
              <a href="tel:192" className="flex items-center justify-between bg-white p-5 rounded-2xl border-2 border-red-200 hover:bg-red-50 transition-colors shadow-sm active:scale-95">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🚑</span>
                  <span className="font-black text-xl text-slate-700">SAMU</span>
                </div>
                <span className="bg-red-600 text-white px-4 py-2 rounded-xl font-black text-xl">192</span>
              </a>
              <div className="bg-white/80 p-5 rounded-2xl border border-red-100 mt-2">
                <p className="text-red-900 font-bold text-lg leading-snug italic">
                  "Lembre-se: nenhum banco pede sua senha por telefone!"
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* FAB Mobile */}
      <button
        onClick={() => setIsAssistantOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 w-24 h-24 bg-blue-600 text-white rounded-full shadow-[0_20px_50px_rgba(37,99,235,0.4)] flex flex-col items-center justify-center border-4 border-white z-50 active:scale-90 transition-all group"
        aria-label="Abrir assistente"
      >
        <span className="text-4xl group-hover:scale-110 transition-transform">🤖</span>
        <span className="text-[10px] font-black uppercase mt-1">Dúvidas</span>
      </button>

      {/* Modal Mobile */}
      {isAssistantOpen && (
        <div className="fixed inset-0 z-[60] bg-white lg:hidden flex flex-col animate-slideUp">
          <div className="bg-blue-600 p-5 flex items-center justify-between text-white shadow-lg">
            <div className="flex items-center gap-3">
              <span className="text-3xl bg-white/20 p-2 rounded-xl">🤖</span>
              <div>
                <span className="font-black text-xl block leading-none">Neto Digital</span>
                <span className="text-xs font-bold text-blue-100 uppercase tracking-widest">Ajudando você</span>
              </div>
            </div>
            <button 
              onClick={() => setIsAssistantOpen(false)}
              className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl font-black text-lg backdrop-blur-sm transition-colors"
            >
              FECHAR ✕
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <Assistant isModal />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 py-12 text-center text-slate-400 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-2xl font-black text-slate-800 mb-2">Conecta Melhor</p>
          <p className="text-xl font-medium">Feito com carinho para quem nos ensinou tudo. ❤️</p>
          <div className="flex justify-center flex-wrap gap-8 mt-8">
            <button className="text-lg hover:text-blue-600 font-black uppercase tracking-tighter">Sobre nós</button>
            <button className="text-lg hover:text-blue-600 font-black uppercase tracking-tighter">Segurança</button>
            <button className="text-lg hover:text-blue-600 font-black uppercase tracking-tighter">Privacidade</button>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slideUp { animation: slideUp 0.3s ease-out forwards; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
