# SafeBand | Smart SOS Wearable Safety Bracelet MVP

SafeBand is a revolutionary, phone-free smart SOS wearable safety bracelet for women and children. By utilizing low-power sub-GHz **LoRa radio mesh communication** and high-precision **GPS tracking**, it creates a decentralized safety net that operates 100% offline—protecting users in parking garages, basements, tunnels, and remote areas where traditional smartphones fail.

This project is a highly interactive, responsive MVP landing website built using **Next.js**, **Tailwind CSS v4**, **TypeScript**, and **Framer Motion**. It serves as a pitch platform for hackathon judges and venture investors.

---

## ⚡ Key Product Specifications

### 🛠️ Hardware Layer
*   **ESP32-WROOM-32D (MCU)**: Dual-core 32-bit CPU running at 240MHz. Manages AES-256 telemetry package encryption, vibration haptic feedback, and battery level profiles.
*   **RFM95W (LoRa Transceiver)**: Semtech SX1276-based module broadcasting over license-free sub-GHz bands (868 / 915 MHz). Reaches up to 10km transmission range.
*   **NEO-M8N (GPS Module)**: Real-time Multi-GNSS receiver locking onto GPS, GLONASS, and Galileo networks for sub-2.5m precision.
*   **CONDUCTIVE TAMPER GUARD**: Impedance ribbon running inside the strap; immediate distress trigger if the strap is cut or forcibly unbuckled.

### 🌐 Cloud & Software Gateway
*   **Node.js & Express**: Events-oriented API broker receiving decrypted emergency telemetry packets from connected LoRa base stations.
*   **MongoDB**: Distributed Database caching user records, emergency logs, and dynamic geo-indices of active mesh node gateways.
*   **Next.js Dashboard**: Real-time monitoring board for emergency coordinators, showing live rescue routes and dispatcher tickets.

---

## 📂 Project Structure

```
safeband/
├── src/
│   ├── app/
│   │   ├── globals.css      # Tailwind v4 globals, custom gradient & animation classes
│   │   ├── layout.tsx       # SEO metadata, Google font (Plus Jakarta Sans) imports
│   │   └── page.tsx         # Scroll spy wiring, landing layout assembly
│   └── components/
│       ├── Navbar.tsx       # Glassmorphic header with scroll tracking & mobile drawer
│       ├── Hero.tsx         # Premium intro copy, CTAs, custom vector SVG bracelet mockup
│       ├── ProblemSolution.tsx # Red-hued problems contrasting with violet solutions
│       ├── InteractiveWorkflow.tsx # Tabs detailing hardware press → LoRa → cloud → police dispatch
│       ├── Features.tsx     # Hover-card grid showcasing offline mode, tamper alerts, etc.
│       ├── TechStack.tsx    # Technical component listings (hardware vs software)
│       ├── ImpactRoadmap.tsx # Timeline roadmap milestones & societal statistics
│       ├── GithubDemo.tsx   # Simulated video player mockup and copyable git clone cards
│       ├── TeamContact.tsx  # Bio details, preorder & investor submission inquiry form
│       └── MVPDisclaimer.tsx # Bottom-anchored warnings confirming prototype mockups
├── public/                  # Favicon & assets
├── tailwind.config.js       # Tailwind configurations
├── package.json             # NPM dependencies (framer-motion, lucide-react)
└── tsconfig.json            # Strict TypeScript configuration
```

---

## 🚀 Local Setup Instructions

Since this system uses a local, self-contained portable installation of Node.js v22.12.0 LTS, you do not need to install anything globally. Simply run the commands below.

### 1. Prerequisite: Local Node.js
The portable Node.js files are pre-configured inside `C:\Users\POOJA\.gemini\antigravity\scratch\nodejs`.

If running commands directly in PowerShell, prepend the nodejs path to your session environment:
```powershell
$env:Path = "C:\Users\POOJA\.gemini\antigravity\scratch\nodejs;$env:Path"
```

### 2. Install Project Dependencies
Run this command from inside the `safeband` directory:
```bash
npm install
```

### 3. Launch the Development Server
Run the local next development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the interactive website.

### 4. Build and Compile for Production
To test production builds and turbopack minification:
```bash
npm run build
```

---

## ⚠️ Hackathon / MVP Disclaimer
This software represents an interactive mockup prototype created for hackathon pitches and investor feedback. All backend message dispatches, LoRa mesh propagation, and GPS connections are simulated on-screen inside React client-side states.
