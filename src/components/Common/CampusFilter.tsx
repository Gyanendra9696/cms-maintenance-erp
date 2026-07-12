export const CampusFilter = ({ selectedCampus, onCampusChange }: { selectedCampus: string, onCampusChange: (c: string) => void }) => {
    const campuses = ['GN-I', 'GN-II', 'Ayodhya'];
    return (
        <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Campus:</span>
            <select className="form-select form-select-sm" style={{ width: '150px' }} value={selectedCampus} onChange={(e) => onCampusChange(e.target.value)}>
                <option value="ALL">All Campuses</option>
                {campuses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
    );
};
