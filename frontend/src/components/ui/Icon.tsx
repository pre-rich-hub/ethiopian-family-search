type Name = 'whatsapp' | 'mail' | 'phone' | 'pin' | 'facebook' | 'instagram' | 'camera' | 'arrow' | 'arrow-left' | 'chevron' | 'check' | 'search' | 'menu' | 'close' | 'plus' | 'quote' | 'play' | 'pause' | 'down' | 'users' | 'globe' | 'shield' | 'heart' | 'compass' | 'clock' | 'doc' | 'route' | 'gift' | 'up-right';

export default function Icon({ name, className = 'icon' }: { name: Name; className?: string }) {
  const p = { className, viewBox: '0 0 24 24', 'aria-hidden': true } as const;
  const line = { ...p, fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  switch (name) {
    case 'whatsapp':
      return <svg {...p} fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.07.9.9-3-.2-.31a8.2 8.2 0 1 1 6.87 3.74Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.96-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07c0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.56.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" /></svg>;
    case 'mail':
      return <svg {...line}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>;
    case 'phone':
      return <svg {...line}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
    case 'pin':
      return <svg {...line}><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case 'facebook':
      return <svg {...p} fill="currentColor"><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.86.25-1.45 1.5-1.45h1.6V4.5a21 21 0 0 0-2.33-.12c-2.3 0-3.87 1.4-3.87 3.98v2.14H8v3h2.4V21h3.1Z" /></svg>;
    case 'instagram':
      return <svg {...line}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>;
    case 'camera':
      return <svg {...line} strokeWidth={1.4}><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" /><circle cx="12" cy="13.2" r="3.6" /></svg>;
    case 'arrow':
      return <svg {...line}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case 'arrow-left':
      return <svg {...line}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
    case 'chevron':
      return <svg {...line}><path d="m6 9 6 6 6-6" /></svg>;
    case 'check':
      return <svg {...line} strokeWidth={2}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
    case 'users':
      return <svg {...line}><circle cx="9" cy="8" r="3.2" /><path d="M3 20a6 6 0 0 1 12 0M16 4.8a3.2 3.2 0 0 1 0 6.4M21 20a6 6 0 0 0-3.5-5.4" /></svg>;
    case 'globe':
      return <svg {...line}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>;
    case 'shield':
      return <svg {...line}><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z" /><path d="m9 12 2 2 4-4" /></svg>;
    case 'heart':
      return <svg {...line}><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" /></svg>;
    case 'compass':
      return <svg {...line}><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></svg>;
    case 'clock':
      return <svg {...line}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;
    case 'doc':
      return <svg {...line}><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></svg>;
    case 'route':
      return <svg {...line}><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="6" r="2.2" /><path d="M8 18h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16" /></svg>;
    case 'gift':
      return <svg {...line}><rect x="3.5" y="8" width="17" height="4" rx="1" /><path d="M5 12v8.5h14V12M12 8v12.5M12 8S10.5 3.5 8 4.2 8.6 8 12 8Zm0 0s1.5-4.5 4-3.8S15.4 8 12 8Z" /></svg>;
    case 'up-right':
      return <svg {...line}><path d="M7 17 17 7M8 7h9v9" /></svg>;
    case 'menu':
      return <svg {...line} strokeWidth={1.3}><path d="M3 8h18M3 16h18" /></svg>;
    case 'close':
      return <svg {...line} strokeWidth={1.3}><path d="M5 5l14 14M19 5 5 19" /></svg>;
    case 'plus':
      return <svg {...line} strokeWidth={1.3}><path d="M12 4v16M4 12h16" /></svg>;
    case 'down':
      return <svg {...line} strokeWidth={1.3}><path d="M12 4v16M6 14l6 6 6-6" /></svg>;
    case 'play':
      return <svg {...p} fill="currentColor"><path d="M8 5v14l11-7z" /></svg>;
    case 'pause':
      return <svg {...p} fill="currentColor"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>;
    case 'quote':
      return <svg {...p} fill="currentColor"><path d="M10 7H6.5A3.5 3.5 0 0 0 3 10.5V17h7v-7H6.2a1.5 1.5 0 0 1 1.5-1.5H10zm11 0h-3.5a3.5 3.5 0 0 0-3.5 3.5V17h7v-7h-3.8a1.5 1.5 0 0 1 1.5-1.5H21z" /></svg>;
    case 'search':
      return <svg {...line}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>;
  }
}
