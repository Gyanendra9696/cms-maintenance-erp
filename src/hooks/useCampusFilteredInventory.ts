import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useInventoryData } from './useInventoryData';

export const useCampusFilteredInventory = () => {
    const { user } = useAuth();
    const { inventoryItems } = useInventoryData('inventoryItems', []);

    const filteredInventory = useMemo(() => {
        if (!user) return [];

        // Super Admin sees all (or filtered by context)
        if (user.role === 'SUPER_ADMIN') {
            return inventoryItems;
        }
        
        // Store Keeper sees only records matching their campus
        if (user.role === 'STORE_KEEPER') {
            if (!user.campus) return [];
            console.log("USER CAMPUS =", JSON.stringify(user.campus));
            console.table(
                inventoryItems.map(i => ({
                item: i.itemName,
                itemCampus: JSON.stringify(i.campus),
                match: i.campus === user.campus
                }))
            );
            return inventoryItems.filter((item: any) => item.campus === user.campus);
        }
        
        return [];
    }, [inventoryItems, user]);

    console.table(filteredInventory); // Stage 4 diagnostic
    return { inventoryItems: filteredInventory };
};
