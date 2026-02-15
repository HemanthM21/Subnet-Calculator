# 🌐 Subnet Calculator

A modern, interactive web-based subnet calculator for IPv4 networking calculations. Instantly calculate subnet masks, network addresses, IP ranges, and usable hosts with a beautiful, user-friendly interface.

![GitHub stars](https://img.shields.io/badge/stars-%E2%9C%A8-yellow)
![License](https://img.shields.io/badge/license-MIT-blue)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.0-38B2AC)

---

## ✨ Features

✅ **Complete Subnet Calculations**
- Calculate subnet masks from CIDR notation
- Find network and broadcast addresses
- Determine usable host IP ranges
- Calculate total and usable hosts in a subnet
- Support for all CIDR ranges (/0 to /32)

✅ **Professional UI/UX**
- Modern, dark-themed interface
- Responsive design (mobile, tablet, desktop)
- Beautiful gradients and animations
- One-click copy to clipboard functionality
- Real-time input validation
- Intuitive layout with sticky input panel

✅ **Developer Friendly**
- Clean, well-organized React components
- Reusable utility functions
- Comprehensive error handling
- Fast and accurate calculations
- Zero dependencies beyond React and Tailwind

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/HemanthM21/Subnet-Calculator.git
cd subnet-calculator
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173/
```

---

## 📖 How to Use

1. **Enter IPv4 Address**
   - Type any valid IPv4 address (e.g., 192.168.1.0, 10.0.0.0)

2. **Enter CIDR Notation**
   - Enter a number between 0-32 (e.g., 24 for /24)
   - Quick reference available below the input

3. **Click "Calculate Subnet"**
   - All calculations are instant

4. **View Results**
   - Subnet Mask
   - Network Address
   - Broadcast Address
   - First & Last Usable IPs
   - Total & Usable Hosts
   - Complete IP Range

5. **Copy Results**
   - Click the copy icon on any result
   - Value copied to clipboard
   - Confirmation shows for 2 seconds

---

## 📚 Understanding Subnetting

### CIDR Notation
- `/24` means first 24 bits are network, last 8 bits are hosts
- Determines the size of your subnet

### Subnet Mask
- Example: `255.255.255.0` (same as `/24`)
- Determines network boundaries

### Network Address
- First address in subnet (all host bits = 0)
- Used to identify the subnet

### Broadcast Address
- Last address in subnet (all host bits = 1)
- Used to reach all hosts in the subnet

### Usable Hosts
- Total hosts minus network and broadcast addresses
- Formula: `2^(32 - CIDR) - 2`

---

## 🔧 Technology Stack

- **Frontend Framework:** React 19.2.0
- **Styling:** Tailwind CSS 3.0
- **Build Tool:** Vite 7.3.1
- **Icons:** Lucide React 0.564.0
- **CSS:** PostCSS + Autoprefixer

---

## 📊 CIDR Reference

| CIDR | Subnet Mask | Total Hosts | Usable Hosts |
|------|-------------|-------------|--------------|
| /24  | 255.255.255.0 | 256 | 254 |
| /25  | 255.255.255.128 | 128 | 126 |
| /26  | 255.255.255.192 | 64 | 62 |
| /27  | 255.255.255.224 | 32 | 30 |
| /28  | 255.255.255.240 | 16 | 14 |
| /16  | 255.255.0.0 | 65,536 | 65,534 |
| /8   | 255.0.0.0 | 16,777,216 | 16,777,214 |

---

## 💻 Example Usage

### Scenario: Dividing a network for 100 employees

**Input:**
- IP Address: `192.168.0.0`
- CIDR: `/25`

**Output:**
- Subnet Mask: `255.255.255.128`
- Network Address: `192.168.0.0`
- Broadcast Address: `192.168.0.127`
- First Usable IP: `192.168.0.1`
- Last Usable IP: `192.168.0.126`
- Usable Hosts: `126` ✅ (enough for 100 employees!)

---

## 🛠️ Development

### Project Structure
```
subnet-calculator/
├── src/
│   ├── components/
│   │   ├── SubnetCalculator.jsx    # Main component
│   │   ├── IPInput.jsx              # Input section
│   │   └── Results.jsx              # Results display
│   ├── utils/
│   │   └── subnetCalc.js            # Utility functions
│   ├── App.jsx                      # App wrapper
│   ├── index.css                    # Styling
│   └── main.jsx                     # Entry point
├── tailwind.config.js               # Tailwind config
├── postcss.config.js                # PostCSS config
├── vite.config.js                   # Vite config
└── package.json
```

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 🎓 Key Functions

### Core Calculations
- `ipToBinary()` - Convert IP to binary
- `binaryToIp()` - Convert binary to IP
- `cidrToSubnetMask()` - Convert CIDR to subnet mask
- `getNetworkAddress()` - Calculate network address
- `getBroadcastAddress()` - Calculate broadcast address
- `getFirstUsableIp()` - Calculate first usable IP
- `getLastUsableIp()` - Calculate last usable IP
- `getUsableHosts()` - Calculate usable host count

---

## 🎯 Use Cases

✅ **Network Administrators** - Plan and manage network infrastructure
✅ **IT Students** - Learn subnetting concepts practically
✅ **System Engineers** - Design network topologies
✅ **DevOps Engineers** - Configure cloud networks (AWS, Azure, GCP)
✅ **Security Teams** - Network segmentation and isolation
✅ **IT Support** - Troubleshoot network connectivity issues

---

## 🔒 Features for Cybersecurity

This tool helps with:
- **Network Segmentation** - Isolate critical systems
- **VLAN Planning** - Design virtual networks
- **Access Control** - Define network boundaries
- **Incident Response** - Quickly calculate affected IP ranges
- **Network Hardening** - Proper subnet design

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---
Made with ❤️ by Hemanth M
```