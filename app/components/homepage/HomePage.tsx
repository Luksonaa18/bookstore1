'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const BOOKS = [
    {
        title: "The Silent Forest",
        author: "Elena Woods",
        img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800",
        color: "bg-emerald-50"
    },
    {
        title: "Abstract Minds",
        author: "Marcus Vance",
        img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800",
        color: "bg-blue-50"
    },
    {
        title: "Midnight Sun",
        author: "Sarah Jenkins",
        img: "https://images.unsplash.com/photo-1531988041237-62e0f9de378c?q=80&w=800",
        color: "bg-amber-50"
    }
];

const HomePage = () => {
    const container = useRef<HTMLDivElement>(null);
    const bookRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    const footerTrigger = useRef<HTMLDivElement>(null);
    const leftCurtain = useRef<HTMLDivElement>(null);
    const rightCurtain = useRef<HTMLDivElement>(null);
    const cards = useRef<HTMLDivElement>(null);


    const introLeft = useRef<HTMLDivElement>(null);
    const introRight = useRef<HTMLDivElement>(null);
    const introContainer = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!container.current) return;


        const introTl = gsap.timeline();
        introTl
            .to(introLeft.current, { xPercent: -100, duration: 1.5, ease: "expo.inOut" }, 0.5)
            .to(introRight.current, { xPercent: 100, duration: 1.5, ease: "expo.inOut" }, 0.5)
            .set(introContainer.current, { display: 'none' }); 

    
        const heroTl = gsap.timeline({
            scrollTrigger: {
                trigger: container.current,
                start: 'top top',
                end: '+=50%',
            },
        });

        heroTl.to(bgRef.current, { scale: 0.92, borderRadius: '48px' })
            .from(bookRef.current, { x: 500, rotateY: -30, opacity: 0 }, 0)
            .from(textRef.current, { x: -100, opacity: 0 }, 0.2);

   
        gsap.timeline({
            scrollTrigger: {
                trigger: footerTrigger.current,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: 1,
            }
        })
            .to(leftCurtain.current, { xPercent: -100, ease: "none" }, 0)
            .to(rightCurtain.current, { xPercent: 100, ease: "none" }, 0)
            .from('.tapa', { yPercent: 100, autoAlpha: 0, stagger: 0.2, ease: "power3.out" });

        gsap.from(".book-card", {
            x: -200,
            opacity: 0,
            duration: 1.2,
            stagger: 0.3,
            ease: "power4.out",
            scrollTrigger: {
                trigger: cards.current,
                start: "top 80%",
                toggleActions: "play none none reverse",
            }
        });

    }, { scope: container });

    return (
        <main ref={container} className="bg-slate-50">
           
            <div ref={introContainer} className="fixed inset-0 z-[100] flex pointer-events-none">
                <div ref={introLeft} className="w-1/2 h-full bg-slate-300 border-r border-slate-400" />
                <div ref={introRight} className="w-1/2 h-full bg-slate-300 border-l border-slate-400" />
            </div>

        
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div ref={bgRef} className="absolute inset-0 bg-white z-0 mx-6 my-6 shadow-sm border border-slate-100" />
                <div className="relative z-10 w-full max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">
                    <div ref={textRef} className="space-y-6">
                        <h2 className="text-7xl font-serif italic text-slate-900 leading-tight">
                            Stories that <br />
                            <span className="not-italic font-sans font-black text-indigo-600">Breathe.</span>
                        </h2>
                        <button className="px-8 py-4 bg-slate-900 text-white rounded-xl font-medium">Browse Shop</button>
                    </div>
                    <div className="perspective-1000 flex justify-center">
                        <div ref={bookRef} className="relative w-80 h-[480px] shadow-2xl rounded-r-md overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000" className="w-full h-full object-cover" alt="Book" />
                        </div>
                    </div>
                </div>
            </section>

        
            <section
                ref={footerTrigger}
                className="relative h-screen bg-slate-900 flex flex-col items-center justify-center text-center px-6 overflow-hidden"
            >
                <div className="absolute inset-0 z-20 flex pointer-events-none">
                    <div ref={leftCurtain} className="w-1/2 h-full bg-slate-200 border-r border-slate-300" />
                    <div ref={rightCurtain} className="w-1/2 h-full bg-slate-200 border-l border-slate-300" />
                </div>

                <div className="relative z-10">
                    <h3 className="tapa text-white text-6xl font-bold mb-6">Ready to dive in?</h3>
                    <p className="tapa text-slate-400 max-w-xl text-xl mx-auto mb-8">
                        Our library updates weekly with hand-picked titles from independent publishers worldwide.
                    </p>
                    <button className="tapa px-10 py-5 bg-indigo-600 text-white rounded-full text-lg font-bold hover:scale-105 transition-transform">
                        Join the Club
                    </button>
                </div>
            </section>

        
            <section ref={cards} className='relative min-h-screen py-24 bg-white flex flex-col items-center justify-center overflow-hidden'>
                <div className="max-w-7xl mx-auto px-10 w-full">
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold text-slate-900">Featured Releases</h2>
                        <p className="text-slate-500 mt-2">Selected by our editorial team this month.</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {BOOKS.map((book, i) => (
                            <div key={i} className={`book-card p-8 rounded-3xl ${book.color} flex flex-col gap-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow`}>
                                <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-lg">
                                    <img src={book.img} alt={book.title} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="text-2xl font-bold text-slate-900">{book.title}</h4>
                                    <p className="text-slate-600 font-medium">{book.author}</p>
                                    <div className="mt-6 flex justify-between items-center">
                                        <span className="text-indigo-600 font-bold">$24.00</span>
                                        <button className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b-2 border-slate-900">Details</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

         
            <footer className="bg-slate-900 border-t border-slate-800 pt-20 pb-10">
                <div className="max-w-7xl mx-auto px-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="col-span-2">
                            <h4 className="text-white text-2xl font-bold mb-6">The Bookery</h4>
                            <p className="text-slate-400 max-w-xs">
                                Curating the finest independent literature for the modern reader since 2024.
                            </p>
                        </div>
                        <div>
                            <h5 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Explore</h5>
                            <ul className="space-y-4 text-slate-400">
                                <li className="hover:text-indigo-400 cursor-pointer transition-colors text-sm">All Collections</li>
                                <li className="hover:text-indigo-400 cursor-pointer transition-colors text-sm">New Arrivals</li>
                                <li className="hover:text-indigo-400 cursor-pointer transition-colors text-sm">Authors</li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Connect</h5>
                            <ul className="space-y-4 text-slate-400">
                                <li className="hover:text-indigo-400 cursor-pointer transition-colors text-sm">Instagram</li>
                                <li className="hover:text-indigo-400 cursor-pointer transition-colors text-sm">Twitter</li>
                                <li className="hover:text-indigo-400 cursor-pointer transition-colors text-sm">Newsletter</li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs uppercase tracking-widest">
                        <p>© 2026 The Bookery Inc.</p>
                        <div className="flex gap-8">
                            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
                            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    );
};

export default HomePage;