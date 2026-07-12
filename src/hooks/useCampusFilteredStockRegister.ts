import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useStockRegisterData } from './useStockRegisterData';

export const useCampusFilteredStockRegister = () => {
    const { user } = useAuth();
    const { stockRegister } = useStockRegisterData();

    const filteredRecords = useMemo(() => {
        if (!user) return [];
        
        // Super Admin sees all
        if (user.role === 'SUPER_ADMIN') {
            return stockRegister;
        }
        
        // Store Keeper sees only records matching their campus
        if (user.role === 'STORE_KEEPER') {
            if (!user.campus) return [];
            return stockRegister.filter((record: any) => record.campus === user.campus);
        }
        
        return [];
    }, [stockRegister, user]);

    return { stockRegister: filteredRecords };
};
