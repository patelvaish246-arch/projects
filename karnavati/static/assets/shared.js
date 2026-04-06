/* ===== SHARED EVENT DATA ===== */
const events = [
  /* TECH */
  {id:1,  title:"HackFest 2025",          cat:"tech",     emoji:"💻", bg:"linear-gradient(135deg,#1a1a2e,#0f3460)", desc:"24-hour hackathon. Build, break & innovate. Solo or team of up to 4.", date:"Dec 14–15", venue:"Block A, Lab 3",     prize:50000, fee:299, slots:200},
  {id:2,  title:"AI & ML Summit",          cat:"tech",     emoji:"🤖", bg:"linear-gradient(135deg,#0d1f3c,#1565c0)", desc:"Workshops, talks & project showcases on AI, ML and Data Science.",   date:"Dec 20",    venue:"Auditorium",        prize:30000, fee:199, slots:150},
  {id:3,  title:"Code Sprint",             cat:"tech",     emoji:"⚡", bg:"linear-gradient(135deg,#003300,#006600)", desc:"Competitive programming contest. 3 hours, 5 problems, unlimited glory.", date:"Jan 5",  venue:"CS Lab",            prize:15000, fee:99,  slots:100},
  {id:4,  title:"Robotics Wars",           cat:"tech",     emoji:"🦾", bg:"linear-gradient(135deg,#1a0a00,#8b4513)", desc:"Build a robot and battle it out in the arena. Teams of 3.",           date:"Jan 12",   venue:"Innovation Lab",    prize:40000, fee:499, slots:60},
  {id:5,  title:"Cybersecurity CTF",       cat:"tech",     emoji:"🔐", bg:"linear-gradient(135deg,#0a0a0a,#1b5e20)", desc:"Capture The Flag challenge — hacking puzzles, encryption & networks.", date:"Jan 19",  venue:"Server Room",       prize:20000, fee:149, slots:80},
  /* CULTURE */
  {id:6,  title:"Culturama 2025",          cat:"culture",  emoji:"🎭", bg:"linear-gradient(135deg,#4a0080,#c2185b)", desc:"Annual extravaganza — dance, drama, music & fashion show.",          date:"Dec 22",   venue:"Open Air Theatre",  prize:25000, fee:149, slots:300},
  {id:7,  title:"Battle of Bands",         cat:"culture",  emoji:"🎸", bg:"linear-gradient(135deg,#5d4037,#ff6f00)", desc:"Showcase your band. Rock, Jazz, Pop — all genres welcome!",          date:"Jan 8",    venue:"Amphitheatre",      prize:20000, fee:199, slots:80},
  {id:8,  title:"Street Dance Comp",       cat:"culture",  emoji:"💃", bg:"linear-gradient(135deg,#880e4f,#ad1457)", desc:"Solo and group street dance. Hip-hop, waacking, locking.",           date:"Jan 10",   venue:"Sports Hall",       prize:15000, fee:99,  slots:100},
  {id:9,  title:"Film & Photography",      cat:"culture",  emoji:"📸", bg:"linear-gradient(135deg,#1a237e,#283593)", desc:"Short film screening + photography exhibition. Submit & compete!",   date:"Jan 18",   venue:"Media Lab",         prize:10000, fee:149, slots:120},
  {id:10, title:"Stand-Up Comedy Night",   cat:"culture",  emoji:"🎤", bg:"linear-gradient(135deg,#311b92,#512da8)", desc:"Open-mic comedy. 5-minute set. Audience votes for the winner!",      date:"Jan 22",   venue:"Seminar Hall B",    prize:8000,  fee:79,  slots:60},
  /* GAMING */
  {id:11, title:"PUBG Mobile Tourney",     cat:"game",     emoji:"🎮", bg:"linear-gradient(135deg,#1a1a1a,#b71c1c)", desc:"Squad-based PUBG tournament. Squad of 4 — dominate the arena.",     date:"Dec 28",   venue:"Gaming Arena",      prize:35000, fee:399, slots:64},
  {id:12, title:"Chess Championship",      cat:"game",     emoji:"♟",  bg:"linear-gradient(135deg,#212121,#424242)", desc:"Swiss league format chess tournament. All skill levels welcome.",     date:"Jan 6",    venue:"Room 201",          prize:8000,  fee:49,  slots:64},
  {id:13, title:"FIFA Cup",                cat:"game",     emoji:"⚽", bg:"linear-gradient(135deg,#004d00,#1b5e20)", desc:"FIFA on PS5. 1v1 knockout bracket. Best player wins the trophy!",    date:"Jan 9",    venue:"Gaming Zone",       prize:12000, fee:149, slots:32},
  {id:14, title:"Carrom & Foosball",       cat:"game",     emoji:"🏓", bg:"linear-gradient(135deg,#4e342e,#6d4c41)", desc:"Traditional games meet modern fun. Register for carrom or foosball.", date:"Jan 11",  venue:"Recreation Centre", prize:5000,  fee:49,  slots:80},
  {id:15, title:"Valorant Squad War",      cat:"game",     emoji:"🔫", bg:"linear-gradient(135deg,#1a0a0a,#7f0000)", desc:"5v5 Valorant. Double elimination bracket. Best team takes it all.",  date:"Jan 25",   venue:"E-Sports Lab",      prize:30000, fee:349, slots:40},
  /* STALLS */
  {id:16, title:"Food Stall — Byte Bites", cat:"stall",    emoji:"🍕", bg:"linear-gradient(135deg,#e65100,#ff8f00)", desc:"Reserve a food stall. Serve snacks, meals or beverages at TechFest.", date:"Dec 14–22",venue:"Campus Lawn",       prize:0,     fee:999, slots:20},
  {id:17, title:"Art & Craft Stall",       cat:"stall",    emoji:"🎨", bg:"linear-gradient(135deg,#880e4f,#f48fb1)", desc:"Display and sell handmade art, crafts, jewellery & accessories.",    date:"Dec 22",   venue:"Gallery Walk",      prize:0,     fee:699, slots:30},
  {id:18, title:"Merch & Startup Stall",   cat:"stall",    emoji:"🛍️", bg:"linear-gradient(135deg,#1a237e,#3949ab)", desc:"Pitch your startup or showcase your brand's merchandise.",           date:"Dec 14–22",venue:"Main Corridor",     prize:0,     fee:1499,slots:15},
  {id:19, title:"Book & Zine Stall",       cat:"stall",    emoji:"📚", bg:"linear-gradient(135deg,#33691e,#558b2f)", desc:"Sell or swap books, zines, magazines and academic material.",        date:"Dec 22",   venue:"Library Foyer",     prize:0,     fee:499, slots:20},
  /* WORKSHOPS */
  {id:20, title:"UI/UX Design Workshop",   cat:"workshop", emoji:"🖌️", bg:"linear-gradient(135deg,#4a148c,#7b1fa2)", desc:"2-day hands-on Figma, user research & prototyping workshop.",        date:"Jan 14–15",venue:"Design Studio",     prize:0,     fee:349, slots:40},
  {id:21, title:"Cloud & DevOps Bootcamp", cat:"workshop", emoji:"☁️", bg:"linear-gradient(135deg,#0277bd,#01579b)", desc:"GCP, Docker & CI/CD with industry mentors. Certificate provided.",   date:"Jan 16–17",venue:"Server Room",       prize:0,     fee:499, slots:30},
  {id:22, title:"Public Speaking Seminar", cat:"workshop", emoji:"🗣️", bg:"linear-gradient(135deg,#33691e,#558b2f)", desc:"Overcome stage fright. Learn debate, presentation & leadership.",    date:"Jan 20",   venue:"Seminar Hall",      prize:0,     fee:149, slots:60},
  {id:23, title:"Stock Market Workshop",   cat:"workshop", emoji:"📈", bg:"linear-gradient(135deg,#0d47a1,#1565c0)", desc:"Basics of trading, fundamental & technical analysis with live demos.", date:"Jan 23",  venue:"Commerce Block",    prize:0,     fee:249, slots:80},
];

const API_BASE = 'http://127.0.0.1:8080';

/* ===== THEME ===== */
function setTheme(t, btn) {
  document.body.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  document.querySelectorAll('.tbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
function loadTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.body.setAttribute('data-theme', saved);
  const btn = document.querySelector(`.tbtn[data-theme-val="${saved}"]`);
  if (btn) btn.classList.add('active');
}

/* ===== TOAST ===== */
function showToast(msg, type = 'success') {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3000);
}
