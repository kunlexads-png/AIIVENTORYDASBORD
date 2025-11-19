import React from 'react';
import { ShieldAlert } from 'lucide-react';

const LicenseExpiredScreen: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gray-900 flex flex-col justify-center items-center p-4 text-center overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 -left-1/4 w-96 h-96 bg-red-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob"></div>
      <div aria-hidden="true" className="absolute -bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob [animation-delay:2s]"></div>

      <div className="relative z-10 max-w-lg w-full mx-auto bg-gray-800/80 backdrop-blur-sm p-8 sm:p-12 rounded-2xl shadow-2xl border border-red-500/30">
        <div className="flex justify-center items-center mb-6">
          <div className="flex items-center justify-center h-16 w-16 bg-red-500/20 rounded-full border-2 border-red-500/50">
            <ShieldAlert className="w-8 h-8 text-red-400" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-red-400 mb-4">License Expired</h1>
        <p className="text-gray-300 mb-8">
          Your license for OFI Inventory Optimization has expired. Access to the dashboard and its features has been disabled.
        </p>

        <div className="bg-gray-900/50 p-6 rounded-lg text-left">
           <h2 className="text-lg font-semibold text-white mb-3">How to Renew</h2>
           <p className="text-gray-400 text-sm">
             To continue using the service and ensure your inventory remains optimized, please contact our support team to renew your license.
           </p>
           <a 
              href="mailto:support@ofi-inventory.com?subject=License%20Renewal%20Request"
              className="mt-4 inline-block w-full py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
              Contact Support to Renew
           </a>
        </div>
      </div>
      <p className="absolute bottom-4 text-sm text-gray-600">Developed by Kunlex | OFI Inventory Optimization © {new Date().getFullYear()}</p>
    </div>
  );
};

export default LicenseExpiredScreen;