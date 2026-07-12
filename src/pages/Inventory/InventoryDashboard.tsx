export const InventoryDashboard = () => {
  const cards = [
    { title: 'Total Categories', value: '15', icon: 'bi-grid' },
    { title: 'Total Items', value: '1,200', icon: 'bi-box-seam' },
    { title: 'Total Vendors', value: '45', icon: 'bi-people' },
    { title: 'Low Stock', value: '25', icon: 'bi-exclamation-triangle' },
    { title: 'Total Locations', value: '10', icon: 'bi-geo-alt' },
  ];

  return (
    <div>
      <h3 className="mb-4">Inventory Dashboard</h3>
      <div className="row">
        {cards.map((card, index) => (
          <div key={index} className="col-md-3 mb-3">
            <div className="card shadow-sm border-0 p-3">
              <div className="d-flex align-items-center">
                <i className={`bi ${card.icon} fs-2 text-primary me-3`}></i>
                <div>
                  <div className="text-muted small">{card.title}</div>
                  <div className="h4 m-0">{card.value}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="card shadow-sm border-0 mt-4 p-3">
        <h5>Quick Actions</h5>
        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-outline-primary">Add Category</button>
          <button className="btn btn-outline-primary">Add Item</button>
          <button className="btn btn-outline-primary">Add Vendor</button>
          <button className="btn btn-outline-primary">Search Item</button>
        </div>
      </div>
    </div>
  );
};
