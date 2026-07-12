import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ViewTransactionModal } from '../../components/Inventory/ViewTransactionModal';
import { ItemHistoryModal } from '../../components/Inventory/ItemHistoryModal';
import { GRNHistoryModal } from '../../components/Inventory/GRNHistoryModal';
import { CampusFilter } from '../../components/Common/CampusFilter';
import { useCampusFilteredStockRegister } from '../../hooks/useCampusFilteredStockRegister';
import { useCampusFilteredInventory } from '../../hooks/useCampusFilteredInventory';

export const StockRegisterPage = () => {
    const { user } = useAuth();
    const { stockRegister } = useCampusFilteredStockRegister();
    const { inventoryItems } = useCampusFilteredInventory();
    
    const [filter, setFilter] = useState('');
    const [selectedCampus, setSelectedCampus] = useState("ALL");
    const [viewData, setViewData] = useState<any>(null);
    const [historyData, setHistoryData] = useState<{itemName: string, history: any[]} | null>(null);
    const [auditData, setAuditData] = useState<any>(null);

    const summary = useMemo(() => ({
        total: inventoryItems?.length || 0,
        available: inventoryItems?.reduce((acc: number, item: any) => acc + (Number(item.currentStock) || 0), 0) || 0,
        lowStock: inventoryItems?.filter((item: any) => Number(item.currentStock) <= (Number(item.minStock) || 0)).length || 0
    }), [inventoryItems]);

    const filteredData = useMemo(() => {
        let data = stockRegister;
        
        // Apply Campus Filter for Super Admin
        if (user?.role === 'SUPER_ADMIN' && selectedCampus !== 'ALL') {
            data = data.filter((entry: any) => entry.campus === selectedCampus);
        }

        // Apply Search Filter
        return data?.filter((entry: any) => 
            entry.itemName?.toLowerCase().includes(filter.toLowerCase()) ||
            entry.itemCode?.toLowerCase().includes(filter.toLowerCase()) ||
            entry.grnNumber?.toLowerCase().includes(filter.toLowerCase())
        ) || [];
    }, [stockRegister, filter, user, selectedCampus]);

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    const formatType = (type: string) => {
        return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
    };

    const loadData = () => {}; // Refresh button placeholder

    return (
        <div className="d-flex flex-column h-100">
            <div className="flex-shrink-0 pt-3 px-4">
                <div className="card p-2 mb-3 shadow-sm border-0 rounded-3">
                    <div className="row g-2 align-items-center">
                        <div className="col-auto" style={{ width: '300px' }}>
                            <input 
                                className="form-control" 
                                placeholder="Search (Item/Code/Ref#)..." 
                                value={filter} 
                                onChange={e => setFilter(e.target.value)} 
                            />
                        </div>
                        <div className="col-auto">
                            <button className="btn btn-primary" onClick={loadData}>Refresh</button>
                        </div>
                        {user?.role === 'SUPER_ADMIN' && (
                            <div className="col-auto" style={{ width: '200px' }}>
                                <CampusFilter selectedCampus={selectedCampus} onCampusChange={setSelectedCampus} />
                            </div>
                        )}
                        
                        <div className="col-auto ms-auto d-flex gap-2">
                            {[
                                {t:'Total Items', v:summary.total},
                                {t:'Available Stock', v:summary.available},
                                {t:'Low Stock', v:summary.lowStock}
                            ].map((c,i) => (
                                <div key={i}>
                                    <div className="card px-2 py-1 text-center shadow-sm border-0 rounded-3" style={{ width: '115px', height: '62px' }}>
                                        <h6 className="text-muted mb-0" style={{ fontSize: '10px' }}>{c.t}</h6>
                                        <h5 className="mb-0" style={{ fontSize: '16px' }}>{c.v}</h5>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-grow-1 overflow-y-auto px-4 pb-4 stock-register-scroll">
                <div className="rounded shadow-sm bg-white">
                    <table className="table table-hover table-striped table-bordered align-middle mb-0">
                        <thead className="table-light align-middle text-center">
                            <tr>
                                <th style={{ width: '120px' }}>Date</th>
                                <th className="text-start">Item</th>
                                <th>Item Nature</th>
                                <th>Type</th>
                                <th>Campus</th>
                                <th>Ref#</th>
                                <th className="text-end">Opening</th>
                                <th>In</th>
                                <th>Out</th>
                                <th className="text-end">Closing</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.length > 0 ? filteredData.map((entry: any, i: number) => (
                                <tr key={i}>
                                    <td className="text-center">{formatDate(entry.date)}</td>
                                    <td className="text-truncate" style={{ maxWidth: '200px' }} title={entry.itemName}>{entry.itemName}</td>
                                    <td className="text-center">
                                        <span className={`badge ${entry.itemNature === 'Consumable Item' ? 'bg-success' : 'bg-primary'}`}>
                                            {entry.itemNature || 'N/A'}
                                        </span>
                                    </td>
                                    <td className="text-center"><span className="badge bg-primary">{formatType(entry.transactionType)}</span></td>
                                    <td className="text-center">{entry.campus || 'Legacy'}</td>
                                    <td className="text-center font-monospace">{entry.grnNumber || '-'}</td>
                                    <td className="text-end fw-bold">{entry.openingStock}</td>
                                    <td className="text-center text-success fw-bold">{entry.qtyReceived || 0}</td>
                                    <td className="text-center text-danger fw-bold">{entry.qtyIssued || 0}</td>
                                    <td className="text-end fw-bold bg-light">{entry.closingStock}</td>
                                    <td className="text-center">
                                        <button className="btn btn-sm btn-outline-primary me-1" onClick={() => setViewData(entry)} title="View"><i className="bi bi-eye"></i></button>
                                        <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setHistoryData({itemName: entry.itemName, history: stockRegister.filter(e => e.itemName === entry.itemName)})} title="Item History"><i className="bi bi-clock-history"></i> Item History</button>
                                        <button className="btn btn-sm btn-outline-dark" onClick={() => setAuditData(entry)} title="GRN History"><i className="bi bi-journal-text"></i> GRN History</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan={10} className="text-center p-4">No Stock Register Records Found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ViewTransactionModal show={!!viewData} onClose={() => setViewData(null)} data={viewData} />
            <ItemHistoryModal show={!!historyData} onClose={() => setHistoryData(null)} itemName={historyData?.itemName || ''} history={historyData?.history || []} />
            <GRNHistoryModal show={!!auditData} onClose={() => setAuditData(null)} data={auditData} />
        </div>
    );
};
