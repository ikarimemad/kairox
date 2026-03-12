import { ArrowLeft, Github, Linkedin, Mail, Twitter, Code2, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DeveloperInfo() {
    return (
        <div className="min-h-dvh bg-bg-dark text-white pb-24">
            <header className="sticky top-0 z-20 bg-bg-dark/80 backdrop-blur-md px-4 py-4 flex items-center border-b border-white/5">
                <Link to="/app/profile" className="p-2 -ml-2 hover:bg-white/5 rounded-full transition-colors mr-3">
                    <ArrowLeft size={20} className="text-text-muted" />
                </Link>
                <h1 className="text-lg font-bold">About Developer</h1>
            </header>

            <main className="p-4 space-y-6 max-w-lg mx-auto">
                {/* Profile Card */}
                <div className="bg-bg-card p-6 rounded-2xl border border-white/5 shadow-xl text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-primary/20 to-bg-dark"></div>
                    
                    <div className="relative z-10">
                        <div className="size-24 bg-bg-dark rounded-full border-4 border-primary/30 mx-auto flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
                            <Code2 size={40} className="text-primary" />
                        </div>
                        
                        <h2 className="text-2xl font-extrabold mb-1">Karim Emad</h2>
                        <p className="text-primary font-medium text-sm mb-4">Founder & Lead Developer</p>
                        
                        <p className="text-text-muted text-sm leading-relaxed px-2">
                            Passionate software engineer dedicated to building tools that help people optimize their lives, master their habits, and achieve their full potential.
                        </p>
                    </div>
                </div>

                {/* Social Links */}
                <div className="grid grid-cols-2 gap-3">
                    <a href="https://github.com/ikarimemad" target="_blank" rel="noreferrer" className="bg-bg-card p-4 rounded-xl border border-white/5 flex items-center justify-center gap-3 hover:border-primary/50 transition-colors group">
                        <Github size={20} className="text-text-muted group-hover:text-white" />
                        <span className="font-semibold text-sm group-hover:text-white">GitHub</span>
                    </a>
                    <a href="https://www.linkedin.com/in/ikarimemad" target="_blank" rel="noreferrer" className="bg-bg-card p-4 rounded-xl border border-white/5 flex items-center justify-center gap-3 hover:border-primary/50 transition-colors group">
                        <Linkedin size={20} className="text-[#0a66c2] group-hover:text-white" />
                        <span className="font-semibold text-sm group-hover:text-white">LinkedIn</span>
                    </a>
                    <a href="https://x.com/ikarimemad" target="_blank" rel="noreferrer" className="bg-bg-card p-4 rounded-xl border border-white/5 flex items-center justify-center gap-3 hover:border-primary/50 transition-colors group">
                        <Twitter size={20} className="text-[#1d9bf0] group-hover:text-white" />
                        <span className="font-semibold text-sm group-hover:text-white">Twitter</span>
                    </a>
                    <a href="https://www.youtube.com/@ikarimemad" target="_blank" rel="noreferrer" className="bg-bg-card p-4 rounded-xl border border-white/5 flex items-center justify-center gap-3 hover:border-primary/50 transition-colors group">
                        <div className="bg-red-500 rounded-full w-5 h-5 flex items-center justify-center text-white p-0.5"><div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-white border-b-[4px] border-b-transparent ml-0.5"></div></div>
                        <span className="font-semibold text-sm group-hover:text-white">YouTube</span>
                    </a>
                </div>

                {/* App Version Info */}
                <div className="bg-bg-card p-5 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center">
                    <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center mb-3">
                        <Heart size={24} className="text-primary" />
                    </div>
                    <h3 className="font-bold text-white mb-1">Kairox OS</h3>
                    <p className="text-xs text-text-muted mb-4">Version 1.0.0 (MVP)</p>
                    <p className="text-[10px] text-text-muted/60 max-w-[200px]">
                        Built with React, Node.js, and Tailwind CSS. Empowering daily disciplines and spiritual growth.
                    </p>
                </div>
            </main>
        </div>
    );
}
