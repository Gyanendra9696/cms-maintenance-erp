import { useState, useEffect } from 'react';

export const useInventoryData = (key: string, initialData: any[] = []) => {
  const [data, setData] = useState<any[]>(() => {
    const saved = localStorage.getItem(key);
    console.log("==================================================");
    console.log("Stage 1");
    console.log("useInventoryData");
    console.log("Key:", key);
    console.log("Raw localStorage value:", saved);
    const parsed = saved ? JSON.parse(saved) : initialData;
    console.log("Parsed Count:", parsed.length);
    if (parsed.length > 0) console.log("First Object:", parsed[0]);
    console.log("==================================================");
    return parsed;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data));
  }, [key, data]);

  // Read other related keys to avoid destructuring issues when multiple items are requested
  const [stockRegister, _setStockRegister] = useState<any[]>(() => JSON.parse(localStorage.getItem('stockRegister') || '[]'));
  const [inventoryItems, _setInventoryItems] = useState<any[]>(() => JSON.parse(localStorage.getItem('inventoryItems') || '[]'));
  console.table(inventoryItems); // Stage 3 diagnostic

  // Sync inventoryItems with localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      _setInventoryItems(JSON.parse(localStorage.getItem('inventoryItems') || '[]'));
    };
    window.addEventListener('storage', handleStorageChange);
    // Custom event to trigger sync within the same tab when localStorage is updated via setItem
    window.addEventListener('inventory-updated', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('inventory-updated', handleStorageChange);
    };
  }, []);

  const add = (item: any) => setData((prev) => [...prev, { ...item, id: Date.now(), status: 'Active' }]);
  const update = (id: number, item: any) => setData((prev) => prev.map(i => i.id === id ? { ...i, ...item } : i));
  const toggleStatus = (id: number) => setData((prev) => prev.map(i => i.id === id ? { ...i, status: i.status === 'Active' ? 'Inactive' : 'Active' } : i));

  return { data, add, update, toggleStatus, stockRegister, inventoryItems };
};
