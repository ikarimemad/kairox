import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { ArrowLeft, Send, Bot, User, Sparkles } from 'lucide-react';

export default function AICoachChat() {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const endRef = useRef(null);

    useEffect(() => {
        api.get('/ai-coach/history').then((r) => {
            setMessages(r.data.length ? r.data : [{ id: 'w', role: 'assistant', content: "Welcome to Kairox AI Coach! I'm here to help you optimize your life. Ask me about habits, fitness, study, or anything else!", timestamp: new Date().toISOString() }]);
        }).catch(() => { });
    }, []);

    useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

    const send = async () => {
        if (!input.trim() || loading) return;
        setMessages((p) => [...p, { id: Date.now(), role: 'user', content: input, timestamp: new Date().toISOString() }]);
        const msg = input; setInput(''); setLoading(true);
        try { const r = await api.post('/ai-coach/chat', { message: msg }); setMessages((p) => [...p, r.data]); }
        catch { setMessages((p) => [...p, { id: Date.now() + 1, role: 'assistant', content: 'Sorry, please try again.', timestamp: new Date().toISOString() }]); }
        finally { setLoading(false); }
    };

    return (
        <div className="h-dvh bg-bg-dark flex flex-col">
            <header className="flex items-center gap-3 px-4 py-4 border-b border-white/5 bg-bg-dark/80 backdrop-blur-md z-10">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-white/5 flex items-center justify-center"><ArrowLeft size={22} className="text-text-muted" /></button>
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center"><Bot size={22} className="text-primary" /></div>
                <div><h1 className="text-white font-bold">AI Life Coach</h1><p className="text-text-muted/50 text-xs flex items-center gap-1"><span className="size-1.5 rounded-full bg-emerald-500" /> Online</p></div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((m) => (
                    <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`size-8 shrink-0 rounded-full flex items-center justify-center ${m.role === 'user' ? 'bg-primary/20' : 'bg-white/5'}`}>
                            {m.role === 'user' ? <User size={16} className="text-primary" /> : <Sparkles size={16} className="text-primary" />}
                        </div>
                        <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-primary text-white rounded-br-sm' : 'bg-white/5 text-text-muted border border-white/5 rounded-bl-sm'}`}>{m.content}</div>
                    </div>
                ))}
                {loading && <div className="flex gap-3"><div className="size-8 rounded-full bg-white/5 flex items-center justify-center"><Sparkles size={16} className="text-primary" /></div><div className="bg-white/5 border border-white/5 px-4 py-3 rounded-2xl rounded-bl-sm"><div className="flex gap-1"><div className="size-2 rounded-full bg-primary animate-bounce" /><div className="size-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} /><div className="size-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} /></div></div></div>}
                <div ref={endRef} />
            </main>
            <div className="p-4 border-t border-white/5 bg-bg-dark">
                <div className="flex items-center gap-3">
                    <input type="text" placeholder="Ask your AI coach..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-primary" />
                    <button onClick={send} disabled={!input.trim() || loading} className="size-12 bg-primary rounded-xl flex items-center justify-center text-white disabled:opacity-50"><Send size={20} /></button>
                </div>
            </div>
        </div>
    );
}
