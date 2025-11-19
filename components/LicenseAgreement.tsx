import React from 'react';
import { FileText, CheckCircle } from 'lucide-react';

interface LicenseAgreementProps {
  onAccept: () => void;
}

const LicenseAgreement: React.FC<LicenseAgreementProps> = ({ onAccept }) => {
  return (
    <div className="relative min-h-screen bg-gray-900 flex flex-col justify-center items-center p-4 overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 -left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob"></div>
      <div aria-hidden="true" className="absolute top-1/4 -right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob [animation-delay:2s]"></div>
      <div aria-hidden="true" className="absolute -bottom-1/4 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob [animation-delay:4s]"></div>
      
      <div className="relative z-10 max-w-2xl w-full mx-auto bg-gray-800/80 backdrop-blur-sm p-8 sm:p-12 rounded-2xl shadow-2xl border border-gray-700">
        <div className="flex justify-center items-center mb-6">
          <div className="flex items-center justify-center h-16 w-16 bg-cyan-500/20 rounded-full border-2 border-cyan-500/50">
            <FileText className="w-8 h-8 text-cyan-400" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-white text-center mb-4">License Agreement</h1>
        <p className="text-gray-400 text-center mb-8">
          Please review and accept the terms of use before proceeding.
        </p>

        <div className="bg-gray-900/50 p-6 rounded-lg text-left max-h-64 overflow-y-auto space-y-4 text-gray-300 text-sm">
           <h2 className="text-lg font-semibold text-white">Terms of Service</h2>
           <p>Welcome to OFI Inventory Optimization. By using our software, you agree to be bound by these terms.</p>
           <p><strong>1. License Grant:</strong> We grant you a non-exclusive, non-transferable license to use this software for your internal business purposes. This license is granted for a period of five (5) years from the date of your first use ("License Term").</p>
           <p><strong>2. Restrictions:</strong> You may not sublicense, rent, lease, or otherwise transfer your rights in the software. You may not reverse engineer, decompile, or disassemble the software.</p>
           <p><strong>3. Expiration:</strong> Upon the expiration of the License Term (5 years), your right to use the software will automatically terminate. You will need to contact support to renew your license to continue using the service.</p>
           <p><strong>4. Disclaimer of Warranty:</strong> The software is provided "as is" without warranty of any kind. We do not warrant that the software will meet your requirements or that its operation will be uninterrupted or error-free.</p>
           <p>By clicking "Accept & Continue", you acknowledge that you have read, understood, and agree to be bound by these terms.</p>
        </div>
        
        <button 
          onClick={onAccept}
          className="mt-8 inline-flex items-center justify-center w-full py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-800"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          Accept & Continue
        </button>
      </div>
       <p className="absolute bottom-4 text-sm text-gray-600">Developed by Kunlex | OFI Inventory Optimization © {new Date().getFullYear()}</p>
    </div>
  );
};

export default LicenseAgreement;
