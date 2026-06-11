import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const GUEST_SESSION_KEY = 'cg_guest_session';

function getGuestSession() {
  let s = localStorage.getItem(GUEST_SESSION_KEY);
  if (!s) {
    s = `guest_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(GUEST_SESSION_KEY, s);
  }
  return s;
}

const severityConfig = {
  None: { color: 'bg-green-100 text-green-700 border-green-200', label: 'Healthy' },
  Mild: { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', label: 'Mild' },
  Moderate: { color: 'bg-orange-100 text-orange-700 border-orange-200', label: 'Moderate' },
  Severe: { color: 'bg-red-100 text-red-700 border-red-200', label: 'Severe' }
};

const urgencyConfig = {
  'Monitor': { color: 'bg-blue-100 text-blue-700', icon: '👁' },
  'Act Within Week': { color: 'bg-orange-100 text-orange-700', icon: '⚠' },
  'Immediate Action Required': { color: 'bg-red-100 text-red-700', icon: '🚨' }
};

const loadingSteps = [
  'Uploading image...',
  'Analyzing crop type...',
  'Detecting disease patterns...',
  'Generating treatment plan...'
];

export default function Scan() {
  const { user } = useAuth();
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onDrop = useCallback((accepted) => {
    if (accepted.length === 0) return;
    const f = accepted[0];
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setError('');
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': [], 'image/png': [], 'image/webp': [] },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
    onDropRejected: () => setError('Invalid file. Use JPEG, PNG, or WEBP under 10MB.')
  });

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    setResult(null);

    let stepIdx = 0;
    const stepInterval = setInterval(() => {
      stepIdx = Math.min(stepIdx + 1, loadingSteps.length - 1);
      setLoadingStep(stepIdx);
    }, 800);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const headers = {};
      if (!user) headers['x-guest-session'] = getGuestSession();

      const res = await axios.post('/api/scan/analyze', formData, { headers });
      setResult(res.data.scan);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
      setLoadingStep(0);
    }
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError('');
  };

  const sev = result ? (severityConfig[result.severity] || severityConfig.None) : null;
  const urg = result?.urgency ? (urgencyConfig[result.urgency] || urgencyConfig['Monitor']) : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Crop Disease Detector</h1>
        <p className="text-gray-500 mt-2">Upload a clear photo of your crop to get instant AI diagnosis</p>
      </div>

      {!result && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          {!preview ? (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
                isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
              }`}
            >
              <input {...getInputProps()} />
              <div className="text-5xl mb-4">🌿</div>
              <p className="text-lg font-medium text-gray-700 mb-1">
                {isDragActive ? 'Drop your image here' : 'Drag & drop a crop photo'}
              </p>
              <p className="text-sm text-gray-500 mb-4">or click to browse files</p>
              <p className="text-xs text-gray-400">JPEG, PNG, WEBP up to 10MB</p>
              {!user && (
                <p className="text-xs text-amber-600 mt-3 bg-amber-50 px-3 py-1.5 rounded-full inline-block">
                  Guest mode: 3 free scans &mdash; <Link to="/register" className="underline">Sign up</Link> for unlimited
                </p>
              )}
            </div>
          ) : (
            <div>
              <div className="relative mb-4">
                <img src={preview} alt="Preview" className="w-full max-h-72 object-contain rounded-xl bg-gray-100" />
                <button
                  onClick={reset}
                  className="absolute top-2 right-2 bg-white border border-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-gray-500 hover:text-red-500 shadow-sm"
                >
                  ✕
                </button>
              </div>
              <p className="text-sm text-gray-500 mb-4">{file?.name}</p>
              <button
                onClick={analyze}
                disabled={loading}
                className="w-full bg-primary-600 text-white font-semibold py-3 rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-60"
              >
                {loading ? 'Analyzing...' : 'Analyze Crop'}
              </button>
            </div>
          )}
        </div>
      )}

      {loading && (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-700 font-medium mb-2">{loadingSteps[loadingStep]}</p>
          <div className="flex justify-center gap-1 mt-3">
            {loadingSteps.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i <= loadingStep ? 'bg-primary-500 w-8' : 'bg-gray-200 w-4'}`} />
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm mb-6">
          {error}
          {error.includes('Guest limit') && (
            <span> <Link to="/register" className="font-medium underline">Register now</Link> for unlimited scans.</span>
          )}
        </div>
      )}

      {result && !loading && (
        <div className="space-y-4">
          {/* Header Card */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="flex flex-col sm:flex-row">
              <div className="sm:w-56 shrink-0">
                <img
                  src={result.imageUrl}
                  alt="Scanned crop"
                  className="w-full h-48 sm:h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Detected Crop</p>
                    <h2 className="text-2xl font-bold text-gray-900">{result.cropType || 'Unknown'}</h2>
                  </div>
                  {sev && (
                    <span className={`text-sm font-medium px-3 py-1 rounded-full border ${sev.color}`}>
                      {sev.label}
                    </span>
                  )}
                </div>

                {result.error ? (
                  <p className="text-red-600 text-sm">{result.error}</p>
                ) : result.isHealthy ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                    <p className="text-green-700 font-medium">Your crop appears healthy!</p>
                    <p className="text-green-600 text-sm mt-0.5">No disease detected. Continue regular monitoring.</p>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{result.diseaseName}</h3>
                    {result.scientificName && (
                      <p className="text-sm italic text-gray-500 mb-2">{result.scientificName}</p>
                    )}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {result.confidenceScore && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {result.confidenceScore}% confidence
                        </span>
                      )}
                      {result.cause && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {result.cause}
                        </span>
                      )}
                      {result.affectedAreaPercent > 0 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          ~{result.affectedAreaPercent}% affected
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {urg && !result.isHealthy && (
                  <div className={`mt-3 inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full ${urg.color}`}>
                    <span>{urg.icon}</span>
                    <span>{result.urgency}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {!result.isHealthy && !result.error && (
            <>
              {/* Symptoms */}
              {result.symptoms?.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900 mb-3 text-lg">Observed Symptoms</h3>
                  <ul className="space-y-2">
                    {result.symptoms.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                        <span className="text-primary-500 mt-0.5 shrink-0">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Treatment Steps */}
              {result.treatmentSteps?.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-semibold text-gray-900 mb-4 text-lg">Treatment Plan</h3>
                  <div className="space-y-3">
                    {result.treatmentSteps.map((t, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-7 h-7 bg-primary-100 text-primary-700 text-xs font-bold rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          {t.step || i + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-700 text-sm">{t.action}</p>
                          <span className={`text-xs mt-1 inline-block px-2 py-0.5 rounded-full ${
                            t.type === 'Organic' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {t.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Prevention + Yield Impact */}
              <div className="grid sm:grid-cols-2 gap-4">
                {result.preventiveMeasures?.length > 0 && (
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-900 mb-3 text-lg">Prevention</h3>
                    <ul className="space-y-2">
                      {result.preventiveMeasures.map((m, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                          <span className="text-green-500 mt-0.5 shrink-0">✓</span> {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {result.yieldImpact && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
                    <h3 className="font-semibold text-amber-800 mb-2 text-lg">Yield Impact Warning</h3>
                    <p className="text-amber-700 text-sm">{result.yieldImpact}</p>
                  </div>
                )}
              </div>
            </>
          )}

          <button
            onClick={reset}
            className="w-full border border-gray-300 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-50 transition-colors"
          >
            Scan Another Crop
          </button>
        </div>
      )}
    </div>
  );
}
