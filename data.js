const RANKS = [
  { id: 1, srM: "Novajlija", srF: "Novajlija", en: "Newbie", minPoints: 0, buyable: false },
  { id: 2, srM: "Napredni", srF: "Napredna", en: "Advanced", minPoints: 2500, buyable: false },
  { id: 3, srM: "Zvezda kluba", srF: "Zvezda kluba", en: "Club Star", minPoints: 10000, buyable: false },
  { id: 4, srM: "Osvajač", srF: "Osvajačica", en: "Conqueror", minPoints: 25000, buyable: true, eur: 2.99, rsd: 350 },
  { id: 5, srM: "VIP 1", srF: "VIP 1", en: "VIP 1", minPoints: 60000, buyable: true, eur: 4.99, rsd: 590 },
  { id: 6, srM: "VIP 2", srF: "VIP 2", en: "VIP 2", minPoints: 120000, buyable: true, eur: 9.99, rsd: 1180 },
  { id: 7, srM: "VIP 3", srF: "VIP 3", en: "VIP 3", minPoints: 220000, buyable: true, eur: 14.99, rsd: 1770 },
  { id: 8, srM: "VIP 4", srF: "VIP 4", en: "VIP 4", minPoints: 350000, buyable: true, eur: 19.99, rsd: 2350 },
  { id: 9, srM: "VIP 5", srF: "VIP 5", en: "VIP 5", minPoints: 550000, buyable: true, eur: 24.99, rsd: 2950 },
  { id: 10, srM: "VIP 6", srF: "VIP 6", en: "VIP 6", minPoints: 800000, buyable: true, eur: 29.99, rsd: 3550 },
  { id: 11, srM: "VIP 7", srF: "VIP 7", en: "VIP 7", minPoints: 1100000, buyable: true, eur: 39.99, rsd: 4700 },
  { id: 12, srM: "VIP 8", srF: "VIP 8", en: "VIP 8", minPoints: 1500000, buyable: true, eur: 49.99, rsd: 5900 },
  { id: 13, srM: "VIP 9", srF: "VIP 9", en: "VIP 9", minPoints: 2000000, buyable: true, eur: 69.99, rsd: 8200 },
    { id: 14, srM: "VIP 10", srF: "VIP 10", en: "VIP 10", minPoints: 3000000, buyable: true, eur: 99.99, rsd: 11800 },
  { id: 16, srM: "Legendary", srF: "Legendary", en: "Legendary", minPoints: 5000000, buyable: false },
  { id: 17, srM: "Mistik", srF: "Mistik", en: "Mistik", minPoints: 10000000, buyable: false },
  { id: 15, srM: "MODERATOR", srF: "MODERATOR", en: "MODERATOR", minPoints: 99999999, buyable: false },
  { id: 99, srM: "BOSS", srF: "BOSS", en: "BOSS", minPoints: 999999999, buyable: false }


];



const COIN_PACKAGES = [
  { id: "mini", name: "Mini", coins: 5000, bonus: 0, eur: 1.99, rsd: 235 },
  { id: "std", name: "Standard", coins: 15000, bonus: 1500, eur: 4.99, rsd: 590 },
  { id: "pop", name: "Popular", coins: 40000, bonus: 5000, eur: 9.99, rsd: 1180 },
  { id: "pro", name: "Pro Club", coins: 100000, bonus: 15000, eur: 19.99, rsd: 2350 },
  { id: "mega", name: "Mega Rich", coins: 300000, bonus: 60000, eur: 34.00, rsd: 4000 },
  { id: "kings", name: "King's Vault", coins: 1000000, bonus: 250000, eur: 50.00, rsd: 5890 }
];

const GIFTS = [
  { id: "kiss_viber", icon: "💋", sr: "Viber Poljubac", en: "Viber Kiss", cost: 100, leaguePts: 120 },
  { id: "rose", icon: "🌹", sr: "Crvena Ruža", en: "Red Rose", cost: 250, leaguePts: 300 },
  { id: "cocktail", icon: "🍸", sr: "Neonski Koktel", en: "Neon Cocktail", cost: 500, leaguePts: 650 },
  { id: "champagne", icon: "🍾", sr: "Šampanjac", en: "Champagne", cost: 1500, leaguePts: 2000 },
  { id: "diamond", icon: "💎", sr: "Kraljevski Dijamant", en: "Royal Diamond", cost: 5000, leaguePts: 7000 }
];

const FRAMES = [
  { id: "frame-default", sr: "Klasični", en: "Classic", cost: 0 },
  { id: "frame-neon-pink", sr: "Neonska Ruža", en: "Neon Pink", cost: 1000 },
  { id: "frame-cyber-blue", sr: "Sajber Led", en: "Cyber Ice", cost: 2500 },
  { id: "frame-fire", sr: "Vatreni Prsten", en: "Fire Ring", cost: 6000 },
  { id: "frame-diamond", sr: "Dijamantski Sjaj", en: "Diamond Glow", cost: 15000 },
  { id: "frame-royal-boss", sr: "Kraljevski Zlatni", en: "Royal Gold", cost: 50000 }
];

const INITIAL_BOTS = [
  { id: "p2", name: "Elena", gender: "F", avatar: "💃", rankId: 5, coins: 12400, points: 1100, frame: "frame-neon-pink", clan: "VELVET", contribution: 1400 },
  { id: "p3", name: "Marko", gender: "M", avatar: "🕺", rankId: 3, coins: 4200, points: 520, frame: "frame-cyber-blue", clan: "NIGHT", contribution: 900 },
  { id: "p4", name: "Sofia", gender: "F", avatar: "👸", rankId: 9, coins: 85000, points: 4500, frame: "frame-diamond", clan: "VELVET", contribution: 3200 },
  { id: "p5", name: "Luka", gender: "M", avatar: "😎", rankId: 2, coins: 3100, points: 210, frame: "frame-default", clan: "PULSE", contribution: 400 },
  { id: "p6", name: "Mia", gender: "F", avatar: "🦋", rankId: 6, coins: 19000, points: 1800, frame: "frame-fire", clan: "VELVET", contribution: 1800 },
  { id: "p7", name: "Stefan", gender: "M", avatar: "🔥", rankId: 11, coins: 30000, points: 3100, frame: "frame-cyber-blue", clan: "NIGHT", contribution: 2100 },
  { id: "p8", name: "Nina", gender: "F", avatar: "🌸", rankId: 1, coins: 3000, points: 40, frame: "frame-default", clan: "PULSE", contribution: 150 },
  { id: "p9", name: "Aleksa", gender: "M", avatar: "🦁", rankId: 7, coins: 24500, points: 2200, frame: "frame-fire", clan: "NIGHT", contribution: 1500 },
  { id: "p10", name: "Tara", gender: "F", avatar: "✨", rankId: 4, coins: 8800, points: 980, frame: "frame-neon-pink", clan: "PULSE", contribution: 1100 }
];

const INITIAL_CLANS = [
  { tag: "VELVET", name: "Velvet Kiss", points: 6400 },
  { tag: "NIGHT", name: "Night Owls", points: 4500 },
  { tag: "PULSE", name: "Neon Pulse", points: 1650 },
  { tag: "SHADOW", name: "Shadow Club", points: 900 }
];

