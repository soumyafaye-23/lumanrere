'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { Minus, Plus, Trash2, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

import { OrderBill } from '@/components/features/OrderBill';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const { items, updateQuantity, removeFromCart, total, clearCart } = useCart();
    const [isCheckedOut, setIsCheckedOut] = useState(false);
    const [orderDetails, setOrderDetails] = useState<{ id: string, date: string } | null>(null);
    const router = useRouter();

    const handleCheckout = () => {
        const id = Math.random().toString(36).substr(2, 9).toUpperCase();
        const date = new Date().toLocaleString('en-IN');
        setOrderDetails({ id, date });
        setIsCheckedOut(true);
        // Do not auto-clear cart immediately so we can show the bill
    };

    const handleFinish = () => {
        clearCart();
        router.push('/track-order');
    };

    if (isCheckedOut && orderDetails) {
        return (
            <main className="min-h-screen bg-background py-16 px-4">
                <Navbar />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-xl mx-auto space-y-8"
                >
                    <div className="text-center">
                        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-3xl">🎉</span>
                        </div>
                        <h2 className="text-3xl font-serif font-bold text-gold mb-2">Order Confirmed!</h2>
                        <p className="text-gray-400">Here is your invoice.</p>
                    </div>

                    <OrderBill
                        items={items}
                        total={total}
                        orderId={orderDetails.id}
                        date={orderDetails.date}
                    />

                    <div className="flex gap-4 justify-center">
                        <Button
                            variant="default"
                            className="bg-zinc-800 hover:bg-zinc-700"
                            onClick={() => { clearCart(); window.location.href = '/'; }}
                        >
                            Back to Home
                        </Button>
                        <Button
                            variant="gold"
                            className="px-8 shadow-lg shadow-gold/20"
                            onClick={handleFinish}
                        >
                            Track Order <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </div>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-background pb-20">
            <Navbar />

            <div className="pt-32 pb-8 container mx-auto px-4 md:px-10">
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/menu" className="text-gray-400 hover:text-gold transition-colors">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <h1 className="text-3xl md:text-5xl font-serif font-bold">
                        Your <span className="text-gold">Cart</span>
                    </h1>
                </div>

                {items.length === 0 ? (
                    <div className="text-center py-20 bg-surface rounded-2xl border border-white/5">
                        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                        <p className="text-gray-400 mb-8">Looks like you haven't added anything yet.</p>
                        <Link href="/menu">
                            <Button variant="gold">
                                Browse Menu
                            </Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        {/* Cart Items List */}
                        <div className="lg:col-span-2 space-y-6">
                            <AnimatePresence>
                                {items.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -100 }}
                                        className="flex flex-col sm:flex-row items-center gap-6 bg-surface p-4 rounded-xl border border-white/5"
                                    >
                                        <div className="relative w-full sm:w-24 h-24 rounded-lg overflow-hidden shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        <div className="flex-1 text-center sm:text-left">
                                            <h3 className="text-lg font-bold font-serif">{item.name}</h3>
                                            <p className="text-gold font-medium">₹{item.price}</p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-3 bg-background rounded-full px-3 py-1 border border-white/10">
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="hover:text-gold transition-colors"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="w-4 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="hover:text-gold transition-colors"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-surface p-6 rounded-2xl border border-white/5 sticky top-32">
                                <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-gray-400">
                                        <span>Subtotal</span>
                                        <span>₹{total.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>Tax (10%)</span>
                                        <span>₹{(total * 0.1).toFixed(2)}</span>
                                    </div>
                                    <div className="h-px bg-white/10 my-4" />
                                    <div className="flex justify-between text-xl font-bold">
                                        <span>Total</span>
                                        <span className="text-gold">₹{(total * 1.1).toFixed(2)}</span>
                                    </div>
                                </div>
                                <Button onClick={handleCheckout} variant="gold" className="w-full text-lg py-6 shadow-lg shadow-gold/20">
                                    Checkout Now
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
