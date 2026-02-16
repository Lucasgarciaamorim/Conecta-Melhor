
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from '../services/geminiService';
import { Message } from '../types';

interface Props {
  isModal?: boolean;
}

export const Assistant: React.FC<Props> = ({ isModal }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Sou o seu **Neto Digital**. Estou aqui para tirar qualquer dúvida sobre tecnologia. Pode perguntar o que quiser, como se estivesse conversando com um neto!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);


  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, lineIdx) => (
      <span key={lineIdx}>
        {line.split(/(\*\*.*?\*\*)/g).map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx} className="font-black text-blue-900 underline decoration-blue-200 decoration-2 underline-offset-2">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        })}
        {lineIdx < text.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await getGeminiResponse(userMsg);
      setMessages(prev => [...prev, { role: 'model', text: response || 'Ih, me distraí um pouco. Pode perguntar de novo?' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Parece que minha conexão falhou. Vamos tentar de novo?' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`flex flex-col bg-slate-50 overflow-hidden shadow-2xl transition-all duration-300 ${isModal ? 'h-full' : 'h-[600px] rounded-[2.5rem] border-4 border-white'}`}>
      {/* Header do Chat */}
      <div className="bg-white p-5 flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="bg-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
              🤖
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h3 className="text-blue-900 font-black text-xl leading-none">Neto Digital</h3>
            <p className="text-green-600 text-sm font-bold mt-1 uppercase tracking-tighter">Online agora</p>
          </div>
        </div>
        {!isModal && (
          <div className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-400">
            Assistente IA
          </div>
        )}
      </div>

      {/* Área de Mensagens */}
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`relative max-w-[85%] p-5 text-xl font-medium leading-relaxed shadow-sm ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-[2rem] rounded-tr-none' 
                : 'bg-white text-slate-900 rounded-[2rem] rounded-tl-none border border-slate-200'
            }`}>
              <div className="whitespace-pre-wrap">
                {renderFormattedText(m.text)}
              </div>
              <div className={`text-[10px] mt-2 opacity-60 font-black uppercase ${m.role === 'user' ? 'text-right' : 'text-left'}`}>
                {m.role === 'user' ? 'Sua pergunta' : 'Resposta do Neto'}
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white px-6 py-4 rounded-[2rem] rounded-tl-none border border-slate-200 shadow-sm flex gap-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-.15s]"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-.3s]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input de Mensagem */}
      <div className={`p-5 bg-white border-t border-slate-200 ${isModal ? 'pb-12' : ''}`}>
        <div className="flex flex-col gap-3">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escreva sua dúvida aqui..."
              className="w-full p-5 pr-16 bg-slate-100 border-2 border-slate-200 focus:border-blue-500 focus:bg-white rounded-[1.5rem] text-xl text-slate-900 font-bold outline-none transition-all placeholder:text-slate-400 shadow-inner"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className={`absolute right-2 p-3 rounded-xl transition-all ${
                input.trim() 
                  ? 'bg-blue-600 text-white shadow-lg active:scale-90' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
          <p className="text-center text-slate-500 text-xs font-black uppercase tracking-widest">
            Clique na seta azul acima para enviar
          </p>
        </div>
      </div>
    </div>
  );
};
