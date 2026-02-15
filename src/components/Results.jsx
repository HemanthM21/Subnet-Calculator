import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function Results({ data }) {
  const [copied, setCopied] = useState(null);

  if (!data) return <p className="text-gray-400">Enter IP to see results</p>;
  if (data.error) return <p className="text-red-400">{data.error}</p>;

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const ResultItem = ({ label, value, copyKey }) => (
    <div className="bg-gray-800 p-4 rounded-lg border-l-4 border-cyan-500">
      <p className="text-gray-400 text-sm">{label}</p>
      <div className="flex justify-between items-center">
        <p className="text-white font-mono">{value}</p>
        <button onClick={() => copyToClipboard(value, copyKey)} className="text-cyan-400">
          {copied === copyKey ? <Check size={18} /> : <Copy size={18} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <ResultItem label="IP Address" value={data.ipAddress} copyKey="ip" />
      <ResultItem label="CIDR Notation" value={data.cidrNotation} copyKey="cidr" />
      <ResultItem label="Subnet Mask" value={data.subnetMask} copyKey="mask" />
      <ResultItem label="Network Address" value={data.networkAddress} copyKey="network" />
      <ResultItem label="Broadcast Address" value={data.broadcastAddress} copyKey="broadcast" />
      <ResultItem label="First Usable IP" value={data.firstUsableIp} copyKey="first" />
      <ResultItem label="Last Usable IP" value={data.lastUsableIp} copyKey="last" />
      <ResultItem label="Usable Hosts" value={data.usableHosts} copyKey="hosts" />
      <ResultItem label="Total Hosts" value={data.totalHosts} copyKey="total" />
    </div>
  );
}