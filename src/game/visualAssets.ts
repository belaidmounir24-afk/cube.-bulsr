const SVG_SHAPES: Record<string, string> = {
  // Nourriture (EN)
  apple:
    '<path d="M32 18c-8-2-16 4-16 14 0 11 7 20 16 20s16-9 16-20c0-10-8-16-16-14z" fill="#ef4444"/><path d="M32 18c0-5 3-9 7-10" stroke="#92400e" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M33 15c4-5 10-5 13-1-4 4-9 4-13 1z" fill="#22c55e"/><circle cx="25" cy="27" r="3" fill="#fca5a5" opacity="0.6"/>',
  bread:
    '<path d="M14 28c0-9 8-14 18-14s18 5 18 14v18a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V28z" fill="#d97706"/><path d="M18 30c0-6 6-10 14-10s14 4 14 10v14H18V30z" fill="#fcd34d"/><path d="M24 23l3 5M32 22l2 5M40 24l-2 4" stroke="#b45309" stroke-width="2.5" stroke-linecap="round"/>',
  milk:
    '<path d="M22 14h20l3 8v28a3 3 0 0 1-3 3H22a3 3 0 0 1-3-3V22l3-8z" fill="#f8fafc"/><path d="M22 10h20v5H22z" fill="#38bdf8"/><rect x="23" y="27" width="18" height="14" rx="2" fill="#38bdf8"/><circle cx="32" cy="34" r="3.5" fill="#f8fafc"/>',
  cheese:
    '<path d="M12 42L38 18l14 12v18H12v-6z" fill="#facc15"/><path d="M12 42h40v6H12z" fill="#eab308"/><circle cx="27" cy="36" r="3.5" fill="#ca8a04"/><circle cx="39" cy="33" r="2.8" fill="#ca8a04"/><circle cx="44" cy="40" r="2.5" fill="#ca8a04"/>',
  banana:
    '<path d="M16 44c12 5 28-4 33-24 2 10-2 24-13 30-8 4-17 1-20-6z" fill="#facc15"/><path d="M47 16l3 4" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>',
  cake:
    '<rect x="14" y="28" width="36" height="20" rx="4" fill="#f472b6"/><path d="M14 33c5 4 9 4 12 0s7-4 12 0 7 4 12 0v-5H14v5z" fill="#fff1f2"/><rect x="30" y="16" width="4" height="12" fill="#38bdf8"/><path d="M32 9c3 3 3 6 0 7-3-1-3-4 0-7z" fill="#fbbf24"/>',
  water:
    '<path d="M32 10c9 12 15 20 15 28a15 15 0 0 1-30 0c0-8 6-16 15-28z" fill="#38bdf8"/><path d="M25 36a7 7 0 0 0 6 8" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" fill="none"/>',
  egg:
    '<path d="M32 12c10 0 16 14 16 24a16 16 0 0 1-32 0c0-10 6-24 16-24z" fill="#fef3c7"/><ellipse cx="27" cy="26" rx="3" ry="5" fill="#ffffff" opacity="0.75" transform="rotate(-15 27 26)"/>',
  pizza:
    '<path d="M14 18l36 10-22 24L14 18z" fill="#fbbf24"/><path d="M14 18l36 10" stroke="#b45309" stroke-width="6" stroke-linecap="round"/><circle cx="27" cy="30" r="3.5" fill="#ef4444"/><circle cx="35" cy="34" r="3" fill="#ef4444"/><circle cx="28" cy="40" r="2.8" fill="#ef4444"/>',
  rice:
    '<path d="M14 33h36c0 11-8 17-18 17s-18-6-18-17z" fill="#38bdf8"/><path d="M17 33c1-9 7-14 15-14s14 5 15 14H17z" fill="#f8fafc"/><circle cx="26" cy="27" r="1.5" fill="#cbd5e1"/><circle cx="33" cy="25" r="1.5" fill="#cbd5e1"/><circle cx="38" cy="29" r="1.5" fill="#cbd5e1"/>',

  // Intrus 1
  car:
    '<path d="M14 35l5-11h26l5 11H14z" fill="#ef4444"/><rect x="10" y="34" width="44" height="11" rx="4" fill="#dc2626"/><rect x="20" y="27" width="24" height="7" rx="2" fill="#bae6fd"/><circle cx="20" cy="46" r="5.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/><circle cx="44" cy="46" r="5.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>',
  chair:
    '<path d="M22 14v22h20M22 36v15M42 36v15M22 26h18" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  blue:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#2563eb"/><circle cx="32" cy="32" r="9" fill="#60a5fa"/>',
  shoes:
    '<path d="M12 40c0-5 4-9 9-12l6-8 10 9c4 3 15 3 15 11v4H12v-4z" fill="#38bdf8"/><rect x="12" y="42" width="40" height="5" rx="2" fill="#f8fafc"/>',
  door:
    '<rect x="19" y="10" width="26" height="44" rx="2" fill="#b45309" stroke="#fde68a" stroke-width="2"/><circle cx="39" cy="33" r="2.8" fill="#fbbf24"/>',
  window:
    '<rect x="14" y="14" width="36" height="36" rx="3" fill="#38bdf8" stroke="#e2e8f0" stroke-width="3"/><path d="M32 14v36M14 32h36" stroke="#e2e8f0" stroke-width="3"/>',
  phone:
    '<rect x="20" y="10" width="24" height="44" rx="4" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/><rect x="23" y="16" width="18" height="28" rx="1.5" fill="#38bdf8"/><circle cx="32" cy="49" r="2" fill="#cbd5e1"/>',
  cloud:
    '<path d="M20 44h25a9 9 0 0 0 1-18 12 12 0 0 0-23-3 10 10 0 0 0-3 21z" fill="#e2e8f0"/>',
  train:
    '<rect x="16" y="14" width="32" height="32" rx="6" fill="#f59e0b"/><rect x="21" y="20" width="22" height="12" rx="2" fill="#bae6fd"/><circle cx="22" cy="39" r="2.5" fill="#fef08a"/><circle cx="42" cy="39" r="2.5" fill="#fef08a"/><path d="M18 52l5-6M46 52l-5-6" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>',
  key:
    '<circle cx="22" cy="32" r="8" fill="none" stroke="#facc15" stroke-width="4.5"/><path d="M30 32h21M44 32v7M50 32v5" stroke="#facc15" stroke-width="4.5" stroke-linecap="round"/>',

  // Verbes d'action (EN)
  run:
    '<circle cx="38" cy="15" r="5" fill="#a855f7"/><path d="M24 27l10-4 8 6 7-3M34 23l-4 13-11 9M30 36l11 4 4 11" stroke="#e9d5ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  jump:
    '<circle cx="32" cy="14" r="5" fill="#a855f7"/><path d="M18 24l14-2 14 2M32 22v12l-9 10M32 34l9 10" stroke="#e9d5ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M20 52h24" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>',
  read:
    '<path d="M12 18c8 0 15 3 20 7 5-4 12-7 20-7v26c-8 0-15 2-20 6-5-4-12-6-20-6V18z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2.5"/><path d="M32 25v25" stroke="#0284c7" stroke-width="2.5"/>',
  sleep:
    '<path d="M38 14a16 16 0 1 0 14 24 13 13 0 0 1-14-24z" fill="#fbbf24"/><text x="36" y="24" fill="#c084fc" font-size="13" font-weight="bold" font-family="sans-serif">Z</text><text x="44" y="16" fill="#e9d5ff" font-size="10" font-weight="bold" font-family="sans-serif">z</text>',
  write:
    '<path d="M18 46l4-11 21-21 7 7-21 21-11 4z" fill="#facc15"/><path d="M40 17l7 7" stroke="#f43f5e" stroke-width="4"/><path d="M14 50h36" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>',
  speak:
    '<path d="M13 18h28a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H26l-9 8v-8h-4a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z" fill="#38bdf8"/><path d="M49 23c4 4 4 10 0 14M53 19c6 6 6 16 0 22" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round" fill="none"/>',
  drink:
    '<path d="M20 20h24l-3 30H23l-3-30z" fill="#38bdf8" opacity="0.85"/><path d="M20 20h24" stroke="#e2e8f0" stroke-width="3"/><path d="M35 28l8-15 6 2" stroke="#f472b6" stroke-width="3" stroke-linecap="round" fill="none"/>',
  walk:
    '<circle cx="32" cy="14" r="5" fill="#a855f7"/><path d="M32 19v16M23 26l9-4 9 6M32 35l-8 16M32 35l8 16" stroke="#e9d5ff" stroke-width="4" stroke-linecap="round" fill="none"/>',
  play:
    '<rect x="12" y="22" width="40" height="22" rx="10" fill="#6366f1"/><path d="M23 29v8M19 33h8" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/><circle cx="41" cy="30" r="2.2" fill="#4ade80"/><circle cx="45" cy="35" r="2.2" fill="#f43f5e"/>',
  sing:
    '<circle cx="22" cy="44" r="6" fill="#ec4899"/><circle cx="42" cy="40" r="6" fill="#ec4899"/><path d="M27 44V18l20-4v26" stroke="#f472b6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',

  // Intrus 2
  table:
    '<rect x="10" y="22" width="44" height="7" rx="2" fill="#d97706"/><path d="M16 29v21M48 29v21" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>',
  green:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#16a34a"/><circle cx="32" cy="32" r="9" fill="#4ade80"/>',
  house:
    '<path d="M12 31L32 13l20 18v20H12V31z" fill="#f8fafc"/><path d="M9 31L32 11l23 20" stroke="#ef4444" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="27" y="36" width="10" height="15" fill="#b45309"/>',
  dog:
    '<circle cx="32" cy="34" r="14" fill="#d97706"/><ellipse cx="18" cy="30" rx="5" ry="10" fill="#92400e"/><ellipse cx="46" cy="30" rx="5" ry="10" fill="#92400e"/><circle cx="27" cy="31" r="2.5" fill="#0f172a"/><circle cx="37" cy="31" r="2.5" fill="#0f172a"/><ellipse cx="32" cy="38" rx="4" ry="2.8" fill="#0f172a"/>',
  snow:
    '<path d="M32 12v40M15 22l34 20M49 22L15 42" stroke="#bae6fd" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="32" r="4" fill="#e0f2fe"/>',
  shirt:
    '<path d="M22 15l10 4 10-4 10 8-5 9-5-3v21H22V29l-5 3-5-9 10-8z" fill="#38bdf8"/>',
  moon:
    '<path d="M39 13a18 18 0 1 0 14 28A15 15 0 0 1 39 13z" fill="#fde047"/>',
  book:
    '<rect x="16" y="13" width="32" height="38" rx="3" fill="#3b82f6"/><rect x="21" y="13" width="4" height="38" fill="#1d4ed8"/><rect x="28" y="21" width="14" height="6" rx="1" fill="#e0f2fe"/>',
  paper:
    '<path d="M18 12h20l8 8v32H18V12z" fill="#f8fafc"/><path d="M24 26h16M24 34h16M24 42h10" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>',
  pen:
    '<path d="M20 46l3-10 21-21 7 7-21 21-10 3z" fill="#38bdf8"/><path d="M40 19l5 5" stroke="#e2e8f0" stroke-width="3"/>',

  // Animaux (FR)
  cat:
    '<path d="M18 22l4-10 8 7h4l8-7 4 10v14a14 14 0 0 1-28 0V22z" fill="#fb923c"/><circle cx="27" cy="31" r="2.5" fill="#0f172a"/><circle cx="37" cy="31" r="2.5" fill="#0f172a"/><path d="M30 37l2 2 2-2" stroke="#0f172a" stroke-width="2" fill="none"/>',
  lion:
    '<circle cx="32" cy="32" r="19" fill="#b45309"/><circle cx="32" cy="33" r="13" fill="#fbbf24"/><circle cx="27" cy="30" r="2.3" fill="#0f172a"/><circle cx="37" cy="30" r="2.3" fill="#0f172a"/><path d="M29 37l3 2 3-2" stroke="#78350f" stroke-width="2.2" fill="none"/>',
  bird:
    '<ellipse cx="32" cy="35" rx="14" ry="11" fill="#38bdf8"/><circle cx="40" cy="28" r="8" fill="#38bdf8"/><path d="M48 28l7 2-7 3z" fill="#f59e0b"/><circle cx="42" cy="27" r="2" fill="#0f172a"/><path d="M21 35c-6-5-7-11-2-13 5 2 8 7 8 13z" fill="#0284c7"/>',
  horse:
    '<path d="M20 48V30l8-15 11 4 8 10-5 5-7-2v16H20z" fill="#92400e"/><path d="M26 15c-4 4-6 9-6 15" stroke="#451a03" stroke-width="4" stroke-linecap="round"/><circle cx="37" cy="24" r="2" fill="#fef3c7"/>',
  tiger:
    '<circle cx="32" cy="33" r="15" fill="#f97316"/><path d="M20 20l4-6 4 6M36 20l4-6 4 6" fill="#f97316"/><path d="M22 28h5M37 28h5M29 20v5M35 20v5" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/><circle cx="27" cy="33" r="2.2" fill="#0f172a"/><circle cx="37" cy="33" r="2.2" fill="#0f172a"/>',
  wolf:
    '<path d="M18 21l5-10 7 8h4l7-8 5 10-3 18-11 10-11-10-3-18z" fill="#94a3b8"/><circle cx="27" cy="30" r="2.3" fill="#fef08a"/><circle cx="37" cy="30" r="2.3" fill="#fef08a"/><circle cx="32" cy="40" r="3" fill="#0f172a"/>',
  eagle:
    '<path d="M10 26c8-6 15-4 22 2 7-6 14-8 22-2-6 8-12 11-22 10-10 1-16-2-22-10z" fill="#78350f"/><circle cx="32" cy="24" r="6" fill="#f8fafc"/><path d="M31 24l6 3-5 3z" fill="#facc15"/>',
  fish:
    '<ellipse cx="30" cy="32" rx="16" ry="11" fill="#22d3ee"/><path d="M44 32l10-9v18l-10-9z" fill="#0891b2"/><circle cx="22" cy="29" r="2.3" fill="#0f172a"/>',
  bear:
    '<circle cx="20" cy="21" r="6" fill="#78350f"/><circle cx="44" cy="21" r="6" fill="#78350f"/><circle cx="32" cy="34" r="15" fill="#92400e"/><ellipse cx="32" cy="38" rx="6" ry="4.5" fill="#fcd34d"/><circle cx="27" cy="30" r="2.2" fill="#0f172a"/><circle cx="37" cy="30" r="2.2" fill="#0f172a"/>',

  // Intrus 3
  tree:
    '<rect x="28" y="36" width="8" height="16" fill="#92400e"/><circle cx="32" cy="25" r="13" fill="#22c55e"/><circle cx="23" cy="30" r="9" fill="#16a34a"/><circle cx="41" cy="30" r="9" fill="#16a34a"/>',
  lamp:
    '<path d="M22 14h20l5 16H17l5-16z" fill="#fde047"/><path d="M32 30v19M23 50h18" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>',
  red:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#dc2626"/><circle cx="32" cy="32" r="9" fill="#fca5a5"/>',
  plane:
    '<path d="M12 34l40-12-8 14 8 10-16-4-10 8v-9l-14-7z" fill="#e2e8f0"/>',
  glass:
    '<path d="M21 15h22l-3 36H24l-3-36z" fill="#bae6fd" opacity="0.8" stroke="#e0f2fe" stroke-width="2.5"/>',
  watch:
    '<rect x="26" y="10" width="12" height="44" rx="2" fill="#475569"/><circle cx="32" cy="32" r="12" fill="#f8fafc" stroke="#38bdf8" stroke-width="3"/><path d="M32 25v7l5 3" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>',
  road:
    '<path d="M22 12h20l10 40H12l10-40z" fill="#475569"/><path d="M32 16v8M32 29v8M32 42v7" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>',
  rain:
    '<path d="M20 33h24a8 8 0 0 0 1-16 10 10 0 0 0-20-2 8 8 0 0 0-5 18z" fill="#94a3b8"/><path d="M22 40l-3 9M32 40l-3 9M42 40l-3 9" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>',
  bag:
    '<path d="M24 21v-4a8 8 0 0 1 16 0v4" stroke="#f59e0b" stroke-width="3.5" fill="none"/><rect x="16" y="21" width="32" height="28" rx="4" fill="#d97706"/>',
  wall:
    '<rect x="13" y="17" width="38" height="30" rx="2" fill="#b91c1c"/><path d="M13 27h38M13 37h38M32 17v10M23 27v10M41 27v10M32 37v10" stroke="#fca5a5" stroke-width="2"/>',
  sit:
    '<circle cx="24" cy="16" r="5" fill="#a855f7"/><path d="M24 21v13h13v13M24 28h11M18 39h22M18 39v10M37 39v10" stroke="#e9d5ff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',

  // Transport
  bus:
    '<rect x="11" y="18" width="42" height="24" rx="5" fill="#f59e0b"/><rect x="15" y="23" width="10" height="8" rx="1.5" fill="#bae6fd"/><rect x="28" y="23" width="10" height="8" rx="1.5" fill="#bae6fd"/><rect x="41" y="23" width="8" height="12" rx="1.5" fill="#bae6fd"/><circle cx="20" cy="44" r="5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/><circle cx="44" cy="44" r="5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>',
  bike:
    '<circle cx="18" cy="42" r="9" fill="none" stroke="#38bdf8" stroke-width="3.5"/><circle cx="46" cy="42" r="9" fill="none" stroke="#38bdf8" stroke-width="3.5"/><path d="M18 42l11-15h11l6 15M29 27l4 15h-15M26 22h7M38 22h6" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  boat:
    '<path d="M32 14v22l15-6-15-16z" fill="#f8fafc"/><path d="M32 18L19 34h13V18z" fill="#bae6fd"/><path d="M12 38h40l-6 10H18l-6-10z" fill="#d97706"/><path d="M10 51c5-2 9 2 14 0s9 2 14 0 9 2 16 0" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" fill="none"/>',
  taxi:
    '<rect x="25" y="18" width="14" height="5" rx="1.5" fill="#1e293b"/><path d="M14 35l5-12h26l5 12H14z" fill="#facc15"/><rect x="10" y="34" width="44" height="11" rx="4" fill="#eab308"/><rect x="20" y="26" width="24" height="8" rx="2" fill="#bae6fd"/><circle cx="20" cy="46" r="5.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/><circle cx="44" cy="46" r="5.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>',
  truck:
    '<rect x="10" y="21" width="28" height="20" rx="3" fill="#38bdf8"/><path d="M38 26h11l5 7v8H38V26z" fill="#f97316"/><rect x="41" y="29" width="7" height="5" rx="1" fill="#bae6fd"/><circle cx="20" cy="44" r="5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/><circle cx="45" cy="44" r="5" fill="#0f172a" stroke="#cbd5e1" stroke-width="2.5"/>',
  ship:
    '<rect x="24" y="14" width="16" height="10" rx="2" fill="#e2e8f0"/><rect x="18" y="24" width="28" height="10" rx="2" fill="#f8fafc"/><path d="M11 34h42l-5 13H16l-5-13z" fill="#ef4444"/><path d="M10 50c6-2 10 2 16 0s10 2 16 0 8 2 12 0" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" fill="none"/>',
  metro:
    '<rect x="16" y="13" width="32" height="34" rx="8" fill="#6366f1"/><rect x="21" y="19" width="22" height="13" rx="2" fill="#bae6fd"/><circle cx="23" cy="39" r="2.8" fill="#fde047"/><circle cx="41" cy="39" r="2.8" fill="#fde047"/><path d="M21 51l4-4M43 51l-4-4" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>',

  // Weather
  sunny:
    '<circle cx="32" cy="32" r="12" fill="#facc15"/><path d="M32 10v6M32 48v6M10 32h6M48 32h6M16.5 16.5l4.2 4.2M43.3 43.3l4.2 4.2M47.5 16.5l-4.2 4.2M20.7 43.3l-4.2 4.2" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>',
  wind:
    '<path d="M12 24h30a5 5 0 1 0-5-5M10 33h38a5 5 0 1 1-5 5M16 42h20a4 4 0 1 1-4 4" stroke="#bae6fd" stroke-width="3.5" stroke-linecap="round" fill="none"/>',
  storm:
    '<path d="M18 33h28a8 8 0 0 0 1-16 10 10 0 0 0-20-2 8 8 0 0 0-9 18z" fill="#64748b"/><path d="M33 33l-7 10h7l-5 11 13-14h-7l5-7z" fill="#facc15"/>',
  fog:
    '<path d="M18 28h28a7 7 0 0 0 1-14 9 9 0 0 0-17-2 7 7 0 0 0-12 16z" fill="#cbd5e1"/><path d="M13 36h38M17 43h30M13 50h38" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>',
  ice:
    '<path d="M16 20l16-8 16 8v22l-16 10-16-10V20z" fill="#7dd3fc" stroke="#e0f2fe" stroke-width="2.5"/><path d="M32 12v40M16 20l16 9 16-9" stroke="#e0f2fe" stroke-width="2" fill="none"/>',
  rainbow:
    '<path d="M12 44a20 20 0 0 1 40 0" stroke="#ef4444" stroke-width="4" fill="none"/><path d="M16 44a16 16 0 0 1 32 0" stroke="#facc15" stroke-width="4" fill="none"/><path d="M20 44a12 12 0 0 1 24 0" stroke="#22c55e" stroke-width="4" fill="none"/><path d="M24 44a8 8 0 0 1 16 0" stroke="#3b82f6" stroke-width="4" fill="none"/>',
  thunder:
    '<path d="M36 10L19 34h12l-5 20 19-26H33l3-18z" fill="#facc15" stroke="#fef08a" stroke-width="1.5"/>',

  // Colors
  yellow:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#eab308"/><circle cx="32" cy="32" r="9" fill="#fef08a"/>',
  orange:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#ea580c"/><circle cx="32" cy="32" r="9" fill="#fdba74"/>',
  purple:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#9333ea"/><circle cx="32" cy="32" r="9" fill="#d8b4fe"/>',
  pink:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#db2777"/><circle cx="32" cy="32" r="9" fill="#fbcfe8"/>',
  black:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#090d16" stroke="#64748b" stroke-width="2.5"/><circle cx="32" cy="32" r="9" fill="#334155"/>',
  white:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="#e2e8f0"/>',
  brown:
    '<rect x="14" y="14" width="36" height="36" rx="8" fill="#78350f"/><circle cx="32" cy="32" r="9" fill="#d97706"/>',

  // Family
  mom:
    '<circle cx="32" cy="24" r="10" fill="#fed7aa"/><path d="M20 26c0-9 5-14 12-14s12 5 12 14c-3-4-7-6-12-6s-9 2-12 6z" fill="#92400e"/><path d="M18 52c0-8 6-13 14-13s14 5 14 13" fill="#ec4899"/>',
  dad:
    '<circle cx="32" cy="24" r="10" fill="#fed7aa"/><path d="M22 21c2-6 18-6 20 0-3-3-17-3-20 0z" fill="#334155"/><path d="M18 52c0-8 6-13 14-13s14 5 14 13" fill="#3b82f6"/>',
  sister:
    '<circle cx="32" cy="26" r="9" fill="#fed7aa"/><circle cx="20" cy="24" r="4.5" fill="#f59e0b"/><circle cx="44" cy="24" r="4.5" fill="#f59e0b"/><path d="M20 52c0-7 5-12 12-12s12 5 12 12" fill="#a855f7"/>',
  brother:
    '<circle cx="32" cy="26" r="9" fill="#fed7aa"/><path d="M22 21l10-6 10 6" fill="#78350f"/><path d="M20 52c0-7 5-12 12-12s12 5 12 12" fill="#10b981"/>',
  baby:
    '<circle cx="32" cy="30" r="11" fill="#fed7aa"/><path d="M31 19c2-4 5-3 4 1" stroke="#92400e" stroke-width="2.5" fill="none"/><circle cx="28" cy="28" r="1.8" fill="#0f172a"/><circle cx="36" cy="28" r="1.8" fill="#0f172a"/><circle cx="32" cy="35" r="3.5" fill="#38bdf8"/>',
  grandma:
    '<circle cx="32" cy="14" r="5" fill="#e2e8f0"/><circle cx="32" cy="27" r="10" fill="#fed7aa"/><path d="M22 24c2-6 18-6 20 0" fill="#e2e8f0"/><circle cx="28" cy="27" r="3" fill="none" stroke="#475569" stroke-width="1.8"/><circle cx="36" cy="27" r="3" fill="none" stroke="#475569" stroke-width="1.8"/><path d="M18 52c0-8 6-12 14-12s14 4 14 12" fill="#8b5cf6"/>',
  grandpa:
    '<circle cx="32" cy="26" r="10" fill="#fed7aa"/><path d="M25 32h14c-1 5-13 5-14 0z" fill="#e2e8f0"/><circle cx="28" cy="25" r="3" fill="none" stroke="#475569" stroke-width="1.8"/><circle cx="36" cy="25" r="3" fill="none" stroke="#475569" stroke-width="1.8"/><path d="M18 52c0-8 6-12 14-12s14 4 14 12" fill="#0ea5e9"/>',
  aunt:
    '<circle cx="32" cy="25" r="9.5" fill="#fed7aa"/><path d="M20 26c1-11 23-11 24 0" fill="#b45309"/><path d="M19 52c0-8 6-12 13-12s13 4 13 12" fill="#f43f5e"/>',
  uncle:
    '<circle cx="32" cy="25" r="9.5" fill="#fed7aa"/><path d="M22 21h20v3H22z" fill="#475569"/><path d="M19 52c0-8 6-12 13-12s13 4 13 12" fill="#f59e0b"/>',
  cousin:
    '<circle cx="32" cy="26" r="9" fill="#fed7aa"/><path d="M22 20c3-6 17-6 20 0" fill="#0284c7"/><path d="M20 52c0-7 5-12 12-12s12 5 12 12" fill="#22c55e"/>',

  // Clothes
  pants:
    '<path d="M20 14h24l4 36H36l-4-20-4 20H16l4-36z" fill="#2563eb"/><path d="M20 14h24v5H20z" fill="#1d4ed8"/>',
  hat:
    '<path d="M20 34c0-10 5-16 12-16s12 6 12 16H20z" fill="#f59e0b"/><rect x="11" y="34" width="42" height="6" rx="3" fill="#d97706"/><path d="M20 31h24v3H20z" fill="#ef4444"/>',
  coat:
    '<path d="M21 13l11 5 11-5 10 9-4 28H15l-4-28 10-9z" fill="#b45309"/><path d="M32 18v32" stroke="#78350f" stroke-width="2.5"/><circle cx="28" cy="28" r="1.8" fill="#fde68a"/><circle cx="28" cy="37" r="1.8" fill="#fde68a"/>',
  dress:
    '<path d="M25 14h14l-2 13 12 23H15l12-23-2-13z" fill="#ec4899"/><path d="M27 27h10" stroke="#fbcfe8" stroke-width="2.5"/>',
  socks:
    '<path d="M22 14h11v20l10 6a5 5 0 0 1-5 8l-16-9V14z" fill="#f8fafc"/><path d="M22 14h11v6H22z" fill="#ef4444"/>',
  jacket:
    '<path d="M20 14l12 4 12-4 9 9-4 10-5-2v19H20V31l-5 2-4-10 9-9z" fill="#10b981"/><path d="M32 18v32" stroke="#065f46" stroke-width="2.5"/>',
  skirt:
    '<path d="M21 18h22l8 30H13l8-30z" fill="#8b5cf6"/><rect x="21" y="15" width="22" height="5" rx="1.5" fill="#6d28d9"/>',
  scarf:
    '<rect x="17" y="18" width="30" height="10" rx="5" fill="#ef4444"/><path d="M35 28h10v22l-5-3-5 3V28z" fill="#dc2626"/>',
};

const FALLBACK_SVG =
  '<rect x="16" y="16" width="32" height="32" rx="8" fill="#334155" stroke="#94a3b8" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="#38bdf8"/>';

const svgImageCache = new Map<string, HTMLImageElement>();
const urlImageCache = new Map<string, HTMLImageElement>();

function getSvgImage(imgKey: string): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;
  const cached = svgImageCache.get(imgKey);
  if (cached) return cached;

  const shape = SVG_SHAPES[imgKey] ?? FALLBACK_SVG;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${shape}</svg>`;
  const img = new Image();
  img.src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  svgImageCache.set(imgKey, img);
  return img;
}

export function getWordImage(
  imgKey: string,
  imgUrl?: string,
): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;

  if (imgUrl) {
    let custom = urlImageCache.get(imgUrl);
    if (!custom) {
      custom = new Image();
      custom.crossOrigin = 'anonymous';
      custom.src = imgUrl;
      urlImageCache.set(imgUrl, custom);
    }
    if (custom.complete && custom.naturalWidth > 0) {
      return custom;
    }
  }

  return getSvgImage(imgKey);
}

export function preloadVocabularyImages(
  items: ReadonlyArray<{ img: string; imgUrl?: string }>,
): void {
  if (typeof Image === 'undefined') return;
  for (const item of items) {
    getWordImage(item.img, item.imgUrl);
  }
}
