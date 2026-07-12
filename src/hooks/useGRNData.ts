import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

export const useGRNData = () => {
  const { user } = useAuth();
  const [grns, setGrns] = useState<any[]>(() => JSON.parse(localStorage.getItem('cms_grns') || '[]'));
  const [inventoryItems, setInventoryItems] = useState<any[]>(() => JSON.parse(localStorage.getItem('inventoryItems') || '[]'));
  const [stockRegister, setStockRegister] = useState<any[]>(() => JSON.parse(localStorage.getItem('stockRegister') || '[]'));

  useEffect(() => {
      localStorage.setItem('cms_grns', JSON.stringify(grns));
      localStorage.setItem('inventoryItems', JSON.stringify(inventoryItems));
      localStorage.setItem('stockRegister', JSON.stringify(stockRegister));
      window.dispatchEvent(new Event('inventory-updated'));
  }, [grns, inventoryItems, stockRegister]);

  const addGRN = (grn: any, items: any[]) => {
    console.log("STEP-1 addGRN called");
    console.log("GRN:", grn);
    console.log("Items:", items);
    try {
        const now = new Date();
        const localDate = now.toLocaleDateString('en-GB', { year: 'numeric', month: '2-digit', day: '2-digit' }).split('/').reverse().join('-');
        const localDateTime = `${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;

        const newGRN = { 
            ...grn, 
            id: Date.now(), 
            grnNumber: `GRN-${Date.now()}`, 
            items: items.map(item => ({ 
                ...item,
                brand: item.brand,
                itemNature: item.itemNature,
                capacityValue: item.capacityValue,
                capacityUnit: item.capacityUnit,
                warrantyAvailable: item.warrantyAvailable,
                warrantyStartDate: item.warrantyStartDate,
                warrantyEndDate: item.warrantyEndDate
            })), 
            status: 'Completed', 
            date: localDate,
            // Audit Metadata
            createdByUserId: user?.id || null,
            createdByName: user?.fullName || null,
            createdByEmail: user?.email || null,
            createdByEmployeeId: user?.employeeId || null,
            createdByDesignation: user?.designation || null,
            createdByDepartment: user?.department || null,
            createdByCampus: user?.campus || null,
            createdDate: localDate,
            createdTime: now.toLocaleTimeString(),
            lastUpdatedOn: localDateTime,
            source: 'Goods Receipt'
        };

        setGrns(prev => [...prev, newGRN]);

        const updatedInventory = [...inventoryItems];
        const newRegisterEntries: any[] = [];

        console.log("STEP-2 Items Length:", items.length);
        items.forEach((item) => {
            console.log("STEP-3 Current Item:", item);
            let openingStock: number | undefined;
            let closingStock: number | undefined;

            console.log("STEP-4 itemNature =", item.itemNature);
            console.log("Comparison Result:", item.itemNature === "Consumable Item");
            if (item.itemNature === "Consumable Item") {
                let invItem = updatedInventory.find(i => i.itemCode === item.itemId);
                openingStock = invItem ? invItem.currentStock : 0;
                
                if (invItem) {
                    invItem.currentStock += Number(item.qty);
                    // Populate itemNature if missing for historical inventory records
                    if (!invItem.itemNature) {
                        invItem.itemNature = item.itemNature;
                    }
                    // Migration: Populate campus if missing for historical inventory records
                    if (!invItem.campus) {
                        invItem.campus = user?.campus || null;
                    }
                    console.log("DEBUG GRN Update Existing InvItem:", invItem);
                } else {
                    invItem = {
                        itemCode: item.itemId,
                        itemName: item.itemName,
                        category: 'General',
                        unit: item.unit,
                        currentStock: Number(item.qty),
                        minStock: 10,
                        maxStock: 100,
                        reorderLevel: 5,
                        storageLocation: 'Default',
                        status: 'Active',
                        campus: user?.campus || null,
                        itemNature: item.itemNature
                    };
                    console.log("DEBUG GRN Create New InvItem:", invItem);
                    updatedInventory.push(invItem);
                }
                closingStock = invItem.currentStock;
            } else {
                // Reserved for Asset Module (Future Sprint)
            }

            newRegisterEntries.push({
                transactionType: 'GOODS_RECEIPT',
                grnNumber: newGRN.grnNumber,
                grnDate: newGRN.date,
                vendorName: newGRN.vendor,
                supplierInvoiceNumber: newGRN.invoiceNumber,
                supplierInvoiceDate: newGRN.invoiceDate,
                itemName: item.itemName,
                itemCode: item.itemId,
                itemNature: item.itemNature,
                brand: item.brand,
                unit: item.unit,
                qtyReceived: Number(item.qty),
                unitPrice: Number(item.rate),
                gst: Number(item.gst),
                totalAmount: Number(item.qty) * Number(item.rate) * (1 + Number(item.gst)/100),
                openingStock,
                closingStock,
                date: newGRN.date,
                createdBy: newGRN.createdByName,
                campus: newGRN.createdByCampus
            });
        });

        console.table(updatedInventory); // Stage 1 & 2 diagnostic
        setInventoryItems(_prev => updatedInventory);
        setStockRegister(prev => [...prev, ...newRegisterEntries]);
    } catch (e) {
        console.error("CRITICAL ERROR during addGRN:", e);
        throw e;
    }
  };

  return { grns, inventoryItems, stockRegister, addGRN };
};
