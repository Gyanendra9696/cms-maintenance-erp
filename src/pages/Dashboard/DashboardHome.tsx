export const DashboardHome = () => {
  const cards = [
    { title: 'Total Users', value: '150' },
    { title: 'Active Users', value: '120' },
    { title: 'Inactive Users', value: '30' },
    { title: 'Total Roles', value: '5' },
  ];

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>
      <div className="row">
        {cards.map((card, index) => (
          <div key={index} className="col-md-3 mb-3">
            <div className="card shadow-sm p-3">
              <div className="card-title text-muted">{card.title}</div>
              <div className="card-text h3">{card.value}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card mt-4 p-3 shadow-sm">
        <h5>Recent User Activity</h5>
        <p>User list activity placeholder...</p>
      </div>
    </div>
  );
};
