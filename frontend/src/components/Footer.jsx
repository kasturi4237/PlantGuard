import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary-600 rounded-md flex items-center justify-center">
              <span className="text-white text-xs font-bold">C</span>
            </div>
            <span className="text-white font-semibold">CropGuard</span>
            <span className="text-xs text-gray-500">AI-powered crop disease detection</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link to="/scan" className="hover:text-white transition-colors">Detect Disease</Link>
            <Link to="/library" className="hover:text-white transition-colors">Disease Library</Link>
            <Link to="/register" className="hover:text-white transition-colors">Sign Up Free</Link>
          </div>
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} CropGuard. Powered by Groq AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
