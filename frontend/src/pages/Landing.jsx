import { Link } from 'react-router-dom';

const steps = [
  { num: '01', title: 'Upload Photo', desc: 'Take a clear photo of the affected crop leaf or plant part and upload it.' },
  { num: '02', title: 'AI Analysis', desc: 'Our AI analyzes the image using advanced vision models to identify diseases.' },
  { num: '03', title: 'Get Treatment', desc: 'Receive detailed diagnosis with step-by-step organic and chemical treatment plans.' }
];

const diseases = [
  { name: 'Wheat Rust', cause: 'Fungal', severity: 'Severe', color: 'red' },
  { name: 'Rice Blast', cause: 'Fungal', severity: 'Severe', color: 'red' },
  { name: 'Mosaic Virus', cause: 'Viral', severity: 'Moderate', color: 'orange' },
  { name: 'Aphid Infestation', cause: 'Pest', severity: 'Mild', color: 'yellow' },
  { name: 'Late Blight', cause: 'Fungal', severity: 'Severe', color: 'red' },
  { name: 'Nitrogen Deficiency', cause: 'Nutrient', severity: 'Mild', color: 'yellow' }
];

const severityColors = {
  red: 'bg-red-100 text-red-700',
  orange: 'bg-orange-100 text-orange-700',
  yellow: 'bg-yellow-100 text-yellow-700'
};

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-500 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Powered by Groq AI Vision
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Detect Crop Diseases<br />
            <span className="text-primary-100">in Seconds</span>
          </h1>
          <p className="text-lg text-primary-100 mb-10 max-w-2xl mx-auto">
            Upload a photo of your crop. Get instant AI-powered disease identification with actionable treatment recommendations to save your harvest.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/scan"
              className="bg-white text-primary-700 font-semibold px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors text-lg"
            >
              Scan Your Crop Now
            </Link>
            <Link
              to="/library"
              className="border-2 border-white/50 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg"
            >
              Browse Disease Library
            </Link>
          </div>
          <p className="text-primary-200 text-sm mt-6">No account needed &mdash; 3 free scans for guests</p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary-600">20+</div>
            <div className="text-sm text-gray-500 mt-1">Diseases Covered</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">95%</div>
            <div className="text-sm text-gray-500 mt-1">Detection Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">&lt;10s</div>
            <div className="text-sm text-gray-500 mt-1">Analysis Time</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(s => (
              <div key={s.num} className="text-center">
                <div className="w-14 h-14 bg-primary-600 text-white text-xl font-bold rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {s.num}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Diseases */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Common Crop Diseases</h2>
            <Link to="/library" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all &rarr;
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {diseases.map(d => (
              <div key={d.name} className="border border-gray-200 rounded-xl p-4 hover:border-primary-300 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-gray-800">{d.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${severityColors[d.color]}`}>
                    {d.severity}
                  </span>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{d.cause}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-primary-700 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Protect Your Harvest Today</h2>
          <p className="text-primary-200 mb-8">Join farmers using AI to detect diseases early and save their crops.</p>
          <Link
            to="/register"
            className="bg-white text-primary-700 font-semibold px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors text-lg inline-block"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
