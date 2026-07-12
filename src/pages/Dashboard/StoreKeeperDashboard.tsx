import { useCampusFilteredGRN } from '../../hooks/useCampusFilteredGRN';
import { useCampusFilteredInventory } from '../../hooks/useCampusFilteredInventory';

export const StoreKeeperDashboard = () => {
  const { grns } = useCampusFilteredGRN();
  const { inventoryItems } = useCampusFilteredInventory();

  const totalGrns = grns.length;
  const todayReceipts = grns.filter(g => g.date === new Date().toISOString().split('T')[0]).length;

  const totalItems = inventoryItems.length;
  const lowStock = inventoryItems.filter(item => Number(item.currentStock) <= 10).length;

  const cards = [
    { title: 'Total Items', value: totalItems.toString(), icon: 'bi-box-seam', trend: '' },
    { title: 'Low Stock', value: lowStock.toString(), icon: 'bi-exclamation-triangle', trend: '' },
    { title: 'Total GRNs', value: totalGrns.toString(), icon: 'bi-receipt', trend: '' },
    { title: 'Today\'s Receipt', value: todayReceipts.toString(), icon: 'bi-truck', trend: '' },
  ];

  const quickActions = ['Goods Receipt', 'Issue Material', 'Stock Register', 'Stock Verification', 'Search Item', 'Generate Report'];

  return (
    <div>
      <div className="row">
        {cards.map((card, index) => (
          <div key={index} className="col-md-3 mb-3">
            <div className="card shadow-sm border-0 rounded-3 p-3 h-100">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <i className={`bi ${card.icon} fs-3 text-primary`}></i>
              </div>
              <div className="card-title text-muted">{card.title}</div>
              <div className="card-text h3">{card.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row mt-4">
        <div className="col-md-9">
            <div className="card shadow-sm border-0 rounded-3 p-3">
                <h5>Recent Stock Activity</h5>
                <table className="table table-hover mt-3">
                    <thead><tr><th>Date</th><th>GRN No</th><th>Status</th></tr></thead>
                    <tbody>
                        {grns.slice(-5).map((grn: any, i: number) => (
                            <tr key={i}><td>{grn.date}</td><td>{grn.grnNumber}</td><td><span className="badge bg-success">{grn.status}</span></td></tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        <div className="col-md-3">
            <div className="card shadow-sm border-0 rounded-3 p-3">
                <h5>Quick Actions</h5>
                <div className="d-grid gap-2 mt-3">
                    {quickActions.map(action => <button key={action} className="btn btn-outline-primary">{action}</button>)}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
