import { useState } from 'react';
import { Zap } from 'lucide-react';

export default function IPInput({ onCalculate }) {
  const [ip, setIp] = useState('192.168.1.0');
  const [cidr, setCidr] = useState('24');
  const [error, setError] = useState('');

  const handleCalculate = () => {
    if (!ip.trim()) {
      setError('Enter IP address');
      return;
    }
    setError('');
    onCalculate(ip, cidr);
  };

  return (
    <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-8 rounded-lg shadow-2xl">
      <h2 className="text-3xl font-bold text-white mb-6">🌐 Subnet Calculator</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-white font-semibold mb-2">IP Address</label>
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="192.168.1.0"
            className="w-full px-4 py-3 bg-gray-800 text-white border-2 border-cyan-500 rounded-lg focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-white font-semibold mb-2">CIDR (/)</label>
          <input
            type="number"
            value={cidr}
            onChange={(e) => setCidr(e.target.value)}
            min="0"
            max="32"
            className="w-full px-4 py-3 bg-gray-800 text-white border-2 border-cyan-500 rounded-lg focus:outline-none"
          />
        </div>

        {error && <p className="text-red-400">{error}</p>}

        <button
          onClick={handleCalculate}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <Zap size={20} />
          Calculate
        </button>
      </div>
    </div>
  );
}