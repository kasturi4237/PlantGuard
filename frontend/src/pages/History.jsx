import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const severityColors = {
  None: 'bg-green-100 text-green-700',
  Mild: 'bg-yellow-100 text-yellow-700',
  Moderate: 'bg-orange-100 text-orange-700',
  Severe: 'bg-red-100 text-red-700'
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function History() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [scans, setScans] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ crop: '', severity: '' });

  useEffect(() => {
    if (!authLoading && !user) navigate('/login');
  }, [user, authLoading]);

  useEffect(() => {
    if (!user) return;
    fetchHistory();
  }, [user, page, filters]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const params = { page, ...filters };
      Object.keys(params).forEach(k => !params[k] && delete params[k]);
      const res = await axios.get('/api/scan/history', { params });
      setScans(res.data.scans);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (key, val) => {
    setFilters(f => ({ ...f, [key]: val }));
    setPage(1);
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>;
  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Scan History</h1>
          <p className="text-gray-500 mt-1">{total} total scans</p>
        </div>
        <Link
          to="/scan"
          className="bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
        >
          + New Scan
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Filter by crop..."
          value={filters.crop}
          onChange={e => handleFilter('crop', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-400 w-48"
        />
        <select
          value={filters.severity}
          onChange={e => handleFilter('severity', e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-400"
        >
          <option value="">All Severities</option>
          <option value="None">Healthy</option>
          <option value="Mild">Mild</option>
          <option value="Moderate">Moderate</option>
          <option value="Severe">Severe</option>
        </select>
        {(filters.crop || filters.severity) && (
          <button
            onClick={() => { setFilters({ crop: '', severity: '' }); setPage(1); }}
            className="text-sm text-gray-500 hover:text-red-500 transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-56 animate-pulse" />
          ))}
        </div>
      ) : scans.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">🌱</div>
          <p className="text-gray-500 mb-4">No scans found</p>
          <Link to="/scan" className="text-primary-600 hover:text-primary-700 font-medium">
            Run your first scan &rarr;
          </Link>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {scans.map(scan => (
              <div key={scan._id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-36 bg-gray-100 overflow-hidden">
                  <img
                    src={scan.imageUrl}
                    alt="Scan"
                    className="w-full h-full object-cover"
                    onError={e => { e.target.src = ''; e.target.parentElement.innerHTML = '<div class="h-full flex items-center justify-center text-gray-300 text-3xl">🌿</div>'; }}
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-semibold text-gray-800 text-sm truncate">
                      {scan.cropType || 'Unknown Crop'}
                    </p>
                    <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${severityColors[scan.severity] || 'bg-gray-100 text-gray-600'}`}>
                      {scan.severity === 'None' ? 'Healthy' : scan.severity || '—'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mb-2">
                    {scan.diseaseName || (scan.isHealthy ? 'No disease detected' : '—')}
                  </p>
                  <p className="text-xs text-gray-400">{formatDate(scan.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>

          {pages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>
              <span className="px-4 py-2 text-sm text-gray-600">
                Page {page} of {pages}
              </span>
              <button
                disabled={page === pages}
                onClick={() => setPage(p => p + 1)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
