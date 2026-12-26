const RANKS = [
  { id: 1, srM: "Novajlija", srF: "Novajlija", en: "Newbie", minPoints: 0, buyable: false, badgeImg: "badges/rank1(Novice).jpg" },
  { id: 2, srM: "Napredni", srF: "Napredna", en: "Advanced", minPoints: 2500, buyable: false, badgeImg: "badges/rank2 (Pro).jpg" },
  { id: 3, srM: "Zvezda kluba", srF: "Zvezda kluba", en: "Club Star", minPoints: 8000, buyable: false, badgeImg: "badges/rank3 (Star).jpg" },
  { id: 4, srM: "Osvajač", srF: "Osvajačica", en: "Conqueror", minPoints: 20000, buyable: false, badgeImg: "badges/rank4 (Champ).jpg" },
  { id: 5, srM: "VIP 1", srF: "VIP 1", en: "VIP 1", minPoints: 40000, buyable: true, eur: 4.99, rsd: 590, badgeImg: "badges/vip1.jpg" },
  { id: 6, srM: "VIP 2", srF: "VIP 2", en: "VIP 2", minPoints: 70000, buyable: true, eur: 9.99, rsd: 1190, badgeImg: "badges/vip2.jpg" },
  { id: 7, srM: "VIP 3", srF: "VIP 3", en: "VIP 3", minPoints: 105000, buyable: true, eur: 14.99, rsd: 1790, badgeImg: "badges/vip3.jpg" },
  { id: 8, srM: "VIP 4", srF: "VIP 4", en: "VIP 4", minPoints: 145000, buyable: true, eur: 19.99, rsd: 2390, badgeImg: "badges/vip4.jpg" },
  { id: 9, srM: "VIP 5", srF: "VIP 5", en: "VIP 5", minPoints: 190000, buyable: true, eur: 24.99, rsd: 2990, badgeImg: "badges/vip5.jpg" },
  { id: 10, srM: "VIP 6", srF: "VIP 6", en: "VIP 6", minPoints: 240000, buyable: true, eur: 29.99, rsd: 3590, badgeImg: "badges/vip6.jpg" },
  { id: 11, srM: "VIP 7", srF: "VIP 7", en: "VIP 7", minPoints: 295000, buyable: true, eur: 39.99, rsd: 4790, badgeImg: "badges/vip7.jpg" },
  { id: 12, srM: "VIP 8", srF: "VIP 8", en: "VIP 8", minPoints: 350000, buyable: true, eur: 49.99, rsd: 5990, badgeImg: "badges/vip8.jpg" },
  { id: 13, srM: "VIP 9", srF: "VIP 9", en: "VIP 9", minPoints: 410000, buyable: true, eur: 69.99, rsd: 8390, badgeImg: "badges/vip9.jpg" },
  { id: 14, srM: "VIP 10", srF: "VIP 10", en: "VIP 10", minPoints: 480000, buyable: true, eur: 99.99, rsd: 11990, badgeImg: "badges/vip10.jpg" },
  { id: 16, srM: "Legendary", srF: "Legendary", en: "Legendary", minPoints: 650000, buyable: false, badgeImg: "badges/rank5 (Legend).jpg" },
  { id: 17, srM: "Mistik", srF: "Mistik", en: "Mistik", minPoints: 1000000, buyable: false, badgeImg: "badges/rank6(Mystic).jpg" },
  { id: 15, srM: "MODERATOR", srF: "MODERATOR", en: "MODERATOR", minPoints: 99999999, buyable: false, badgeImg: "badges/mod (Moderator).jpg" },
  { id: 99, srM: "BOSS", srF: "BOSS", en: "BOSS", minPoints: 999999999, buyable: false, badgeImg: "badges/boss(Tvoj carski BOSS grb).jpg" }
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

const INITIAL_BOTS = [];


const INITIAL_CLANS = [
  { tag: "VELVET", name: "Velvet Kiss", points: 6400 },
  { tag: "NIGHT", name: "Night Owls", points: 4500 },
  { tag: "PULSE", name: "Neon Pulse", points: 1650 },
  { tag: "SHADOW", name: "Shadow Club", points: 900 }
];

