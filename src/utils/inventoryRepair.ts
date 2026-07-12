/**
 * Inventory Repair Utility
 * Usage:
 * 1. Open Browser Console
 * 2. window.runInventoryRepair('ANALYZE') -> Preview
 * 3. window.runInventoryRepair('REPAIR')  -> Apply Repairs
 */

export const runInventoryRepair = (mode: 'ANALYZE' | 'REPAIR' = 'ANALYZE') => {
    console.log(`--- Inventory Repair Utility [MODE: ${mode}] ---`);

    const inventory = JSON.parse(localStorage.getItem('inventoryItems') || '[]');
    const register = JSON.parse(localStorage.getItem('stockRegister') || '[]');
    
    let report = {
        total: inventory.length,
        healthy: 0,
        repaired: 0,
        failed: 0,
        duplicates: 0,
        missingCampus: 0,
        missingItemNature: 0,
        missingStock: 0,
        missingStatus: 0
    };

    const seenCodes = new Set<string>();
    const repairedInventory = inventory.map((item: any) => {
        let isRepaired = false;
        const newItem = { ...item };

        // Duplicate Check
        if (seenCodes.has(item.itemCode)) {
            report.duplicates++;
            console.warn(`Duplicate itemCode detected: ${item.itemCode}`);
        }
        seenCodes.add(item.itemCode);

        // Validation & Repair Rules
        // 1. Campus Repair
        if (!newItem.campus) {
            report.missingCampus++;
            const match = register.find((r: any) => r.itemCode === item.itemCode && r.campus);
            if (match) {
                newItem.campus = match.campus;
                isRepaired = true;
            }
        }

        // 2. ItemNature Repair
        if (!newItem.itemNature) {
            report.missingItemNature++;
            const match = register.find((r: any) => r.itemCode === item.itemCode && r.itemNature);
            if (match) {
                newItem.itemNature = match.itemNature;
                isRepaired = true;
            }
        }

        // 3. Storage Location Repair
        if (!newItem.storageLocation) {
            newItem.storageLocation = 'Default';
            isRepaired = true;
        }

        // 4. Status Repair
        if (!newItem.status) {
            report.missingStatus++;
            newItem.status = 'Active';
            isRepaired = true;
        }

        // 5. Stock Repair
        if (typeof newItem.currentStock !== 'number' || isNaN(newItem.currentStock)) {
            report.missingStock++;
            newItem.currentStock = 0;
            isRepaired = true;
        }

        // Final Validation Check
        const isValid = newItem.itemCode && newItem.itemName && newItem.itemNature && 
                        newItem.campus && newItem.storageLocation && newItem.status;

        if (isValid) {
            if (isRepaired) report.repaired++;
            else report.healthy++;
        } else {
            report.failed++;
        }

        return newItem;
    });

    console.table(report);

    if (mode === 'REPAIR' && report.repaired > 0) {
        localStorage.setItem('inventoryItems', JSON.stringify(repairedInventory));
        console.log("SUCCESS: Repairs applied to localStorage.");
    } else if (mode === 'REPAIR') {
        console.log("No repairs required.");
    }
};

// Expose to window for manual execution
(window as any).runInventoryRepair = runInventoryRepair;
