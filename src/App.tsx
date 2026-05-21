import React, { useEffect, useMemo, useState } from "react";
import {
  Heart,
  Timer,
  Gift,
  ChevronRight,
  Check,
  Lock,
  Globe2,
  MapPin,
  MailCheck,
  RotateCcw,
} from "lucide-react";

const featuredNations = [
  { id: "nl", name: "Netherlands", flag: "🇳🇱", region: "Europe" },
  { id: "ar", name: "Argentina", flag: "🇦🇷", region: "Americas" },
  { id: "br", name: "Brazil", flag: "🇧🇷", region: "Americas" },
  { id: "gb", name: "England", flag: "🇬🇧", region: "Europe" },
  { id: "fr", name: "France", flag: "🇫🇷", region: "Europe" },
  { id: "de", name: "Germany", flag: "🇩🇪", region: "Europe" },
  { id: "es", name: "Spain", flag: "🇪🇸", region: "Europe" },
  { id: "us", name: "United States", flag: "🇺🇸", region: "Americas" },
];ß

const nations = [
  ...featuredNations,

  // UEFA
  { id: "at", name: "Austria", flag: "🇦🇹", region: "Europe" },
  { id: "be", name: "Belgium", flag: "🇧🇪", region: "Europe" },
  { id: "ba", name: "Bosnia and Herzegovina", flag: "🇧🇦", region: "Europe" },
  { id: "hr", name: "Croatia", flag: "🇭🇷", region: "Europe" },
  { id: "cz", name: "Czech Republic", flag: "🇨🇿", region: "Europe" },
  { id: "no", name: "Norway", flag: "🇳🇴", region: "Europe" },
  { id: "pt", name: "Portugal", flag: "🇵🇹", region: "Europe" },
  { id: "gb-sct", name: "Scotland", flag: "🏴", region: "Europe", shortName: "Scotland" },
  { id: "se", name: "Sweden", flag: "🇸🇪", region: "Europe" },
  { id: "ch", name: "Switzerland", flag: "🇨🇭", region: "Europe" },
  { id: "tr", name: "Türkiye", flag: "🇹🇷", region: "Europe" },

  // CONMEBOL
  { id: "co", name: "Colombia", flag: "🇨🇴", region: "Americas" },
  { id: "ec", name: "Ecuador", flag: "🇪🇨", region: "Americas" },
  { id: "py", name: "Paraguay", flag: "🇵🇾", region: "Americas" },
  { id: "uy", name: "Uruguay", flag: "🇺🇾", region: "Americas" },

  // CONCACAF
  { id: "ca", name: "Canada", flag: "🇨🇦", region: "Americas" },
  { id: "cw", name: "Curaçao", flag: "🇨🇼", region: "Americas" },
  { id: "ht", name: "Haiti", flag: "🇭🇹", region: "Americas" },
  { id: "mx", name: "Mexico", flag: "🇲🇽", region: "Americas" },
  { id: "pa", name: "Panama", flag: "🇵🇦", region: "Americas" },

  // AFC
  { id: "au", name: "Australia", flag: "🇦🇺", region: "Asia" },
  { id: "ir", name: "Iran", flag: "🇮🇷", region: "Asia" },
  { id: "iq", name: "Iraq", flag: "🇮🇶", region: "Asia" },
  { id: "jp", name: "Japan", flag: "🇯🇵", region: "Asia" },
  { id: "jo", name: "Jordan", flag: "🇯🇴", region: "Asia" },
  { id: "qa", name: "Qatar", flag: "🇶🇦", region: "Asia" },
  { id: "sa", name: "Saudi Arabia", flag: "🇸🇦", region: "Asia" },
  { id: "kr", name: "South Korea", flag: "🇰🇷", region: "Asia" },
  { id: "uz", name: "Uzbekistan", flag: "🇺🇿", region: "Asia" },

  // CAF
  { id: "dz", name: "Algeria", flag: "🇩🇿", region: "Africa" },
  { id: "cv", name: "Cape Verde", flag: "🇨🇻", region: "Africa" },
  { id: "cd", name: "DR Congo", flag: "🇨🇩", region: "Africa" },
  { id: "eg", name: "Egypt", flag: "🇪🇬", region: "Africa" },
  { id: "gh", name: "Ghana", flag: "🇬🇭", region: "Africa" },
  { id: "ci", name: "Ivory Coast", flag: "🇨🇮", region: "Africa" },
  { id: "ma", name: "Morocco", flag: "🇲🇦", region: "Africa" },
  { id: "sn", name: "Senegal", flag: "🇸🇳", region: "Africa" },
  { id: "za", name: "South Africa", flag: "🇿🇦", region: "Africa" },
  { id: "tn", name: "Tunisia", flag: "🇹🇳", region: "Africa" },

  // OFC
  { id: "nz", name: "New Zealand", flag: "🇳🇿", region: "Oceania" },
];

const groupedNations = {
  Europe: nations.filter((n) => n.region === "Europe"),
  Americas: nations.filter((n) => n.region === "Americas"),
  Africa: nations.filter((n) => n.region === "Africa"),
  Asia: nations.filter((n) => n.region === "Asia"),
  Oceania: nations.filter((n) => n.region === "Oceania"),
};

const localeCountryMap = {
  NL: "nl",
  FR: "fr",
  BR: "br",
  DE: "de",
  AR: "ar",
  ES: "es",
  PT: "pt",
  GB: "gb",
  UK: "gb",
  BE: "be",
  HR: "hr",
  US: "us",
  MX: "mx",
  JP: "jp",
  KR: "kr",
  MA: "ma",
  SN: "sn",
  CA: "ca",
  UY: "uy",
  CO: "co",
  AU: "au",
  SA: "sa",
  CH: "ch",
  SE: "se",
};

function countryIdFromCoordinates(latitude, longitude) {
  const boxes = [
    { id: "nl", lat: [50.7, 53.7], lon: [3.2, 7.3] },
    { id: "be", lat: [49.4, 51.6], lon: [2.5, 6.5] },
    { id: "fr", lat: [41.0, 51.5], lon: [-5.5, 9.8] },
    { id: "de", lat: [47.0, 55.2], lon: [5.5, 15.5] },
    { id: "es", lat: [36.0, 43.9], lon: [-9.5, 4.5] },
    { id: "pt", lat: [36.8, 42.2], lon: [-9.8, -6.0] },
    { id: "gb", lat: [49.8, 59.0], lon: [-8.7, 2.1] },
    { id: "ch", lat: [45.7, 47.9], lon: [5.9, 10.6] },
    { id: "se", lat: [55.0, 69.2], lon: [10.5, 24.2] },
    { id: "hr", lat: [42.0, 46.7], lon: [13.0, 19.6] },
    { id: "us", lat: [24.0, 49.5], lon: [-125.0, -66.5] },
    { id: "mx", lat: [14.4, 32.8], lon: [-118.5, -86.5] },
    { id: "ca", lat: [41.5, 83.2], lon: [-141.0, -52.5] },
    { id: "br", lat: [-34.0, 5.4], lon: [-74.0, -34.0] },
    { id: "ar", lat: [-55.2, -21.8], lon: [-73.6, -53.6] },
    { id: "uy", lat: [-35.2, -30.0], lon: [-58.5, -53.0] },
    { id: "co", lat: [-4.5, 13.5], lon: [-79.5, -66.5] },
    { id: "jp", lat: [30.0, 46.0], lon: [129.0, 146.0] },
    { id: "kr", lat: [33.0, 39.0], lon: [124.0, 132.0] },
    { id: "ma", lat: [27.5, 36.1], lon: [-13.5, -1.0] },
    { id: "sn", lat: [12.0, 16.8], lon: [-17.8, -11.0] },
    { id: "au", lat: [-44.0, -10.0], lon: [112.0, 154.0] },
    { id: "sa", lat: [16.0, 32.5], lon: [34.0, 56.0] },
  ];

  return boxes.find((box) => latitude >= box.lat[0] && latitude <= box.lat[1] && longitude >= box.lon[0] && longitude <= box.lon[1])?.id || null;
}

function detectNationFromLocale() {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";

  const timezoneMap = {
    "Europe/Amsterdam": "nl",
    "Europe/Paris": "fr",
    "Europe/Berlin": "de",
    "Europe/Brussels": "be",
    "Europe/Madrid": "es",
    "Europe/Lisbon": "pt",
    "Europe/London": "gb",
    "Europe/Zurich": "ch",
    "Europe/Stockholm": "se",
    "Europe/Zagreb": "hr",
    "America/New_York": "us",
    "America/Chicago": "us",
    "America/Denver": "us",
    "America/Los_Angeles": "us",
    "America/Mexico_City": "mx",
    "America/Toronto": "ca",
    "America/Sao_Paulo": "br",
    "America/Argentina/Buenos_Aires": "ar",
    "America/Montevideo": "uy",
    "America/Bogota": "co",
    "Asia/Tokyo": "jp",
    "Asia/Seoul": "kr",
    "Africa/Casablanca": "ma",
    "Africa/Dakar": "sn",
    "Australia/Sydney": "au",
    "Asia/Riyadh": "sa",
  };

  if (timezoneMap[timezone]) return timezoneMap[timezone];

  const locale = navigator.language || navigator.languages?.[0] || "";
  const countryCode = locale.split("-")[1]?.toUpperCase();
  return countryCode ? localeCountryMap[countryCode] || null : null;
}

const questionsByNation = {
  nl: [
    { eyebrow: "Question 1/3", prompt: "Who scored the famous flying header for the Netherlands against Spain in 2014?", options: ["Arjen Robben", "Robin van Persie", "Wesley Sneijder"], answer: 1, image: "🦁" },
    { eyebrow: "Question 2/3", prompt: "How many European Championships has the Netherlands won?", options: ["0", "1", "2"], answer: 1, image: "🏆" },
    { eyebrow: "Question 3/3", prompt: "Which Dutch club was the first to win the European Cup?", options: ["Ajax", "PSV Eindhoven", "Feyenoord"], answer: 2, image: "🔥" },
  ],
  fr: [
    { eyebrow: "Question 1/3", prompt: "Who scored twice for France in the 1998 World Cup final?", options: ["Thierry Henry", "Zinedine Zidane", "Didier Deschamps"], answer: 1, image: "🇫🇷" },
    { eyebrow: "Question 2/3", prompt: "Which country did France beat in the 2018 World Cup final?", options: ["Croatia", "Belgium", "Argentina"], answer: 0, image: "🏆" },
    { eyebrow: "Question 3/3", prompt: "Which French club won the first-ever Champions League title for France?", options: ["Paris Saint-Germain", "Marseille", "Monaco"], answer: 1, image: "⭐" },
  ],
  br: [
    { eyebrow: "Question 1/3", prompt: "How many World Cups has Brazil won?", options: ["4", "5", "6"], answer: 1, image: "🇧🇷" },
    { eyebrow: "Question 2/3", prompt: "Which Brazilian legend was known as O Fenômeno?", options: ["Pelé", "Ronaldo", "Ronaldinho"], answer: 1, image: "👑" },
    { eyebrow: "Question 3/3", prompt: "Which country defeated Brazil in the 1998 World Cup final?", options: ["France", "Italy", "Germany"], answer: 0, image: "✨" },
  ],
  de: [
    { eyebrow: "Question 1/3", prompt: "Who scored Germany’s winning goal in the 2014 World Cup final?", options: ["Thomas Müller", "Mario Götze", "Miroslav Klose"], answer: 1, image: "🇩🇪" },
    { eyebrow: "Question 2/3", prompt: "Who is Germany’s all-time top scorer at the World Cup?", options: ["Gerd Müller", "Miroslav Klose", "Jürgen Klinsmann"], answer: 1, image: "🏆" },
    { eyebrow: "Question 3/3", prompt: "Which country did Germany beat 7-1 in the 2014 World Cup semi-final?", options: ["Argentina", "Brazil", "Portugal"], answer: 1, image: "⚡" },
  ],
  ar: [
    { eyebrow: "Question 1/3", prompt: "Who captained Argentina to the 2022 World Cup title?", options: ["Ángel Di María", "Lionel Messi", "Emiliano Martínez"], answer: 1, image: "🐐" },
    { eyebrow: "Question 2/3", prompt: "Which number did Diego Maradona famously wear for Argentina?", options: ["7", "9", "10"], answer: 2, image: "⭐" },
    { eyebrow: "Question 3/3", prompt: "Against which country did Maradona score the Hand of God goal?", options: ["Brazil", "England", "Italy"], answer: 1, image: "🔥" },
  ],
  es: [
    { eyebrow: "Question 1/3", prompt: "In which year did Spain win its first World Cup?", options: ["2008", "2010", "2012"], answer: 1, image: "🇪🇸" },
    { eyebrow: "Question 2/3", prompt: "Who scored Spain’s winning goal in the 2010 World Cup final?", options: ["Xavi", "David Villa", "Andrés Iniesta"], answer: 2, image: "🏆" },
    { eyebrow: "Question 3/3", prompt: "Which country did Spain beat in the Euro 2012 final?", options: ["Italy", "Germany", "Portugal"], answer: 0, image: "⭐" },
  ],
  pt: [
    { eyebrow: "Question 1/3", prompt: "Which major tournament did Portugal win in 2016?", options: ["World Cup", "European Championship", "Nations League"], answer: 1, image: "🇵🇹" },
    { eyebrow: "Question 2/3", prompt: "Who is Portugal’s all-time top scorer?", options: ["Eusébio", "Luís Figo", "Cristiano Ronaldo"], answer: 2, image: "🐐" },
    { eyebrow: "Question 3/3", prompt: "Which country did Portugal beat in the Euro 2016 final?", options: ["France", "Spain", "Germany"], answer: 0, image: "🏆" },
  ],
  gb: [
    { eyebrow: "Question 1/3", prompt: "In which year did England win the World Cup?", options: ["1962", "1966", "1970"], answer: 1, image: "🇬🇧" },
    { eyebrow: "Question 2/3", prompt: "Who scored a hat-trick for England in the 1966 World Cup final?", options: ["Bobby Charlton", "Geoff Hurst", "Gary Lineker"], answer: 1, image: "🏆" },
    { eyebrow: "Question 3/3", prompt: "Which stadium hosted the 1966 World Cup final?", options: ["Old Trafford", "Wembley", "Anfield"], answer: 1, image: "🏟️" },
  ],
  be: [
    { eyebrow: "Question 1/3", prompt: "What is Belgium’s national team nickname?", options: ["The Red Devils", "The Golden Lions", "The Eagles"], answer: 0, image: "🇧🇪" },
    { eyebrow: "Question 2/3", prompt: "Which country did Belgium beat in the 2018 World Cup third-place match?", options: ["England", "France", "Brazil"], answer: 0, image: "🏆" },
    { eyebrow: "Question 3/3", prompt: "Who scored Belgium’s famous late winner against Japan in 2018?", options: ["Eden Hazard", "Nacer Chadli", "Romelu Lukaku"], answer: 1, image: "⚡" },
  ],
  hr: [
    { eyebrow: "Question 1/3", prompt: "Which World Cup final did Croatia reach for the first time?", options: ["1998", "2018", "2022"], answer: 1, image: "🇭🇷" },
    { eyebrow: "Question 2/3", prompt: "Which Croatian won the Ballon d’Or in 2018?", options: ["Luka Modrić", "Ivan Rakitić", "Davor Šuker"], answer: 0, image: "⭐" },
    { eyebrow: "Question 3/3", prompt: "Which country beat Croatia in the 2018 World Cup final?", options: ["France", "Argentina", "Germany"], answer: 0, image: "🏆" },
  ],
  us: [
    { eyebrow: "Question 1/3", prompt: "What is the nickname of the USA men’s national team?", options: ["The Stars", "The Yanks", "The Eagles"], answer: 1, image: "🇺🇸" },
    { eyebrow: "Question 2/3", prompt: "Which American became famous for the 2010 World Cup goal against Algeria?", options: ["Clint Dempsey", "Landon Donovan", "Tim Howard"], answer: 1, image: "⚽" },
    { eyebrow: "Question 3/3", prompt: "Which USA goalkeeper made a World Cup record 16 saves in one match in 2014?", options: ["Brad Friedel", "Kasey Keller", "Tim Howard"], answer: 2, image: "🧤" },
  ],
  mx: [
    { eyebrow: "Question 1/3", prompt: "What is Mexico’s national team commonly known as?", options: ["El Tri", "La Roja", "Los Cafeteros"], answer: 0, image: "🇲🇽" },
    { eyebrow: "Question 2/3", prompt: "Which Mexican goalkeeper became famous for his colourful kits and acrobatic style?", options: ["Jorge Campos", "Guillermo Ochoa", "Oswaldo Sánchez"], answer: 0, image: "🧤" },
    { eyebrow: "Question 3/3", prompt: "Which country did Mexico beat in the opening game of the 2018 World Cup?", options: ["Germany", "Brazil", "Spain"], answer: 0, image: "🔥" },
  ],
  jp: [
    { eyebrow: "Question 1/3", prompt: "What is Japan’s national team nickname?", options: ["Samurai Blue", "Blue Dragons", "Rising Stars"], answer: 0, image: "🇯🇵" },
    { eyebrow: "Question 2/3", prompt: "Which two giants did Japan beat in the 2022 World Cup group stage?", options: ["Germany and Spain", "Brazil and France", "Italy and Portugal"], answer: 0, image: "⚡" },
    { eyebrow: "Question 3/3", prompt: "Which former Japan midfielder played for AC Milan and CSKA Moscow?", options: ["Shinji Kagawa", "Keisuke Honda", "Hidetoshi Nakata"], answer: 1, image: "⭐" },
  ],
  kr: [
    { eyebrow: "Question 1/3", prompt: "Which country did South Korea co-host the 2002 World Cup with?", options: ["China", "Japan", "Australia"], answer: 1, image: "🇰🇷" },
    { eyebrow: "Question 2/3", prompt: "Which South Korean star became a Premier League icon at Tottenham?", options: ["Park Ji-sung", "Son Heung-min", "Lee Kang-in"], answer: 1, image: "⭐" },
    { eyebrow: "Question 3/3", prompt: "Which country did South Korea famously knock out of the 2018 World Cup group stage?", options: ["Germany", "Spain", "Argentina"], answer: 0, image: "🔥" },
  ],
  ma: [
    { eyebrow: "Question 1/3", prompt: "Which African country reached the World Cup semi-finals in 2022?", options: ["Senegal", "Morocco", "Ghana"], answer: 1, image: "🇲🇦" },
    { eyebrow: "Question 2/3", prompt: "Which country did Morocco beat on penalties in the 2022 round of 16?", options: ["Spain", "Portugal", "Belgium"], answer: 0, image: "🏆" },
    { eyebrow: "Question 3/3", prompt: "Which Moroccan defender became known for his Panenka penalty against Spain?", options: ["Achraf Hakimi", "Noussair Mazraoui", "Romain Saïss"], answer: 0, image: "✨" },
  ],
  sn: [
    { eyebrow: "Question 1/3", prompt: "Which country did Senegal beat in the opening match of the 2002 World Cup?", options: ["France", "Brazil", "Germany"], answer: 0, image: "🇸🇳" },
    { eyebrow: "Question 2/3", prompt: "Which Senegal star won the Champions League with Liverpool?", options: ["Sadio Mané", "El Hadji Diouf", "Kalidou Koulibaly"], answer: 0, image: "⭐" },
    { eyebrow: "Question 3/3", prompt: "Which continental tournament did Senegal win in 2021?", options: ["Africa Cup of Nations", "Gold Cup", "Asian Cup"], answer: 0, image: "🏆" },
  ],
  ca: [
    { eyebrow: "Question 1/3", prompt: "In which year did Canada return to the men’s World Cup after a long absence?", options: ["2018", "2022", "2026"], answer: 1, image: "🇨🇦" },
    { eyebrow: "Question 2/3", prompt: "Which Canadian star plays for Bayern Munich?", options: ["Jonathan David", "Alphonso Davies", "Cyle Larin"], answer: 1, image: "⭐" },
    { eyebrow: "Question 3/3", prompt: "Against which country did Alphonso Davies score Canada’s first ever men’s World Cup goal?", options: ["Belgium", "Morocco", "Croatia"], answer: 2, image: "🔥" },
  ],
};

const fallbackCountryFacts = {
  at: {
    player: "David Alaba",
    tournament: "European Championship",
    nickname: "Das Team",
  },
  ba: {
    player: "Edin Džeko",
    tournament: "2014 FIFA World Cup",
    nickname: "The Dragons",
  },
  no: {
    player: "Erling Haaland",
    tournament: "1998 FIFA World Cup",
    nickname: "Løvene",
  },
  ch: {
    player: "Xherdan Shaqiri",
    tournament: "2022 FIFA World Cup",
    nickname: "Nati",
  },
  tr: {
    player: "Hakan Çalhanoğlu",
    tournament: "2002 FIFA World Cup",
    nickname: "Ay-Yıldızlılar",
  },
  se: {
    player: "Zlatan Ibrahimović",
    tournament: "1958 FIFA World Cup",
    nickname: "Blågult",
  },
  co: {
    player: "James Rodríguez",
    tournament: "2014 FIFA World Cup",
    nickname: "Los Cafeteros",
  },
  ec: {
    player: "Enner Valencia",
    tournament: "2022 FIFA World Cup",
    nickname: "La Tri",
  },
  py: {
    player: "José Luis Chilavert",
    tournament: "2010 FIFA World Cup",
    nickname: "La Albirroja",
  },
  uy: {
    player: "Luis Suárez",
    tournament: "1950 FIFA World Cup",
    nickname: "La Celeste",
  },
  cw: {
    player: "Leandro Bacuna",
    tournament: "CONCACAF Nations League",
    nickname: "La Familia Azul",
  },
  ht: {
    player: "Duckens Nazon",
    tournament: "1974 FIFA World Cup",
    nickname: "Les Grenadiers",
  },
  pa: {
    player: "Blas Pérez",
    tournament: "2018 FIFA World Cup",
    nickname: "Los Canaleros",
  },
  au: {
    player: "Tim Cahill",
    tournament: "2006 FIFA World Cup",
    nickname: "Socceroos",
  },
  ir: {
    player: "Ali Daei",
    tournament: "1998 FIFA World Cup",
    nickname: "Team Melli",
  },
  iq: {
    player: "Younis Mahmoud",
    tournament: "2007 AFC Asian Cup",
    nickname: "Lions of Mesopotamia",
  },
  jo: {
    player: "Musa Al-Taamari",
    tournament: "2023 AFC Asian Cup",
    nickname: "The Chivalrous Ones",
  },
  qa: {
    player: "Akram Afif",
    tournament: "2022 FIFA World Cup",
    nickname: "The Maroons",
  },
  sa: {
    player: "Salem Al-Dawsari",
    tournament: "2022 FIFA World Cup",
    nickname: "The Green Falcons",
  },
  uz: {
    player: "Eldor Shomurodov",
    tournament: "AFC Asian Cup",
    nickname: "White Wolves",
  },
  dz: {
    player: "Riyad Mahrez",
    tournament: "2014 FIFA World Cup",
    nickname: "Les Fennecs",
  },
  cv: {
    player: "Bebé",
    tournament: "Africa Cup of Nations",
    nickname: "Blue Sharks",
  },
  cd: {
    player: "Yoane Wissa",
    tournament: "1974 FIFA World Cup",
    nickname: "The Leopards",
  },
  eg: {
    player: "Mohamed Salah",
    tournament: "Africa Cup of Nations",
    nickname: "The Pharaohs",
  },
  gh: {
    player: "Asamoah Gyan",
    tournament: "2010 FIFA World Cup",
    nickname: "Black Stars",
  },
  ci: {
    player: "Didier Drogba",
    tournament: "Africa Cup of Nations",
    nickname: "The Elephants",
  },
  za: {
    player: "Benny McCarthy",
    tournament: "2010 FIFA World Cup",
    nickname: "Bafana Bafana",
  },
  tn: {
    player: "Youssef Msakni",
    tournament: "2018 FIFA World Cup",
    nickname: "The Eagles of Carthage",
  },
  nz: {
    player: "Chris Wood",
    tournament: "2010 FIFA World Cup",
    nickname: "All Whites",
  },
};

function generateGenericQuestions(countryId, countryName, flag) {
  const facts = fallbackCountryFacts[countryId];

  if (!facts) {
    return [
      {
        eyebrow: "Question 1/3",
        prompt: `What is the nickname most associated with the ${countryName} national football team?`,
        options: ["The Lions", "The Eagles", "The National Team", "The Warriors"],
        answer: 2,
        image: flag,
      },
      {
        eyebrow: "Question 2/3",
        prompt: `Which competition is considered the biggest stage in international football?`,
        options: ["UEFA Nations League", "FIFA World Cup", "Club World Cup"],
        answer: 1,
        image: "🏆",
      },
      {
        eyebrow: "Question 3/3",
        prompt: `What do passionate football supporters usually create inside stadiums?`,
        options: ["Atmosphere", "Silence", "Empty stands"],
        answer: 0,
        image: "⚽",
      },
    ];
  }

  return [
    {
      eyebrow: "Question 1/3",
      prompt: `Which nickname is associated with the ${countryName} national football team?`,
      options: [facts.nickname, "The Golden Boys", "The Invincibles"],
      answer: 0,
      image: flag,
    },
    {
      eyebrow: "Question 2/3",
      prompt: `Which player is strongly associated with ${countryName}'s modern football history?`,
      options: [facts.player, "David Beckham", "Ronaldinho"],
      answer: 0,
      image: "⭐",
    },
    {
      eyebrow: "Question 3/3",
      prompt: `Which major tournament or football moment is linked to ${countryName}?`,
      options: [facts.tournament, "UEFA Euro 1960", "1994 Copa América"],
      answer: 0,
      image: "🏆",
    },
  ];
}

function Hearts({ score, total = 3, glow = false, large = false }) {
  return (
    <div className="flex justify-center gap-1.5 sm:gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <Heart
          key={i}
          className={`${large ? "h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14" : "h-6 w-6 sm:h-8 sm:w-8"} ${
            i < score ? "fill-red-500 text-red-500" : "text-white/40"
          } ${glow && i < score ? "drop-shadow-[0_0_14px_rgba(255,0,80,.95)]" : ""}`}
        />
      ))}
    </div>
  );
}

function Button({ children, onClick, disabled, variant = "solid", className = "" }) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 transition active:scale-[.98] disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-white/35";
  const styles =
    variant === "outline"
      ? "border border-white/20 bg-transparent text-white hover:bg-white/10"
      : variant === "ghost"
      ? "bg-transparent text-white/70 hover:bg-white/10"
      : "bg-lime-400 text-black hover:bg-lime-300";

  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl border ${className}`}>{children}</div>;
}

function Shell({ children }) {
  return (
    <div className="min-h-screen overflow-hidden bg-black text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(180,255,0,.18),transparent_32%),radial-gradient(circle_at_80%_80%,rgba(255,90,0,.15),transparent_30%)]" />
      <div className="fixed inset-0 opacity-25 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[length:44px_44px]" />
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col px-3 py-4 sm:max-w-xl sm:px-5 sm:py-6 md:max-w-3xl lg:max-w-6xl lg:px-10">
        {children}
      </main>
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 font-black tracking-tight">
        <div className="grid h-8 w-8 place-items-center rounded bg-lime-400 text-black">D</div>
        DUNDLE
      </div>
      <div className="flex items-center gap-3 text-xs text-white/80">
        EN <Globe2 className="h-4 w-4" />
      </div>
    </div>
  );
}

export default function DundleFootballHeartPrototype() {
  const [screen, setScreen] = useState("home");
  const [nation, setNation] = useState(nations.find((n) => n.id === "nl") || nations[0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [email, setEmail] = useState("");
  const [newsletterOptIn, setNewsletterOptIn] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [search, setSearch] = useState("");
  const [openRegion, setOpenRegion] = useState("Europe");
  const normalizedSearch = search.trim().toLowerCase();
  const [detectedNationId, setDetectedNationId] = useState(null);
  const [locationStatus, setLocationStatus] = useState("detecting");
  const [campaignAccess, setCampaignAccess] = useState({
    valid: true,
    customerId: "demo_customer",
    orderId: "demo_order",
    duplicate: false,
  });
  

  const score = useMemo(() => answers.filter(Boolean).length, [answers]);
  const dynamicFeaturedNations = useMemo(() => {
    const detected = nations.find((n) => n.id === detectedNationId);
    if (!detected) return featuredNations;

    const remainingFeatured = featuredNations.filter((n) => n.id !== detected.id);
    return [detected, ...remainingFeatured].slice(0, featuredNations.length);
  }, [detectedNationId]);

  const filteredGroupedNations = useMemo(() => {
    return Object.entries(groupedNations).reduce((acc, [region, regionNations]) => {
      const filtered = regionNations.filter((n) => {
        const terms = [n.name, n.shortName, n.region, n.id].filter(Boolean).join(" ").toLowerCase();
        return terms.includes(normalizedSearch);
      });

      if (filtered.length > 0) acc[region] = filtered;
      return acc;
    }, {});
  }, [normalizedSearch]);
  const activeQuestions = questionsByNation[nation.id] || generateGenericQuestions(nation.id, nation.name, nation.flag);
  const currentQuestion = activeQuestions[questionIndex];

  const trackEvent = (eventName, payload = {}) => {
    console.log("Dundle campaign event:", {
      eventName,
      timestamp: new Date().toISOString(),
      ...payload,
    });
  };

  const start = () => {
    trackEvent("quiz_started", { country: nation.name, countryId: nation.id });
    setQuestionIndex(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(15);
    setScreen("quiz");
  };

  useEffect(() => {
    if (screen !== "quiz" || selected !== null) return;

    setTimeLeft(15);
  }, [questionIndex, screen, selected]);

  useEffect(() => {
    if (screen !== "quiz" || selected !== null) return;

    if (timeLeft <= 0) {
      handleAnswer(null);
      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((current) => current - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [timeLeft, screen, selected]);

  const handleAnswer = (index) => {
    if (selected !== null) return;

    setSelected(index === null ? "timeout" : index);
    const correct = index === currentQuestion.answer;
    trackEvent("question_answered", {
      country: nation.name,
      question: questionIndex + 1,
      answered: index !== null,
      correct,
    });

    setTimeout(() => {
      const nextAnswers = [...answers, correct];
      setAnswers(nextAnswers);
      setSelected(null);
      setTimeLeft(15);

      if (questionIndex === activeQuestions.length - 1) {
        trackEvent("quiz_completed", { country: nation.name, score: nextAnswers.filter(Boolean).length });
        setScreen("result");
      }
      else setQuestionIndex(questionIndex + 1);
    }, 800);
  };

  const answer = (index) => handleAnswer(index);

  

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const customerId = params.get("customer_id");
    const orderId = params.get("order_id");

    if (!customerId || !orderId) {
      return;
    }

    const participationKey = `wc2026_${customerId}_${orderId}`;
    const alreadyParticipated = localStorage.getItem(participationKey);

    setCampaignAccess({
      valid: true,
      customerId,
      orderId,
      duplicate: Boolean(alreadyParticipated),
    });
  }, []);

  const completeEntry = () => {
    if (!email.includes("@") || !termsAccepted) return;

    

    if (campaignAccess.customerId !== "demo_customer") {
      localStorage.setItem(
        `wc2026_${campaignAccess.customerId}_${campaignAccess.orderId}`,
        "completed"
      );
    }

    trackEvent("world_cup_campaign_completed", {
      country: nation.name,
      countryId: nation.id,
      score,
      newsletterOptIn,
    });

    setScreen("success");
  };

  const restart = () => {
    setQuestionIndex(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(15);
    setEmail("");
    setNewsletterOptIn(true);
    setTermsAccepted(false);
    setScreen("home");
  };

  useEffect(() => {
    const applyDetectedNation = (id) => {
      const detected = nations.find((n) => n.id === id);
      if (!detected) {
        setLocationStatus("unsupported");
        return;
      }

      setDetectedNationId(detected.id);
      setNation(detected);
      setOpenRegion(detected.region);
      setLocationStatus("detected");
    };

    const fallbackId = detectNationFromLocale();

    if (!navigator.geolocation) {
      if (fallbackId) applyDetectedNation(fallbackId);
      else setLocationStatus("unavailable");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const detectedId = countryIdFromCoordinates(position.coords.latitude, position.coords.longitude) || fallbackId;
        if (detectedId) applyDetectedNation(detectedId);
        else setLocationStatus("unsupported");
      },
      () => {
        if (fallbackId) applyDetectedNation(fallbackId);
        else setLocationStatus("permission-denied");
      },
      { timeout: 3500, maximumAge: 1000 * 60 * 60 * 24 }
    );
  }, []);

  

  

  if (!campaignAccess.valid) {
    return (
      <Shell>
        <div className="flex min-h-screen items-center justify-center">
          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[.04] p-8 text-center backdrop-blur">
            <Lock className="mx-auto h-14 w-14 text-red-400" />
            <h1 className="mt-6 text-3xl font-black uppercase italic sm:text-5xl">
              Access required
            </h1>
            <p className="mx-auto mt-5 max-w-md text-white/70">
              To participate in this campaign, please use the link provided in your email.
            </p>
          </div>
        </div>
      </Shell>
    );
  }

  if (campaignAccess.duplicate) {
    return (
      <Shell>
        <div className="flex min-h-screen items-center justify-center">
          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[.04] p-8 text-center backdrop-blur">
            <Check className="mx-auto h-14 w-14 text-lime-400" />
            <h1 className="mt-6 text-3xl font-black uppercase italic sm:text-5xl">
              Entry already used
            </h1>
            <p className="mx-auto mt-5 max-w-md text-white/70">
              This campaign entry has already been completed for this order.
            </p>
          </div>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
        {screen === "home" && (
          <div className="flex min-h-[calc(100vh-40px)] flex-col lg:min-h-screen">
            <Header />

            <div className="grid flex-1 items-start gap-5 py-4 lg:grid-cols-[minmax(380px,.72fr)_minmax(760px,1.28fr)] lg:items-center lg:gap-14 lg:py-8 xl:grid-cols-[minmax(420px,.7fr)_minmax(860px,1.3fr)] xl:gap-20">
              <section className="text-center lg:text-left lg:max-w-[480px]">
                <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-xs font-black uppercase text-lime-300">
                  <Timer className="h-3.5 w-3.5" /> 15 sec challenge
                </div>

                <h1 className="mt-5 text-3xl font-black uppercase italic leading-[.9] tracking-tight sm:text-5xl lg:text-[4.8rem] xl:text-[5.4rem]">
                  Win your national team kit
                </h1>

                <p className="mx-auto mt-5 max-w-sm text-sm text-white/75 sm:text-base lg:mx-0 lg:max-w-md lg:text-lg">
                  Pick your country, answer 3 quick football questions and unlock your chance to enter the draw.
                </p>

                <div className="mt-7 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/[.04] p-2 text-center text-[10px] text-white/70 sm:p-3 sm:text-sm lg:max-w-md">
                  <div>
                    <div className="text-lg font-black text-lime-400">1</div>
                    Choose country
                  </div>
                  <div>
                    <div className="text-lg font-black text-lime-400">2</div>
                    Play quiz
                  </div>
                  <div>
                    <div className="text-lg font-black text-lime-400">3</div>
                    Enter draw
                  </div>
                </div>

                <Button onClick={start} className="mt-7 h-12 w-full text-sm font-black uppercase sm:h-14 sm:text-base lg:w-auto lg:px-10">
                  Start with {nation.name} {nation.flag} <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </section>

              <section className="rounded-3xl border border-white/10 bg-white/[.04] p-4 shadow-2xl backdrop-blur sm:p-5 lg:p-7 xl:p-8 lg:max-h-[80vh] lg:overflow-hidden">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-lime-400">Select your team</p>
                    <p className="mt-1 text-sm text-white/60">
                      {locationStatus === "detected" && detectedNationId
                        ? `${nations.find((n) => n.id === detectedNationId)?.name} was detected near you.`
                        : "Choose your nation and test your football knowledge."}
                    </p>
                  </div>

                  <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-white/70">
                    {nations.length} countries
                  </div>
                </div>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search country..."
                  className="mt-5 h-12 w-full rounded-xl border border-white/10 bg-black/30 px-4 text-sm outline-none transition focus:border-lime-400"
                />

                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-wider text-orange-400">Featured nations</p>
                    <p className="text-xs text-white/40">Popular picks</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {dynamicFeaturedNations.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => setNation(n)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          nation.id === n.id
                            ? "border-lime-400 bg-lime-400 text-black"
                            : "border-white/10 bg-white/[.04] hover:bg-white/[.08]"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="text-2xl sm:text-3xl">{n.flag}</div>
                          {detectedNationId === n.id && (
                            <div className={`rounded-full p-1 ${nation.id === n.id ? "bg-black/10" : "bg-lime-400/10"}`}>
                              <MapPin className={`h-3.5 w-3.5 ${nation.id === n.id ? "text-black/70" : "text-lime-300"}`} />
                            </div>
                          )}
                        </div>
                        <p className="mt-2 truncate text-xs font-black uppercase sm:text-sm">{n.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 space-y-3 lg:max-h-[42vh] lg:overflow-y-auto lg:pr-2">
                  {Object.entries(filteredGroupedNations).map(([region, filtered]) => {
                    return (
                      <div key={region} className="rounded-2xl border border-white/10 bg-white/[.03]">
                        <button
                          onClick={() => setOpenRegion(openRegion === region ? "" : region)}
                          className="flex w-full items-center justify-between px-4 py-3 text-left"
                        >
                          <div>
                            <p className="text-sm font-black uppercase">{region}</p>
                            <p className="text-xs text-white/40">{filtered.length} {filtered.length === 1 ? "country" : "countries"}</p>
                          </div>

                          <ChevronRight
                            className={`h-5 w-5 transition ${openRegion === region || normalizedSearch.length > 0 ? "rotate-90" : ""}`}
                          />
                        </button>

                        {(openRegion === region || normalizedSearch.length > 0) && (
                          <div className="grid grid-cols-2 gap-2 px-3 pb-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {filtered.map((n) => (
                              <button
                                key={n.id}
                                onClick={() => setNation(n)}
                                className={`rounded-xl border p-2 text-left transition ${
                                  nation.id === n.id
                                    ? "border-lime-400 bg-lime-400 text-black"
                                    : "border-white/10 bg-black/20 hover:bg-white/10"
                                }`}
                              >
                                <div className="text-lg">{n.flag}</div>
                                <div className="mt-1 truncate text-[11px] font-black uppercase">
                                  {n.shortName || n.name}
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}

        {screen === "quiz" && (
          <div className="flex min-h-[calc(100vh-40px)] flex-col lg:min-h-screen lg:justify-center">
            <div className="flex items-center justify-between lg:hidden">
              <div>
                <p className="text-sm font-black uppercase text-lime-400">Question {questionIndex + 1} of {activeQuestions.length}</p>
                <div className="mt-3">
                  <Hearts score={score} />
                </div>
              </div>
              <div className="grid h-14 w-14 place-items-center rounded-full border-4 border-lime-400 text-center font-black sm:h-16 sm:w-16">
                <span>
                  {timeLeft}<br />
                  <small className="text-[9px]">SEC</small>
                </span>
              </div>
            </div>

            <div className="grid flex-1 items-center gap-5 py-5 lg:grid-cols-[.9fr_1.1fr] lg:gap-12 lg:py-8">
              <section className="rounded-3xl border border-white/10 bg-white/[.04] p-6 text-center backdrop-blur">
                <div className="hidden items-center justify-between lg:flex">
                  <div className="text-left">
                    <p className="text-sm font-black uppercase text-lime-400">Question {questionIndex + 1} of {activeQuestions.length}</p>
                    <div className="mt-3">
                      <Hearts score={score} />
                    </div>
                  </div>
                  <div className="grid h-16 w-16 place-items-center rounded-full border-4 border-lime-400 text-center font-black">
                    <span>
                      {timeLeft}<br />
                      <small className="text-[9px]">SEC</small>
                    </span>
                  </div>
                </div>

                <div className="mt-2 text-6xl drop-shadow-[0_0_30px_rgba(180,255,0,.35)] sm:text-7xl lg:mt-12 lg:text-9xl">
                  {currentQuestion.image}
                </div>
                <p className="mt-5 text-xs uppercase tracking-[.25em] text-white/40">{nation.name} challenge</p>
              </section>

              <section>
                <h2 className="text-xl font-black leading-tight sm:text-3xl lg:text-5xl">{currentQuestion.prompt}</h2>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10 sm:mt-5">
                  <div
                    className="h-full rounded-full bg-lime-400 transition-all"
                    style={{ width: `${((questionIndex + 1) / activeQuestions.length) * 100}%` }}
                  />
                </div>

                {selected !== null && (
                  <div className={`mt-4 rounded-xl border p-3 text-sm font-bold ${selected === "timeout" ? "border-red-500/40 bg-red-500/10 text-red-200" : selected === currentQuestion.answer ? "border-lime-400/40 bg-lime-400/10 text-lime-200" : "border-red-500/40 bg-red-500/10 text-red-200"}`}>
                    {selected === "timeout"
                      ? "Time's up — this one counts as incorrect."
                      : selected === currentQuestion.answer
                      ? "Correct — nice football knowledge."
                      : "Incorrect — better luck on the next one."}
                  </div>
                )}

                <div className="mt-5 grid gap-3 sm:mt-8 lg:gap-4">
                  {currentQuestion.options.map((option, i) => {
                    const isCorrect = i === currentQuestion.answer;
                    const isSelected = selected === i;
                    const isTimeout = selected === "timeout";
                    return (
                      <button
                        key={option}
                        onClick={() => answer(i)}
                        disabled={selected !== null}
                        className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition disabled:cursor-not-allowed sm:p-5 ${
                          isSelected && isCorrect
                            ? "border-lime-400 bg-lime-400 text-black"
                            : isSelected || (isTimeout && isCorrect)
                            ? isTimeout && isCorrect
                              ? "border-lime-400/60 bg-lime-400/10"
                              : "border-red-500 bg-red-500/20"
                            : "border-white/15 bg-white/5 hover:bg-white/10"
                        }`}
                      >
                        <span className="pr-3 text-sm leading-snug sm:text-base">
                          <b className={`mr-4 ${isSelected && isCorrect ? "text-black" : "text-lime-300"}`}>{String.fromCharCode(65 + i)}</b>
                          {option}
                        </span>
                        {isSelected && isCorrect && <Check className="h-5 w-5" />}
                        {isTimeout && isCorrect && <span className="text-xs font-black uppercase text-lime-300">Correct</span>}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        )}

        {screen === "result" && (
          <div className="grid min-h-[calc(100vh-40px)] items-center gap-6 py-6 text-center lg:min-h-screen lg:grid-cols-[1fr_.8fr] lg:text-left">
            <section>
              <p className="font-black uppercase italic text-white/80">{score >= 2 ? "Your football heart" : "Better luck next time"}</p>
              <div className="mt-6 flex justify-center lg:justify-start">
                <Hearts score={score} glow large />
              </div>
              <h2 className="mt-6 text-4xl font-black uppercase italic leading-none sm:text-7xl lg:text-8xl">
                <span className={score >= 2 ? "text-lime-400" : "text-red-400"}>{score === 3 ? "Ultimate" : score === 2 ? "True" : "Better Luck"}</span>
                <br />{score >= 2 ? "Fan!" : "Next Time"}
              </h2>
              <p className={`mt-5 font-bold ${score >= 2 ? "text-lime-300" : "text-red-300"}`}>You scored {score} out of 3!</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-white/70 lg:mx-0">
                {score >= 2
                  ? `You unlocked a chance to win the official ${nation.name} kit.`
                  : `You did not unlock the giveaway entry. You need at least 2 correct answers to enter the draw.`}
              </p>
            </section>

            <section>
              <Card className={`text-white ${score >= 2 ? 'border-orange-400/60 bg-white/5' : 'border-red-500/40 bg-red-500/10'}`}>
                <div className="flex items-center gap-4 p-4 text-left sm:p-5">
                  {score >= 2 ? (
                    <Gift className="h-10 w-10 shrink-0 text-lime-400" />
                  ) : (
                    <Lock className="h-10 w-10 shrink-0 text-red-400" />
                  )}

                  <p>
                    {score >= 2 ? (
                      <>
                        You unlocked a chance to win the official <b className="text-orange-400">{nation.name}</b> kit.
                      </>
                    ) : (
                      <>
                        You did not unlock the giveaway entry. You need at least <b className="text-red-300">2 correct answers</b> to enter the draw.
                      </>
                    )}
                  </p>
                </div>
              </Card>
              {score >= 2 ? (
                <Button onClick={() => setScreen("draw")} className="mt-5 h-12 w-full text-sm font-black uppercase sm:h-14 sm:text-base">
                  Enter the draw <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              ) : (
                <Button onClick={restart} variant="outline" className="mt-5 h-12 w-full text-sm font-black uppercase sm:h-14 sm:text-base">
                  <RotateCcw className="mr-2 h-5 w-5" /> Try again
                </Button>
              )}

              {score < 2 && (
                <p className="mt-3 text-center text-xs text-white/45">
                  Restart the prototype to test another flow.
                </p>
              )}
            </section>
          </div>
        )}

        {screen === "draw" && (
          <div className="grid min-h-[calc(100vh-40px)] items-center gap-6 py-6 lg:min-h-screen lg:grid-cols-[.85fr_1.15fr]">
            <section className="text-center lg:text-left">
              <h2 className="text-3xl font-black uppercase sm:text-5xl lg:text-6xl">Enter the draw</h2>
              <p className="mx-auto mt-4 max-w-sm text-white/80 lg:mx-0">Fill in your email address to confirm your entry. Your qualifying purchase has already been completed.</p>
              <div className="mx-auto mt-7 grid h-40 w-40 place-items-center rounded-3xl bg-gradient-to-br from-orange-500 to-orange-700 text-7xl shadow-[0_0_50px_rgba(255,100,0,.25)] sm:h-48 sm:w-48 sm:text-8xl lg:mx-0">
                👕
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/[.04] p-4 backdrop-blur sm:p-6">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="h-12 w-full rounded-xl border border-white/10 bg-white/5 px-4 outline-none focus:border-lime-400"
              />
              <label className="mt-4 flex gap-3 text-sm text-white/80">
                <input type="checkbox" checked={newsletterOptIn} onChange={(e) => setNewsletterOptIn(e.target.checked)} /> Yes, I want exclusive offers and football updates from Dundle.
              </label>
              <label className="mt-3 flex gap-3 text-sm text-white/80">
                <input type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} /> I agree to the giveaway terms and confirm I am eligible to participate.
              </label>
              <div className="mt-7 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs font-black uppercase text-lime-400">Your entry status:</p>
                <p className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-lime-400" /> Quiz completed
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-lime-400" /> Qualifying purchase confirmed
                </p>
                <p className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-lime-400" /> {newsletterOptIn ? "Newsletter opt-in selected" : "Newsletter opt-in skipped"}
                </p>
                <p className={`flex items-center gap-2 ${termsAccepted ? "text-white" : "text-white/45"}`}>
                  {termsAccepted ? <Check className="h-5 w-5 text-lime-400" /> : <Lock className="h-5 w-5" />} Terms accepted
                </p>
              </div>
              <Button disabled={!email.includes("@") || !termsAccepted} onClick={completeEntry} className="mt-5 h-12 w-full font-black uppercase sm:h-14">
                Complete entry
              </Button>
              <p className="mt-3 text-center text-xs text-white/45">
                Prototype note: this logs the entry event locally and shows a confirmation screen.
              </p>
            </section>
          </div>
        )}

        {screen === "success" && (
          <div className="grid min-h-[calc(100vh-40px)] items-center gap-6 py-6 text-center lg:min-h-screen lg:grid-cols-[1fr_.9fr] lg:text-left">
            <section>
              <p className="font-black uppercase italic text-lime-300">Entry confirmed</p>
              <h2 className="mt-5 text-4xl font-black uppercase italic leading-none sm:text-7xl lg:text-8xl">
                You're in<br /><span className="text-lime-400">the draw</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-white/75 lg:mx-0">
                Your entry for the official {nation.name} kit giveaway has been confirmed. Keep an eye on your inbox for campaign updates.
              </p>
              <Button onClick={restart} variant="outline" className="mt-7 h-12 w-full font-black uppercase sm:h-14 lg:w-auto lg:px-8">
                <RotateCcw className="mr-2 h-4 w-4" /> Restart prototype
              </Button>
            </section>

            <Card className="border-lime-400/50 bg-lime-400/10 text-white">
              <div className="p-6 text-left sm:p-8">
                <MailCheck className="h-12 w-12 text-lime-400" />
                <h3 className="mt-5 text-2xl font-black uppercase">Confirmed details</h3>
                <div className="mt-5 space-y-3 text-sm text-white/80">
                  <p className="flex items-center gap-2"><Check className="h-5 w-5 text-lime-400" /> Country: {nation.flag} {nation.name}</p>
                  <p className="flex items-center gap-2"><Check className="h-5 w-5 text-lime-400" /> Score: {score}/3</p>
                  <p className="flex items-center gap-2"><Check className="h-5 w-5 text-lime-400" /> Email: {email}</p>
                  <p className="flex items-center gap-2"><Check className="h-5 w-5 text-lime-400" /> Purchase confirmed</p>
                </div>
              </div>
            </Card>
          </div>
        )}
    </Shell>
  );
}
