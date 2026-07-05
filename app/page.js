import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-5 py-20 text-white">
        <div className="flex flex-col items-center gap-6 max-w-4xl text-center">
          <h1 className="text-4xl md:text-7xl font-extrabold flex items-center gap-4 animate-fade-in">
            Get Me a Chai
            <span><img className="invertImg w-16 md:w-24" src="/tea.gif" alt="chai" /></span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl">
            Unleash the power of your fans! A crowdfunding platform for creators to fund their projects, one chai at a time.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/login">
              <button className="px-8 py-4 text-lg font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700 hover:scale-105 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                Get Started
              </button>
            </Link>
            <Link href="/about">
              <button className="px-8 py-4 text-lg font-bold text-white transition-all border border-slate-700 bg-slate-800/50 backdrop-blur-sm rounded-full hover:bg-slate-800 hover:scale-105">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 border-t border-white/5">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-20">Why choose Get Me a Chai?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all group">
            <div className="w-20 h-20 mb-6 bg-slate-800 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <img className="w-12 h-12" src="/man.gif" alt="fans" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Fans want to help</h3>
            <p className="text-slate-400">Your fans are ready to support your creative journey and see you succeed.</p>
          </div>

          <div className="flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all group">
            <div className="w-20 h-20 mb-6 bg-slate-800 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <img className="w-12 h-12" src="/coin.gif" alt="money" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Fans want to contribute</h3>
            <p className="text-slate-400">Provide a simple and direct way for fans to appreciate your hard work financially.</p>
          </div>

          <div className="flex flex-col items-center text-center p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all group">
            <div className="w-20 h-20 mb-6 bg-slate-800 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <img className="w-12 h-12" src="/group.gif" alt="collab" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Fans want to collaborate</h3>
            <p className="text-slate-400">Engage your community and involve them in your next big project.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 italic underline decoration-blue-500 underline-offset-8">Learn more about us</h2>
        <div className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10 border border-white/10">
          <iframe 
            className="absolute inset-0 w-full h-full" 
            src="https://www.youtube.com/embed/S2C_P42Uv4Q" 
            title="YouTube video player" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </>
  );
}