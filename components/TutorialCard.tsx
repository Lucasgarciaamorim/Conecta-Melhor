
import React, { useState } from 'react';
import { Tutorial } from '../types';

interface Props {
  tutorial: Tutorial;
}

export const TutorialCard: React.FC<Props> = ({ tutorial }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`bg-white rounded-[2rem] shadow-sm border-2 transition-all duration-300 ${isOpen ? 'ring-4 ring-blue-200 border-blue-400' : 'border-gray-200 hover:border-blue-300'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center gap-5 text-left focus:outline-none group active:bg-gray-50 rounded-[2rem]"
      >
        <div className="text-5xl bg-slate-100 p-5 rounded-3xl transition-transform group-hover:scale-110 shrink-0">
          {tutorial.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
             <span className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest ${
                tutorial.category === 'Segurança' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
              }`}>
                {tutorial.category}
              </span>
          </div>
          <h3 className="text-2xl font-black text-gray-800 leading-tight">{tutorial.title}</h3>
          <p className="text-gray-500 mt-2 text-lg font-medium leading-tight">{tutorial.description}</p>
        </div>
        <div className={`text-4xl text-blue-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </div>
      </button>

      {isOpen && (
        <div className="px-6 pb-8 pt-4 bg-blue-50/30 border-t-2 border-blue-100 rounded-b-[2rem] animate-fadeIn">
          <h4 className="font-black text-blue-800 text-xl mb-6 flex items-center gap-2">
            <span className="text-2xl">📝</span> O que você deve fazer:
          </h4>
          <ul className="space-y-6">
            {tutorial.steps.map((step, idx) => (
              <li key={idx} className="flex gap-5 items-start">
                <span className="bg-blue-600 text-white rounded-2xl w-10 h-10 flex items-center justify-center flex-shrink-0 font-black text-xl shadow-md">
                  {idx + 1}
                </span>
                <p className="text-gray-800 text-xl font-medium leading-relaxed pt-1">{step}</p>
              </li>
            ))}
          </ul>
          <button 
            onClick={() => setIsOpen(false)}
            className="mt-10 w-full py-5 bg-blue-600 text-white text-2xl font-black rounded-2xl shadow-xl hover:bg-blue-700 active:scale-95 transition-all"
          >
            Consegui! Fechar lição
          </button>
        </div>
      )}
    </div>
  );
};
