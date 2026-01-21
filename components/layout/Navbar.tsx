'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

import { useCart } from '@/lib/cart-context';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { itemCount } = useCart();
    const [isBouncing, setIsBouncing] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (itemCount > 0) {
            setIsBouncing(true);
            const timer = setTimeout(() => setIsBouncing(false), 300);
            return () => clearTimeout(timer);
        }
    }, [itemCount]);

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                scrolled
                    ? 'bg-background/80 backdrop-blur-md border-b border-white/10 py-4'
                    : 'bg-transparent py-6'
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="text-2xl font-serif font-bold text-foreground">
                    LUMIERE
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {['Home', 'Menu', 'Reservation'].map((item) => (
                        <Link
                            key={item}
                            href={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                            className="text-sm font-medium hover:text-gold transition-colors"
                        >
                            {item}
                        </Link>
                    ))}
                    <Link
                        href="/reservation"
                        className="px-5 py-2 bg-gold text-black font-semibold rounded-full hover:bg-gold-hover transition-colors"
                    >
                        Book a Table
                    </Link>
                    <Link href="/cart" className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                        <AnimatePresence>
                            {itemCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: isBouncing ? 1.5 : 1 }}
                                    exit={{ scale: 0 }}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold"
                                >
                                    {itemCount}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-white/10 overflow-hidden"
                    >
                        <div className="flex flex-col items-center py-8 space-y-6">
                            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                                <Link
                                    key={item}
                                    href={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                                    className="text-lg font-medium hover:text-gold transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item}
                                </Link>
                            ))}
                            <Link
                                href="/reservation"
                                className="px-6 py-3 bg-gold text-black font-semibold rounded-full hover:bg-gold-hover transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                Book a Table
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
