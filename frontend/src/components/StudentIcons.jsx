// Custom HITAM Transport icons: 24px grid, rounded lines, soft inner tone.
const make = (tone, line) =>
  function Icon({ size = 24, strokeWidth = 1.75, color = "currentColor", fill, ...props }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
        {tone && <path d={tone} fill={fill || color} fillOpacity={fill ? 1 : 0.16} />}
        {line && <path d={line} />}
      </svg>
    );
  };

export const AlertCircle = make("M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "M12 7.500v5M12 16v.1");
export const AlertTriangle = make("M10.3 4.5a2 2 0 0 1 3.4 0l7.6 13a2 2 0 0 1-1.7 3H4.4a2 2 0 0 1-1.7-3z", "M12 9v4.500M12 17v.1");
export const Armchair = make("M10 3h4a3 3 0 0 1 3 3v4a3 3 0 0 1 -3 3h-4a3 3 0 0 1 -3 -3v-4a3 3 0 0 1 3 -3z", "M4 11v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M7 14h10M7 18v3M17 18v3");
export const ArrowLeft = make("", "M20 12H4M10 6l-6 6 6 6");
export const ArrowRight = make("", "M4 12h16M14 6l6 6-6 6");
export const ArrowRightLeft = make("", "M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4");
export const Bell = make("M6 17v-6a6 6 0 0 1 12 0v6z", "M4 17h16M10 21h4M12 3v2");
export const Building = make("M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2z", "M3 21h18M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-5h4v5");
export const Bus = make("M7 3h10a3 3 0 0 1 3 3v9a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-9a3 3 0 0 1 3 -3z", "M4 11h16M8 18v3M16 18v3M8 14.500h.1M16 14.500h.1M9 6h6");
export const Calendar = make("M6 5h12a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-10a3 3 0 0 1 3 -3z", "M3 10h18M8 3v4M16 3v4M8 14h3");
export const CheckCheck = make("", "M2 13l4 4 9-10M12 16l1 1 9-10");
export const CheckCircle = make("M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "M8 12.500l3 3 5-6");
export const ChevronDown = make("", "M6 9l6 6 6-6");
export const ChevronLeft = make("", "M15 6l-6 6 6 6");
export const ChevronRight = make("", "M9 6l6 6-6 6");
export const Clock = make("M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "M12 7v5l3.500 2");
export const Compass = make("M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "M15.500 8.500l-2 5-5 2 2-5z");
export const CreditCard = make("M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z", "M3 10h18M7 15h4");
export const Download = make("", "M12 3v12M7 10l5 5 5-5M4 20h16");
export const Edit3 = make("M5 16L15.500 5.500l3 3L8 19l-4 1z", "M13 8l3 3M13 20h7");
export const FileText = make("M6 3h8l5 5v11a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z", "M14 3v5h5M9 13h6M9 17h4");
export const Gauge = make("M3 17a9 9 0 0 1 18 0z", "M12 17l4-5M6 17h.1");
export const Info = make("M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "M12 11v5M12 8v.1");
export const Layers = make("M12 3l9 5-9 5-9-5z", "M3 12.500l9 5 9-5M3 16.500l9 5 9-5");
export const LayoutDashboard = make("M5 3h4a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2z", "M15 3h4a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-2a2 2 0 0 1 2 -2zM15 11h4a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2zM5 15h4a2 2 0 0 1 2 2v2a2 2 0 0 1 -2 2h-4a2 2 0 0 1 -2 -2v-2a2 2 0 0 1 2 -2z");
export const LayoutGrid = make("M5 3h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2v-3a2 2 0 0 1 2 -2z", "M16 3h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2v-3a2 2 0 0 1 2 -2zM5 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2v-3a2 2 0 0 1 2 -2zM16 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-3a2 2 0 0 1 -2 -2v-3a2 2 0 0 1 2 -2z");
export const ListOrdered = make("", "M10 6h11M10 12h11M10 18h11M4 4l1.500-1v6M3.500 15h3l-3 5h3");
export const Loader2 = make("", "M21 12a9 9 0 1 1-6-8.500");
export const Lock = make("M8 10h8a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h-8a3 3 0 0 1 -3 -3v-5a3 3 0 0 1 3 -3z", "M8 10V7a4 4 0 0 1 8 0v3M12 14v3");
export const LogOut = make("", "M10 4H5v16h5M9 12h11M16 8l4 4-4 4");
export const Mail = make("M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z", "M4 7l8 6 8-6");
export const Map = make("M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z", "M9 3v15M15 6v15");
export const MapPin = make("M12 21s-7-6-7-11.500a7 7 0 0 1 14 0C19 15 12 21 12 21z", "M10 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z");
export const Megaphone = make("M4 9h4l10-5v16L8 15H4z", "M7 15l1.500 6H11l-1-6M21 10v4");
export const MoreVertical = make("", "M12 5v.1M12 12v.1M12 19v.1");
export const Navigation = make("M20 4l-7 17-2-8-8-2z", "");
export const Pause = make("M7 4h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1zM15 4h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1z", "");
export const Phone = make("M5 3h4l2 5-3 2c1.500 3 3 4.500 6 6l2-3 5 2v4c-1 4-19-3-16-16z", "");
export const Play = make("M7 4l13 8-13 8z", "");
export const PlusCircle = make("M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "M12 8v8M8 12h8");
export const QrCode = make("M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1z", "M15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1v-5a1 1 0 0 1 1 -1zM14 14h3v3M21 14v.1M14 21h.1M18 21h3v-3");
export const RefreshCw = make("", "M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5");
export const Save = make("M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M7 3v5h8V3M7 21v-7h10v7");
export const School = make("M5 10l7-5 7 5v11H5z", "M2 21h20M10 21v-5h4v5M12 5V2h4v2h-4");
export const Search = make("M4 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z", "M16 16l5 5");
export const Share2 = make("M15 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM3 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM15 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z", "M8.600 10.500l6.800-4M8.600 13.500l6.800 4");
export const Shield = make("M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6z", "");
export const ShieldCheck = make("M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6z", "M8.500 12l2.500 2.500 4.500-5");
export const Sparkles = make("M10 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2z", "M19 3v4M17 5h4");
export const Star = make("M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100-4.400-4.300 6.100-.9z", "");
export const Sun = make("M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z", "M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19");
export const Sunset = make("M7 17a5 5 0 0 1 10 0z", "M3 17h18M6 21h12M12 3v6M9 6l3 3 3-3M4 12l1 1M20 12l-1 1");
export const User = make("M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z", "M4 21c1-8 15-8 16 0");
export const Volume2 = make("M4 9h3l5-4v14l-5-4H4z", "M16 9a4 4 0 0 1 0 6M18.500 6a8 8 0 0 1 0 12");
export const VolumeX = make("M4 9h3l5-4v14l-5-4H4z", "M16 9l5 6M21 9l-5 6");
export const Wallet = make("M6 6h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z", "M6 6l10-3v3M21 11h-5a2 2 0 0 0 0 4h5");
export const WifiOff = make("", "M3 3l18 18M2 9c2-1.500 3.500-2.500 6-3M12 5c4 0 7 1.500 10 4M5 13c1.500-1.500 3-2 4.500-2.500M15 11.500c1.500.5 3 1 4 1.500M9 17c2-1.500 4-1.500 6 0M12 20v.1");
export const X = make("", "M6 6l12 12M18 6L6 18");
export const XCircle = make("M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "M9 9l6 6M15 9l-6 6");
export const Zap = make("M13 2L4 14h7l-1 8 10-13h-7z", "");
export const ZoomIn = make("M4 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z", "M16 16l5 5M8 11h6M11 8v6");
export const ZoomOut = make("M4 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z", "M16 16l5 5M8 11h6");
export const CheckCircle2 = CheckCircle;
