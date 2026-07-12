import { useState, useEffect } from 'react';

export const useStockRegisterData = () => {
    const [stockRegister, setStockRegister] = useState<any[]>(() => JSON.parse(localStorage.getItem('stockRegister') || '[]'));

    useEffect(() => {
        const handleStorage = () => setStockRegister(JSON.parse(localStorage.getItem('stockRegister') || '[]'));
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const updateStockRegister = (data: any[]) => {
        localStorage.setItem('stockRegister', JSON.stringify(data));
        setStockRegister(data);
    };

    return { stockRegister, updateStockRegister };
};
