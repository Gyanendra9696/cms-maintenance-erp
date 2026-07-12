import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useGRNData } from './useGRNData';

export const useCampusFilteredGRN = () => {
    const { user } = useAuth();
    const { grns } = useGRNData();

    const filteredGRNs = useMemo(() => {
        if (!user) return [];
        
        // Super Admin sees all
        if (user.role === 'SUPER_ADMIN') {
            return grns;
        }
        
        // Store Keeper sees only records matching their campus
        if (user.role === 'STORE_KEEPER') {
            if (!user.campus) return [];

            console.log("AUTH USER", user);
            console.log("USER CAMPUS", user?.campus);
            console.log("USER ROLE", user?.role);
            console.log("RAW GRN COUNT", grns.length);
            console.log(
                "UNIQUE CAMPUSES",
                [...new Set(grns.map(g => g.createdByCampus))]
            );

            const result = grns.filter((grn: any) => grn.createdByCampus === user.campus);
            
            console.log("FILTERED COUNT", result.length);
            console.table(
                result.slice(0,10).map(g=>({
                grn:g.grnNumber,
                campus:g.createdByCampus,
                createdBy:g.createdByName
                }))
            );

            return result;
        }
        
        return [];
    }, [grns, user]);

    return { grns: filteredGRNs };
};
