import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCampusFilteredInventory } from '../../hooks/useCampusFilteredInventory';
import { useStockRegisterData } from '../../hooks/useStockRegisterData';
import { CampusFilter } from '../../components/Common/CampusFilter';
import { ItemHistoryModal } from '../../components/Inventory/ItemHistoryModal';

export const InventoryListPage = () => {
    const { user } = useAuth();
    const { inventoryItems } = useCampusFilteredInventory();
    const { stockRegister } = useStockRegisterData();

    console.log("Inventory Items", inventoryItems);

    const [selectedCampus, setSelectedCampus] = useState("ALL");
    const [viewItem, setViewItem] = useState<any>(null);
    const [historyData, setHistoryData] = useState<{itemName: string, history: any[]} | null>(null);

    const [filter, setFilter] = useState('');

    const filteredByConsumableAndCampus = useMemo(() => {
        const items = (inventoryItems || []).filter(item => item.itemNature === 'Consumable Item');

        return (user?.role === 'SUPER_ADMIN' && selectedCampus !== 'ALL')
            ? items.filter(item => item.campus === selectedCampus)
            : items;
    }, [inventoryItems, selectedCampus, user]);
    
    console.log("After Consumable Filter", filteredByConsumableAndCampus);

    const summary = useMemo(() => {
        return {
            total: filteredByConsumableAndCampus.length,
            available: filteredByConsumableAndCampus.reduce((acc, item) => acc + (Number(item.currentStock) || 0), 0),
            lowStock: filteredByConsumableAndCampus.filter(item => Number(item.currentStock) > 0 && Number(item.currentStock) <= Number(item.minStock)).length,
            outOfStock: filteredByConsumableAndCampus.filter(item => Number(item.currentStock) === 0).length
        };
    }, [filteredByConsumableAndCampus]);

    const getStatus = (currentStock: number, minStock: number) => {
        if (currentStock === 0) return { label: 'Out of Stock', class: 'bg-danger' };
        if (currentStock <= minStock) return { label: 'Low Stock', class: 'bg-warning text-dark' };
        return { label: 'Available', class: 'bg-success' };
    };

    const finalDisplayData = useMemo(() => {
        return filteredByConsumableAndCampus.filter((item: any) =>
            item.itemName?.toLowerCase().includes(filter.toLowerCase()) ||
            item.itemCode?.toLowerCase().includes(filter.toLowerCase())
        );
    }, [filteredByConsumableAndCampus, filter]);

    console.table(inventoryItems);
    console.table(filteredByConsumableAndCampus);
    console.table(finalDisplayData);

    console.log("Final Display", finalDisplayData);
    console.log("Selected Campus", selectedCampus);
    console.log("Current User", user);

    console.table(inventoryItems);
    console.table(filteredByConsumableAndCampus);
    console.table(finalDisplayData);

    console.log("Inventory Raw Data:", inventoryItems);
    console.log("Display Data (FilteredByConsumable):", filteredByConsumableAndCampus);
    console.log("Final Display Data:", finalDisplayData);

    return (
        <div className="d-flex flex-column h-100">
            {/* Debug Section */}
            <div className="bg-warning p-3 m-3">
                <h5>DEBUG INVENTORY DATA</h5>
                <table className="table table-sm table-bordered">
                    <thead>
                        <tr><th>ID</th><th>Item</th><th>Nature</th><th>Campus</th><th>Qty</th></tr>
                    </thead>
                    <tbody>
                        {inventoryItems.map((item: any, i: number) => (
                            <tr key={i}>
                                <td>{item.itemCode}</td>
                                <td>{item.itemName}</td>
                                <td>{item.itemNature}</td>
                                <td>{item.campus}</td>
                                <td>{item.currentStock}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <div className="flex-shrink-0 pt-3 px-4">
                <div className="card p-2 mb-3 shadow-sm border-0 rounded-3">
                    <div className="row g-2 align-items-center">
                        <div className="col-auto">
                            <h5>Inventory List</h5>
                        </div>
                        <div className="col-auto ms-auto d-flex gap-2">
                            {[
                                {t:'Total Items', v:summary.total},
                                {t:'Available Qty', v:summary.available},
                                {t:'Low Stock', v:summary.lowStock},
                                {t:'Out of Stock', v:summary.outOfStock}
                            ].map((c,i) => (
                                <div key={i} className="card px-2 py-1 text-center shadow-sm border-0 rounded-3" style={{ width: '115px', height: '62px' }}>
                                    <h6 className="text-muted mb-0" style={{ fontSize: '10px' }}>{c.t}</h6>
                                    <h5 className="mb-0" style={{ fontSize: '16px' }}>{c.v}</h5>
                                </div>
                            ))}
                        </div>
                        {user?.role === 'SUPER_ADMIN' && (
                            <div className="col-auto" style={{ width: '200px' }}>
                                <CampusFilter selectedCampus={selectedCampus} onCampusChange={setSelectedCampus} />
                            </div>
                        )}
                        <div className="col-auto">
                            <input 
                                className="form-control form-control-sm" 
                                placeholder="Search..." 
                                style={{ width: '200px' }}
                                value={filter} 
                                onChange={e => setFilter(e.target.value)} 
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-grow-1 overflow-y-auto px-4 pb-4 stock-register-scroll">
                <div className="rounded shadow-sm bg-white">
                    <table className="table table-hover table-striped table-bordered align-middle mb-0">
                        <thead className="table-light align-middle text-center" style={{ position: 'sticky', top: 0, zIndex: 1 }}>
                            <tr>
                                <th>No.</th><th>Item Code</th><th>Item Name</th><th>Category</th><th>Unit</th><th>Current Stock</th><th>Min Stock</th><th>Storage Location</th><th>Status</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {finalDisplayData.length > 0 ? (
                                finalDisplayData.map((item: any, i: number) => {
                                    const status = getStatus(item.currentStock, item.minStock);
                                    return (
                                        <tr key={i}>
                                            <td className="text-center">{i + 1}</td>
                                            <td className="text-center font-monospace">{item.itemCode}</td>
                                            <td>{item.itemName}</td>
                                            <td className="text-center">{item.category}</td>
                                            <td className="text-center">{item.unit}</td>
                                            <td className="text-end fw-bold">{item.currentStock}</td>
                                            <td className="text-center">{item.minStock}</td>
                                            <td className="text-center">{item.storageLocation}</td>
                                            <td className="text-center"><span className={`badge ${status.class} rounded-pill`}>{status.label}</span></td>
                                            <td className="text-center">
                                                <button className="btn btn-sm btn-outline-primary me-1" onClick={() => setViewItem(item)} title="View"><i className="bi bi-eye"></i></button>
                                                <button className="btn btn-sm btn-outline-secondary" onClick={() => setHistoryData({itemName: item.itemName, history: (stockRegister || []).filter((r: any) => r.itemCode === item.itemCode)})} title="History"><i className="bi bi-clock-history"></i></button>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr><td colSpan={10} className="text-center p-4">No Inventory Items Found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* View Modal */}
            {viewItem && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header"><h5>Item Details</h5><button className="btn-close" onClick={() => setViewItem(null)}></button></div>
                            <div className="modal-body">
                                <p><strong>Item:</strong> {viewItem.itemName} ({viewItem.itemCode})</p>
                                <p><strong>Category:</strong> {viewItem.category}</p>
                                <p><strong>Campus:</strong> {viewItem.campus}</p>
                                <p><strong>Stock:</strong> {viewItem.currentStock} {viewItem.unit}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            <ItemHistoryModal show={!!historyData} onClose={() => setHistoryData(null)} itemName={historyData?.itemName || ''} history={historyData?.history || []} />
        </div>
    );
};
