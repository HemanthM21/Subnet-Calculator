import { useState } from 'react';
import { Copy, Check, Zap, Globe, Wifi } from 'lucide-react';

// Utility functions
const ipToBinary = (ip) => {
  return ip.split('.').map(octet => 
    parseInt(octet).toString(2).padStart(8, '0')
  ).join('');
};

const binaryToIp = (binary) => {
  const octets = [];
  for (let i = 0; i < 32; i += 8) {
    octets.push(parseInt(binary.substr(i, 8), 2));
  }
  return octets.join('.');
};

const cidrToSubnetMask = (cidr) => {
  const mask = [];
  let remaining = cidr;
  for (let i = 0; i < 4; i++) {
    let octet = 0;
    for (let j = 0; j < 8; j++) {
      if (remaining > 0) {
        octet = (octet << 1) | 1;
        remaining--;
      } else {
        octet = octet << 1;
      }
    }
    mask.push(octet);
  }
  return mask.join('.');
};

const getNetworkAddress = (ip, cidr) => {
  const ipBinary = ipToBinary(ip);
  const networkBinary = ipBinary.substring(0, cidr) + '0'.repeat(32 - cidr);
  return binaryToIp(networkBinary);
};

const getBroadcastAddress = (ip, cidr) => {
  const ipBinary = ipToBinary(ip);
  const broadcastBinary = ipBinary.substring(0, cidr) + '1'.repeat(32 - cidr);
  return binaryToIp(broadcastBinary);
};

const getFirstUsableIp = (ip, cidr) => {
  if (cidr === 31 || cidr === 32) return getNetworkAddress(ip, cidr);
  const networkAddr = getNetworkAddress(ip, cidr);
  const octets = networkAddr.split('.');
  octets[3] = parseInt(octets[3]) + 1;
  return octets.join('.');
};

const getLastUsableIp = (ip, cidr) => {
  if (cidr === 31 || cidr === 32) return getBroadcastAddress(ip, cidr);
  const broadcastAddr = getBroadcastAddress(ip, cidr);
  const octets = broadcastAddr.split('.');
  octets[3] = parseInt(octets[3]) - 1;
  return octets.join('.');
};

const getUsableHosts = (cidr) => {
  if (cidr === 31) return 2;
  if (cidr === 32) return 1;
  return Math.pow(2, 32 - cidr) - 2;
};

const isValidIp = (ip) => {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  return parts.every(part => {
    const num = parseInt(part);
    return num >= 0 && num <= 255;
  });
};

const calculateSubnet = (ip, cidr) => {
  if (!isValidIp(ip)) return { error: 'Invalid IP address' };
  if (cidr < 0 || cidr > 32) return { error: 'CIDR must be 0-32' };

  return {
    ipAddress: ip,
    cidr: cidr,
    subnetMask: cidrToSubnetMask(cidr),
    networkAddress: getNetworkAddress(ip, cidr),
    broadcastAddress: getBroadcastAddress(ip, cidr),
    firstUsableIp: getFirstUsableIp(ip, cidr),
    lastUsableIp: getLastUsableIp(ip, cidr),
    usableHosts: getUsableHosts(cidr),
    totalHosts: Math.pow(2, 32 - cidr),
    cidrNotation: `${ip}/${cidr}`
  };
};

// Main Component
export default function SubnetCalculator() {
  const [ip, setIp] = useState('192.168.1.0');
  const [cidr, setCidr] = useState('24');
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(null);

  const handleCalculate = () => {
    if (!ip.trim()) {
      setError('Please enter an IP address');
      return;
    }
    setError('');
    const result = calculateSubnet(ip, cidr);
    setResults(result);
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const ResultCard = ({ icon: Icon, label, value, copyKey }) => (
    <div className="bg-gradient-to-br from-slate-700 to-slate-800 p-4 rounded-xl border border-cyan-500/30 hover:border-cyan-500/60 transition">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={18} className="text-cyan-400" />
        <p className="text-slate-400 text-sm font-semibold">{label}</p>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-white text-lg font-mono font-bold">{value}</p>
        <button
          onClick={() => copyToClipboard(value, copyKey)}
          className="text-cyan-400 hover:text-green-400 hover:scale-110 transition"
          title="Copy to clipboard"
        >
          {copied === copyKey ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6 md:p-12">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Globe size={40} className="text-cyan-400 animate-bounce" />
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight">
              Subnet<span className="text-cyan-400">.</span>Calc
            </h1>
          </div>
          <p className="text-slate-300 text-lg md:text-xl">Calculate subnets, IP ranges, and CIDR notation in seconds</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          {/* Input Section */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-2xl sticky top-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Zap size={24} className="text-yellow-400" />
                Input Details
              </h2>

              <div className="space-y-6">
                {/* IP Input */}
                <div>
                  <label className="block text-cyan-400 font-bold mb-3 text-sm uppercase tracking-wide">
                    IPv4 Address
                  </label>
                  <input
                    type="text"
                    value={ip}
                    onChange={(e) => setIp(e.target.value)}
                    placeholder="192.168.1.0"
                    className="w-full px-4 py-3 bg-slate-700 text-white border-2 border-cyan-500/50 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition font-mono text-lg"
                  />
                  <p className="text-slate-400 text-xs mt-2">Example: 10.0.0.0, 172.16.0.0, 192.168.1.0</p>
                </div>

                {/* CIDR Input */}
                <div>
                  <label className="block text-cyan-400 font-bold mb-3 text-sm uppercase tracking-wide">
                    CIDR Notation (/)
                  </label>
                  <input
                    type="number"
                    value={cidr}
                    onChange={(e) => setCidr(e.target.value)}
                    min="0"
                    max="32"
                    className="w-full px-4 py-3 bg-slate-700 text-white border-2 border-cyan-500/50 rounded-lg focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition font-mono text-lg"
                  />
                  <p className="text-slate-400 text-xs mt-2">Range: 0-32 (e.g., 24 for /24 = 255.255.255.0)</p>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-red-900/30 border-2 border-red-500 text-red-200 px-4 py-3 rounded-lg text-sm">
                    ⚠️ {error}
                  </div>
                )}

                {/* Calculate Button */}
                <button
                  onClick={handleCalculate}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition transform hover:scale-105 active:scale-95 text-lg shadow-lg"
                >
                  <Zap size={22} />
                  Calculate Subnet
                </button>
              </div>

              {/* CIDR Reference */}
              <div className="mt-8 pt-8 border-t border-slate-700">
                <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase">Quick CIDR Reference</h3>
                <div className="space-y-2 text-xs text-slate-400">
                  <div className="flex justify-between"><span>/24</span><span>256 hosts</span></div>
                  <div className="flex justify-between"><span>/25</span><span>128 hosts</span></div>
                  <div className="flex justify-between"><span>/26</span><span>64 hosts</span></div>
                  <div className="flex justify-between"><span>/27</span><span>32 hosts</span></div>
                  <div className="flex justify-between"><span>/16</span><span>65,536 hosts</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-3">
            {!results ? (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-12 rounded-2xl border border-slate-700 border-dashed text-center min-h-96 flex items-center justify-center">
                <div>
                  <Wifi size={48} className="text-slate-500 mx-auto mb-4 opacity-50" />
                  <p className="text-slate-400 text-lg">👈 Enter IP and CIDR to calculate</p>
                </div>
              </div>
            ) : results.error ? (
              <div className="bg-red-900/30 border-2 border-red-500 p-8 rounded-2xl text-center">
                <p className="text-red-200 text-lg">❌ {results.error}</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Header Card */}
                <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6 rounded-2xl text-white">
                  <p className="text-sm text-cyan-100 uppercase font-bold mb-1">CIDR Notation</p>
                  <p className="text-4xl font-black font-mono">{results.cidrNotation}</p>
                </div>

                {/* Main Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ResultCard icon={Globe} label="Subnet Mask" value={results.subnetMask} copyKey="mask" />
                  <ResultCard icon={Wifi} label="Network Address" value={results.networkAddress} copyKey="network" />
                  <ResultCard icon={Wifi} label="Broadcast Address" value={results.broadcastAddress} copyKey="broadcast" />
                  <ResultCard icon={Wifi} label="First Usable IP" value={results.firstUsableIp} copyKey="first" />
                  <ResultCard icon={Wifi} label="Last Usable IP" value={results.lastUsableIp} copyKey="last" />
                  <ResultCard icon={Globe} label="IP Address" value={results.ipAddress} copyKey="ip" />
                </div>

                {/* IP Range Card */}
                <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-2 border-green-500/50 p-6 rounded-2xl">
                  <h3 className="text-green-400 font-bold mb-4 flex items-center gap-2">
                    <Wifi size={18} />
                    Complete IP Range
                  </h3>
                  <p className="text-white text-center font-mono text-lg bg-slate-800 p-4 rounded-lg">
                    {results.networkAddress} → {results.broadcastAddress}
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-6 rounded-xl border border-blue-500/30 text-center">
                    <p className="text-blue-300 text-xs uppercase font-bold mb-2">Total Hosts</p>
                    <p className="text-white text-3xl font-black">{results.totalHosts.toLocaleString()}</p>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-900 to-cyan-800 p-6 rounded-xl border border-cyan-500/30 text-center">
                    <p className="text-cyan-300 text-xs uppercase font-bold mb-2">Usable Hosts</p>
                    <p className="text-white text-3xl font-black">{results.usableHosts.toLocaleString()}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-900 to-purple-800 p-6 rounded-xl border border-purple-500/30 text-center">
                    <p className="text-purple-300 text-xs uppercase font-bold mb-2">Reserved</p>
                    <p className="text-white text-3xl font-black">2</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700">
          <h3 className="text-cyan-400 font-bold mb-4 text-lg">📚 Understanding Subnetting</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300 text-sm">
            <div>
              <p className="font-semibold text-white mb-1">🔹 CIDR Notation</p>
              <p>/24 means first 24 bits are network, last 8 bits are hosts</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">🔹 Subnet Mask</p>
              <p>255.255.255.0 (same as /24) - determines network boundaries</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">🔹 Network Address</p>
              <p>First address in subnet (host bits = 0), used to identify subnet</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">🔹 Broadcast Address</p>
              <p>Last address in subnet (host bits = 1), used to reach all hosts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}