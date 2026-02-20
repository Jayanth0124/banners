import { themes } from '../themes/themes';

export function generateBannerSvg(data) {
  const { type = 'header', text = 'JAYANTH', themeName = 'royal' } = data;
  const theme = themes[themeName] || themes.royal;
  
  const width = 1500;
  const height = 225; 
  
  const accent = theme.accent;
  const textMain = theme.textMain;
  const isHeader = type === 'header';

  // 📐 CYBERNETIC GEOMETRY MATH 
  const framePath = isHeader 
    ? "M 0 0 L 1500 0 L 1500 120 L 1450 170 L 1050 170 L 1000 220 L 500 220 L 450 170 L 50 170 L 0 120 Z"
    : "M 0 225 L 1500 225 L 1500 105 L 1450 55 L 1050 55 L 1000 5 L 500 5 L 450 55 L 50 55 L 0 105 Z";

  const innerGlassPath = isHeader
    ? "M 15 15 L 1485 15 L 1485 110 L 1440 155 L 1045 155 L 995 205 L 505 205 L 455 155 L 60 155 L 15 110 Z"
    : "M 15 210 L 1485 210 L 1485 115 L 1440 70 L 1045 70 L 995 20 L 505 20 L 455 70 L 60 70 L 15 115 Z";

  const circuitLines = isHeader
    ? "M 0 80 L 40 80 L 80 120 L 400 120 M 1500 80 L 1460 80 L 1420 120 L 1100 120"
    : "M 0 145 L 40 145 L 80 105 L 400 105 M 1500 145 L 1460 145 L 1420 105 L 1100 105";

  const teleY1 = isHeader ? 40 : 185;
  const teleY2 = isHeader ? 55 : 200;
  const textY = isHeader ? 120 : 115;

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="shape-clip">
          <path d="${framePath}" />
        </clipPath>

        <radialGradient id="bg-grad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="${theme.bgStart}"/>
          <stop offset="100%" stop-color="${theme.bgEnd}"/>
        </radialGradient>

        <filter id="heavy-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>

        <linearGradient id="scan-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${theme.bgStart}" stop-opacity="0"/>
          <stop offset="50%" stop-color="${accent}" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="${theme.bgStart}" stop-opacity="0"/>
        </linearGradient>

        <pattern id="tech-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="none" stroke="${accent}" stroke-opacity="0.05" stroke-width="1"/>
          <circle cx="40" cy="40" r="1.5" fill="${accent}" opacity="0.2"/>
        </pattern>
      </defs>

      <style>
        .banner-text { font-family: "Georgia", "Times New Roman", serif; font-weight: 900; fill: ${textMain}; letter-spacing: 20px; text-anchor: middle; }
        .sub-text { font-family: "Courier New", Courier, monospace; font-weight: bold; fill: ${accent}; letter-spacing: 6px; text-anchor: middle; }
        .telemetry { font-family: "Courier New", Courier, monospace; font-size: 10px; fill: ${accent}; letter-spacing: 2px; }
        
        @keyframes scan-sweep {
          0% { transform: translateX(-1500px); }
          100% { transform: translateX(1500px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        @keyframes data-stream {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
      </style>

      <g clip-path="url(#shape-clip)">
        <rect width="${width}" height="${height}" fill="url(#bg-grad)" />
        <rect width="${width}" height="${height}" fill="url(#tech-grid)" />

        <g style="animation: scan-sweep 6s linear infinite;">
          <rect width="1500" height="${height}" fill="url(#scan-grad)" />
        </g>
      </g>

      <path d="${framePath}" fill="none" stroke="${accent}" stroke-opacity="0.3" stroke-width="2"/>
      
      <path d="${innerGlassPath}" fill="rgba(255, 255, 255, 0.02)" stroke="${accent}" stroke-opacity="0.8" stroke-width="1.5"/>
      <path d="${innerGlassPath}" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="4" filter="url(#heavy-glow)"/>

      <path d="${circuitLines}" fill="none" stroke="${accent}" stroke-width="1" opacity="0.4"/>
      <path d="${circuitLines}" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="20 400" filter="url(#heavy-glow)" style="animation: data-stream 5s linear infinite;"/>

      <circle cx="15" cy="${isHeader ? 15 : 210}" r="4" fill="${accent}" filter="url(#heavy-glow)" style="animation: pulse 2s infinite;"/>
      <circle cx="1485" cy="${isHeader ? 15 : 210}" r="4" fill="${accent}" filter="url(#heavy-glow)" style="animation: pulse 2s infinite 1s;"/>

      <text x="35" y="${teleY1}" class="telemetry">SYS.CORE // SECURE</text>
      <text x="35" y="${teleY2}" class="telemetry" opacity="0.6">UPLINK: ACTIVE</text>

      <text x="1310" y="${teleY1}" class="telemetry">MEM: OK // 0x9A4</text>
      <text x="1310" y="${teleY2}" class="telemetry" opacity="0.6">LATENCY: 12ms</text>

      <g transform="translate(750, ${textY})">
        <text x="0" y="0" class="banner-text" font-size="${isHeader ? '58' : '42'}">${isHeader ? text : 'THANK YOU'}</text>
        
        <rect x="-150" y="${isHeader ? 20 : 20}" width="300" height="2" fill="${accent}" filter="url(#heavy-glow)" style="animation: pulse 3s infinite;"/>
        <rect x="-150" y="${isHeader ? 20 : 20}" width="300" height="1" fill="#fff" opacity="0.8"/>
        
        <text x="0" y="${isHeader ? 45 : 45}" class="sub-text" font-size="12">
          ${isHeader ? '> INITIALIZING MY_WORLD.EXE _' : 'SYSTEM OFFLINE'}
        </text>
      </g>
    </svg>
  `;
}