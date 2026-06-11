import { useState, useEffect } from 'react';
import axios from 'axios';

const causeColors = {
  Fungal: 'bg-purple-100 text-purple-700',
  Bacterial: 'bg-blue-100 text-blue-700',
  Viral: 'bg-pink-100 text-pink-700',
  Pest: 'bg-amber-100 text-amber-700',
  'Nutrient Deficiency': 'bg-teal-100 text-teal-700'
};

const severityColors = {
  Mild: 'bg-yellow-100 text-yellow-700',
  Moderate: 'bg-orange-100 text-orange-700',
  Severe: 'bg-red-100 text-red-700'
};

export default function Library() {
  const [diseases, setDiseases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCause, setFilterCause] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const params = {};
        if (search) params.search = search;
        if (filterCause) params.cause = filterCause;
        const res = await axios.get('/api/library', { params });
        setDiseases(res.data.diseases);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    const timer = setTimeout(fetch, 300);
    return () => clearTimeout(timer);
  }, [search, filterCause]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Disease Library</h1>
        <p className="text-gray-500 mt-2">{diseases.length} crop diseases &mdash; symptoms, treatments, and prevention guides</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <input
          type="text"
          placeholder="Search diseases, crops..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 min-w-64 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary-400"
        />
        <select
          value={filterCause}
          onChange={e => setFilterCause(e.target.value)}
          className="border border-gray-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary-400"
        >
          <option value="">All Causes</option>
          <option value="Fungal">Fungal</option>
          <option value="Bacterial">Bacterial</option>
          <option value="Viral">Viral</option>
          <option value="Pest">Pest</option>
          <option value="Nutrient Deficiency">Nutrient Deficiency</option>
        </select>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 gap-4">
          {Array(8).fill(0).map((_, i) => <div key={i} className="h-32 bg-gray-100 rounded-xl animate-pulse" />)}
        </div>
      ) : diseases.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No diseases found for your search.</div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {diseases.map(d => (
            <div
              key={d.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              <div
                className="p-5 cursor-pointer"
                onClick={() => setExpanded(expanded === d.id ? null : d.id)}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{d.name}</h3>
                    <p className="text-xs text-gray-400 italic">{d.scientificName}</p>
                  </div>
                  <div className="flex flex-col gap-1 items-end shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${causeColors[d.cause] || 'bg-gray-100 text-gray-600'}`}>
                      {d.cause}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${severityColors[d.severity] || 'bg-gray-100 text-gray-600'}`}>
                      {d.severity}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {d.crops.slice(0, 4).map(c => (
                    <span key={c} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{c}</span>
                  ))}
                  {d.crops.length > 4 && <span className="text-xs text-gray-400">+{d.crops.length - 4} more</span>}
                </div>
                <p className="text-sm text-gray-500 line-clamp-2">{d.description}</p>
                <p className="text-xs text-primary-600 mt-2">{expanded === d.id ? 'Show less ▲' : 'Show more ▼'}</p>
              </div>

              {expanded === d.id && (
                <div className="border-t border-gray-100 p-5 bg-gray-50 space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Symptoms</h4>
                    <ul className="space-y-1">
                      {d.symptoms.map((s, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-primary-500 shrink-0">•</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Treatments</h4>
                    <ul className="space-y-1.5">
                      {d.treatments.map((t, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className={`text-xs px-1.5 py-0.5 rounded shrink-0 ${t.type === 'Organic' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {t.type}
                          </span>
                          {t.action}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800 mb-2">Prevention</h4>
                    <ul className="space-y-1">
                      {d.prevention.map((p, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                          <span className="text-green-500 shrink-0">✓</span> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs font-semibold text-amber-700 mb-0.5">Yield Impact</p>
                    <p className="text-sm text-amber-600">{d.yieldImpact}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
