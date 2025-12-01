import { useState, useEffect } from 'react';

// Este es tu Custom Hook complejo (Requisito para el 10/10)
export const useCart = () => {
    // 1. Estado inicial: Intenta leer del navegador si ya hay algo guardado
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // 2. Efecto: Cada vez que el carrito cambia, lo guardamos automáticamente
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    // Función para agregar productos (evita duplicados, suma cantidad)
    const addToCart = (product) => {
        setCart(prevCart => {
            const itemInCart = prevCart.find(item => item.id === product.id);
            if (itemInCart) {
                // Si ya existe, le sumamos 1 a la cantidad
                return prevCart.map(item => 
                    item.id === product.id ? {...item, quantity: item.quantity + 1} : item
                );
            } else {
                // Si es nuevo, lo agregamos con cantidad 1
                return [...prevCart, {...product, quantity: 1}];
            }
        });
    };

    // Calcular el precio total automáticamente
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    // Función para vaciar el carrito
    const clearCart = () => setCart([]);

    // Devolvemos las herramientas para que las use la App
    return { cart, addToCart, clearCart, total };
};