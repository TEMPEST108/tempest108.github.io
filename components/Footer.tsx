import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forge-black border-t border-forge-metal py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-gray-500 font-mono text-xs">
          © {new Date().getFullYear()} BEZALEL'S_FORGE. All assets secured.
        </div>
        <div className="flex gap-6 text-xs font-mono text-gray-600">
          <a href="#" className="hover:text-forge-magma transition-colors">PROTOCOL_7</a>
          <a href="#" className="hover:text-forge-magma transition-colors">PRIVACY_NODE</a>
          <a href="#" className="hover:text-forge-magma transition-colors">SYSTEM_STATUS</a>
        </div>
      </div>
    </footer>
  );
};