import React, { useState, useRef } from 'react';
import { Download, Share2, Check } from 'lucide-react';
import { EVENT_CONFIG } from '../config/eventConfig';

interface TicketKioskProps {
  onToast: (msg: string) => void;
}

const PLATFORM_OPTIONS = [
  { id: 'PF-01', label: 'PF-01 Explore', short: 'EXPLORE', color: '#1A73E8', gate: 'MAIN STAGE' },
  { id: 'PF-02', label: 'PF-02 Prompting', short: 'PROMPTING', color: '#16A34A', gate: 'WORKSHOP 01' },
  { id: 'PF-03', label: 'PF-03 AI Agents', short: 'AI AGENTS', color: '#EF4444', gate: 'WORKSHOP 02' },
  { id: 'PF-04', label: 'PF-04 Launch', short: 'LAUNCH', color: '#F59E0B', gate: 'BUILD AREA' },
  { id: 'PF-05', label: 'PF-05 Celebrate', short: 'CELEBRATE', color: '#FF5A1F', gate: 'MAIN STAGE' },
];

function generatePNR(name: string): string {
  const clean = name.trim().toUpperCase() || 'SYED ASIF';
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 900000;
  }
  return `CF26-${String(100000 + hash).slice(0, 6)}`;
}

export const TicketKiosk: React.FC<TicketKioskProps> = ({ onToast }) => {
  const [passengerName, setPassengerName] = useState('SYED ASIF');
  const [selectedPlatformId, setSelectedPlatformId] = useState('PF-01');
  const [coachClass, setCoachClass] = useState<'Student' | 'VIP'>('Student');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [copied, setCopied] = useState(false);
  const ticketRef = useRef<HTMLDivElement>(null);

  const activePlatform =
    PLATFORM_OPTIONS.find((p) => p.id === selectedPlatformId) || PLATFORM_OPTIONS[0];
  const pnr = generatePNR(passengerName);
  const displayName = (passengerName.trim() || 'SYED ASIF').toUpperCase();
  const isVIP = coachClass === 'VIP';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 8 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleDownloadPNG = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background (White for Student, Navy for VIP)
    ctx.fillStyle = isVIP ? '#0B192C' : '#FFFFFF';
    ctx.fillRect(0, 0, 1000, 460);

    // Top Header
    ctx.fillStyle = '#0B192C';
    ctx.fillRect(0, 0, 700, 82);
    ctx.fillStyle = activePlatform.color;
    ctx.fillRect(700, 0, 300, 82);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('EXPRESS TICKET 🚂  CODEFEST PARBHANI 2026', 36, 48);
    ctx.fillText(`CF26 · ${activePlatform.short}`, 726, 48);

    // Passenger
    ctx.fillStyle = isVIP ? '#94A3B8' : '#64748B';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('PASSENGER', 36, 130);
    ctx.fillStyle = isVIP ? '#FFFFFF' : '#0B192C';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(displayName.slice(0, 24), 36, 168);

    // Big Route PBN -> NEXT
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText('PBN', 36, 250);
    ctx.fillText('NEXT', 530, 250);

    ctx.strokeStyle = isVIP ? '#475569' : '#CBD5E1';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(155, 236);
    ctx.lineTo(505, 236);
    ctx.stroke();
    ctx.setLineDash([]);

    // Bottom details
    ctx.fillStyle = isVIP ? '#94A3B8' : '#64748B';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('TRAIN', 36, 320);
    ctx.fillText('DATE', 140, 320);
    ctx.fillText('PLATFORM', 270, 320);
    ctx.fillText('PNR', 430, 320);
    ctx.fillText('SEAT', 590, 320);

    ctx.fillStyle = isVIP ? '#FFFFFF' : '#0B192C';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('CF26', 36, 348);
    ctx.fillText('DEC 2026', 140, 348);
    ctx.fillStyle = activePlatform.color;
    ctx.fillText(activePlatform.short, 270, 348);
    ctx.fillStyle = isVIP ? '#FFFFFF' : '#0B192C';
    ctx.fillText(pnr, 430, 348);
    ctx.fillText('26A', 590, 348);

    // Right stub
    ctx.fillStyle = isVIP ? '#94A3B8' : '#64748B';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('PASSENGER', 730, 130);
    ctx.fillText('PBN ➔ NEXT', 730, 200);
    ctx.fillText(`SEAT 26A · ${isVIP ? 'FIRST AC' : '2ND SITTING'}`, 730, 245);

    ctx.fillStyle = isVIP ? '#FFFFFF' : '#0B192C';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(displayName.slice(0, 16), 730, 158);

    ctx.fillStyle = '#FF5A1F';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('SOUVENIR · NOT VALID FOR TRAVEL', 430, 418);

    const finishDownload = () => {
      const link = document.createElement('a');
      link.download = 'CodeFest-Parbhani-Railway-Ticket.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      onToast('Ticket downloaded as CodeFest-Parbhani-Railway-Ticket.png!');
    };

    const logo = new Image();
    logo.crossOrigin = 'anonymous';
    logo.onload = () => {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(36, 382, 160, 48, 10);
      ctx.fill();
      ctx.drawImage(logo, 46, 390, 140, 32);
      finishDownload();
    };
    logo.onerror = finishDownload;
    logo.src = '/codefest-logo.png';
  };

  const handleShare = async () => {
    const shareText = `I just checked in for CODEFEST PARBHANI 2026: Walk with AI! 🚂 PNR: ${pnr} | ${activePlatform.label} | Parbhani Junction (PBN) ➔ NEXT. Book yours: ${EVENT_CONFIG.brand.registrationUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'CodeFest Parbhani 2026 Ticket',
          text: shareText,
          url: EVENT_CONFIG.brand.registrationUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      onToast('Ticket details copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast('Ready to share your PNR: ' + pnr);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-center">
      {/* Left: White Phone-Frame Form with Navy Border (matching reference) */}
      <div className="lg:col-span-5 rounded-[32px] bg-white p-6 sm:p-7 text-[#0B192C] shadow-xl border-[4px] border-[#0B192C]">
        <div className="mb-5 flex items-center justify-between">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500">
            TRAIN CF26 · SELF CHECK-IN
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#16A34A]">
            ● OPEN
          </span>
        </div>

        <div className="space-y-5">
          <div>
            <label
              htmlFor="passenger-name"
              className="block text-xs font-bold text-[#0B192C] mb-2"
            >
              1. Passenger name
            </label>
            <input
              id="passenger-name"
              type="text"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              maxLength={32}
              placeholder="Enter your full name"
              className="w-full rounded-2xl border border-slate-200 bg-[#F4F7FA] px-4 py-3 text-sm font-bold text-[#0B192C] placeholder-slate-400 focus:border-[#0B192C] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <span className="block text-xs font-bold text-[#0B192C] mb-2">
              2. Your platform
            </span>
            <div className="flex flex-wrap gap-2">
              {PLATFORM_OPTIONS.map((pf) => {
                const active = selectedPlatformId === pf.id;
                return (
                  <button
                    key={pf.id}
                    type="button"
                    onClick={() => setSelectedPlatformId(pf.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition border ${
                      active
                        ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: pf.color }}
                    />
                    {pf.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-bold text-[#0B192C] mb-2">
              3. Coach
            </span>
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F4F7FA] p-1 border border-slate-200">
              <button
                type="button"
                onClick={() => setCoachClass('Student')}
                className={`rounded-xl py-2 text-xs font-bold transition ${
                  coachClass === 'Student'
                    ? 'bg-white text-[#0B192C] shadow-sm'
                    : 'text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                Second Sitting
              </button>
              <button
                type="button"
                onClick={() => setCoachClass('VIP')}
                className={`rounded-xl py-2 text-xs font-bold transition ${
                  coachClass === 'VIP'
                    ? 'bg-white text-[#0B192C] shadow-sm'
                    : 'text-slate-500 hover:text-[#0B192C]'
                }`}
              >
                First AC (VIP)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={handleDownloadPNG}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF5A1F]/25 transition hover:bg-[#e54e16]"
            >
              Download ticket <Download className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0B192C] transition hover:bg-slate-50"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
              {copied ? 'Copied' : 'Share'}
            </button>
          </div>
        </div>
      </div>

      {/* Right: Live 3D-Tilt Souvenir Ticket (White for Student, Navy for VIP) */}
      <div
        className="lg:col-span-7 perspective-[1200px]"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={ticketRef}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 0.15s ease-out',
          }}
          className={`relative overflow-hidden rounded-[24px] shadow-2xl border ${
            isVIP
              ? 'bg-[#0B192C] text-white border-slate-800'
              : 'bg-white text-[#0B192C] border-[#E2E8F0]'
          }`}
        >
          {/* Top Header */}
          <div className="grid sm:grid-cols-12">
            <div className="sm:col-span-8 bg-[#0B192C] px-6 py-4 text-white flex items-center justify-between gap-2">
              <span className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase">
                EXPRESS TICKET 🚂
              </span>
              <span className="font-mono text-[11px] text-slate-300 uppercase">
                CODEFEST PARBHANI 2026
              </span>
            </div>
            <div
              className="sm:col-span-4 px-5 py-4 text-white flex items-center justify-between font-mono text-xs font-bold uppercase"
              style={{ backgroundColor: activePlatform.color }}
            >
              <span>CF26</span>
              <span>{activePlatform.short}</span>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="grid sm:grid-cols-12">
            <div className="sm:col-span-8 p-6 space-y-5">
              <div>
                <p className={`font-mono text-[10px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>
                  PASSENGER
                </p>
                <p className="mt-0.5 font-display text-xl sm:text-2xl font-extrabold truncate">
                  {displayName}
                </p>
              </div>

              {/* Big Route: PBN -------- 🚂 -------- NEXT */}
              <div className="flex items-center justify-between gap-3 py-1">
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">PBN</p>
                  <p className={`font-mono text-[10px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>
                    PARBHANI JN
                  </p>
                </div>
                <div className="flex-1 flex items-center gap-2 px-2">
                  <div className={`flex-1 border-t-2 border-dashed ${isVIP ? 'border-slate-600' : 'border-slate-300'}`} />
                  <span className="text-lg">🚂</span>
                  <div className={`flex-1 border-t-2 border-dashed ${isVIP ? 'border-slate-600' : 'border-slate-300'}`} />
                </div>
                <div className="text-right">
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">NEXT</p>
                  <p className={`font-mono text-[10px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>
                    AI FUTURE
                  </p>
                </div>
              </div>

              {/* Bottom Metadata Row */}
              <div className={`grid grid-cols-4 gap-2 pt-3 border-t border-dashed ${isVIP ? 'border-slate-700' : 'border-slate-200'}`}>
                <div>
                  <p className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>TRAIN</p>
                  <p className="font-mono text-xs font-bold">CF26</p>
                </div>
                <div>
                  <p className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>PLATFORM</p>
                  <p className="font-mono text-xs font-bold" style={{ color: activePlatform.color }}>
                    {activePlatform.short}
                  </p>
                </div>
                <div>
                  <p className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>PNR</p>
                  <p className="font-mono text-xs font-bold">{pnr}</p>
                </div>
                <div>
                  <p className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>SEAT</p>
                  <p className="font-mono text-xs font-bold">26A</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="rounded-lg bg-white px-2.5 py-1 inline-block">
                  <img src="/codefest-logo.png" alt="CODEFEST" className="h-5 w-auto object-contain" />
                </div>
                <span className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>
                  SOUVENIR · NOT VALID FOR TRAVEL
                </span>
              </div>
            </div>

            {/* Perforated Stub */}
            <div
              className={`relative sm:col-span-4 border-t sm:border-t-0 sm:border-l-2 border-dashed p-5 flex flex-col justify-between ${
                isVIP
                  ? 'border-slate-700 bg-slate-900/60'
                  : 'border-slate-300 bg-[#F4F7FA]'
              }`}
            >
              <div className="space-y-3">
                <div>
                  <p className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>PASSENGER</p>
                  <p className="font-display text-sm font-extrabold truncate">{displayName}</p>
                </div>
                <p className="font-mono text-xs font-bold">PBN ➔ NEXT</p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>SEAT</p>
                    <p className="font-mono text-xs font-bold">26A</p>
                  </div>
                  <div>
                    <p className={`font-mono text-[9px] uppercase ${isVIP ? 'text-slate-400' : 'text-slate-500'}`}>COACH</p>
                    <p className="font-mono text-xs font-bold">{isVIP ? 'FIRST AC' : '2ND SIT'}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <svg viewBox="0 0 140 46" className="w-full h-10" aria-label="Boarding pass barcode">
                  {[4, 10, 14, 22, 26, 34, 38, 44, 52, 58, 62, 70, 76, 84, 90, 96, 104, 110, 118, 124, 130].map(
                    (x, idx) => (
                      <rect
                        key={x}
                        x={x}
                        y="2"
                        width={idx % 3 === 0 ? 4 : 2}
                        height="42"
                        fill={isVIP ? '#FFFFFF' : '#0B192C'}
                      />
                    )
                  )}
                </svg>
                <p className="mt-2 font-mono text-[10px] font-bold text-[#FF5A1F]">
                  BOARDING SOON
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
