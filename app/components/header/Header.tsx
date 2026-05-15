'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Header = () => {
    const headerRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline();


        tl.from(headerRef.current, {
            y: -100,
            duration: 0.8,
            ease: 'power4.out',
        })
            .from('.nav-item', {
                opacity: 0,
                y: -20,
                duration: 0.4,
                stagger: 0.1,
                ease: 'back.out(1.7)',
            }, "-=0.4");
    }, { scope: headerRef });

    return (
        <header
            ref={headerRef}
            className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
        >
            <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                <div className="nav-item flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
                    <h1 className="text-xl font-bold tracking-tight text-gray-900">BookStore</h1>
                </div>


                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                    <a href="#" className="nav-item hover:text-indigo-600 transition-colors">Home</a>
                    <a href="#" className="nav-item hover:text-indigo-600 transition-colors">Categories</a>
                    <a href="#" className="nav-item hover:text-indigo-600 transition-colors">Best Sellers</a>
                    <a href="#" className="nav-item hover:text-indigo-600 transition-colors">About</a>
                </div>
                
                <div className="nav-item">
                    <button className="px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-indigo-600 transition-all active:scale-95">
                        Sign In
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;