export const ItemHistoryModal = ({ show, onClose, itemName, history }: { show: boolean, onClose: () => void, itemName: string, history: any[] }) => {
    if (!show) return null;
    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-xl">
                <div className="modal-content">
                    <div className="modal-header"><h5>Item Ledger: {itemName}</h5><button className="btn-close" onClick={onClose}></button></div>
                    <div className="modal-body">
                        <table className="table">
                            <thead><tr><th>Date</th><th>Type</th><th>In</th><th>Out</th><th>Closing</th></tr></thead>
                            <tbody>
                                {history.map((h, i) => <tr key={i}><td>{h.date}</td><td>{h.transactionType}</td><td>{h.qtyReceived || 0}</td><td>{h.qtyIssued || 0}</td><td>{h.closingStock}</td></tr>)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
