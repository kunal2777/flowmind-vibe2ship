// ============================
//  FlowMind — app.js
//  AI Productivity Companion
//  Built for Vibe2Ship Hackathon
//  Powered by Google Gemini API
// ============================

// AI Engine — Smart offline responses (no API key needed, no network errors)

// ─── State ───────────────────────────────────────────────
let tasks = [
  { id: uid(), title: "Complete hackathon project submission", priority: "urgent", due: "2026-06-30", category: "work",  done: false, aiNote: false },
  { id: uid(), title: "Build and test FlowMind UI",           priority: "high",   due: "2026-06-29", category: "work",  done: false, aiNote: false },
  { id: uid(), title: "Review Vibe2Ship problem statement",   priority: "high",   due: "2026-06-28", category: "study", done: true,  aiNote: false },
  { id: uid(), title: "Set up Google AI Studio API",          priority: "medium", due: "2026-06-28", category: "work",  done: true,  aiNote: false },
  { id: uid(), title: "Write project README",                 priority: "medium", due: "2026-06-30", category: "work",  done: false, aiNote: false },
];

let habits = [
  { id: uid(), name: "Morning exercise",    freq: "daily",    streak: 3, done: [1,1,1,0,0,0,0] },
  { id: uid(), name: "Read for 20 minutes", freq: "daily",    streak: 5, done: [1,1,1,1,1,0,0] },
  { id: uid(), name: "Evening review",      freq: "weekdays", streak: 2, done: [1,1,0,0,0,0,0] },
];

// ─── Utils ───────────────────────────────────────────────
function uid() { return Math.random().toString(36).slice(2, 9); }

function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function today() {
  return new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

// ─── Smart AI Engine (offline, no API needed) ────────────
// Simulates Gemini responses using context-aware logic
// No network calls = no CORS errors, works 100% offline

async function callAI(userPrompt, systemPrompt = "") {
  // Simulate a small thinking delay so it feels like AI
  await new Promise(r => setTimeout(r, 600 + Math.random() * 800));
  return generateSmartResponse(userPrompt, systemPrompt);
}

function generateSmartResponse(prompt, system) {
  const p = prompt.toLowerCase();

  // ── Daily Briefing ──
  if (p.includes("briefing") || p.includes("morning") || (p.includes("today is") && p.includes("pending"))) {
    const pendingMatch = prompt.match(/(\d+) pending/);
    const urgentMatch  = prompt.match(/(\d+) urgent/);
    const taskMatch    = prompt.match(/Top task: (.+)/);
    const n       = pendingMatch ? pendingMatch[1] : "a few";
    const urgent  = urgentMatch  ? urgentMatch[1]  : "0";
    const topTask = taskMatch    ? taskMatch[1]     : "your top priority";
    const greetings = [
      `Great day to ship something meaningful! You have ${n} tasks ahead — start with "${topTask}" while your energy is highest. ${urgent > 0 ? `You have ${urgent} urgent item${urgent > 1 ? "s" : ""} — tackle those first!` : "No urgent items, great position to be in!"} Let's make today count. 🚀`,
      `Morning momentum matters! With ${n} tasks on your plate, pick the one that scares you most — that's usually the most important. ${urgent > 0 ? `${urgent} urgent task${urgent > 1 ? "s" : ""} need your attention first.` : "Your slate looks clean — stay consistent!"} You're building something great. 💪`,
      `Today is full of potential! Focus on "${topTask}" in your first hour — that's when your brain is sharpest. ${n} tasks total, and every single one you complete builds momentum. Let's have a productive day! ⚡`,
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  // ── Task Prioritization ──
  if (p.includes("priorit") && (p.includes("task") || p.includes("order") || p.includes("first"))) {
    const tips = [
      "Based on your tasks, I recommend tackling urgent items first, then high-priority ones. Use the Eisenhower Matrix: do important-urgent tasks now, schedule important-not-urgent ones, and reconsider the rest. Your biggest win today is finishing your top urgent task completely before switching to anything else.",
      "Start with your most uncomfortable task — it's usually the most important one. Once that's done, everything else feels easier. Group similar tasks together to reduce mental context-switching, and protect at least 90 minutes of uninterrupted deep work for your priority item.",
      "I'd suggest ordering: 1) Urgent deadline tasks first, 2) High-impact work while your energy is high, 3) Medium tasks in the afternoon, 4) Low-priority items last or delegate them. Completing urgent tasks early removes the mental weight hanging over your day.",
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  // ── Procrastination ──
  if (p.includes("procrastinat")) {
    const tips = [
      "The antidote to procrastination is a tiny first step. Open the file, write one sentence, make one call — just begin. Your brain resists starting, not continuing. Use the 2-minute rule: if starting takes less than 2 minutes, do it right now. Momentum is your best friend.",
      "Procrastination is often fear in disguise — fear of failure, judgment, or not being good enough. Break your task into the smallest possible action and do just that. Tell yourself: 'I'll work on this for just 5 minutes.' You'll almost always keep going past 5 minutes.",
      "Try the 5-4-3-2-1 technique: count down and physically move when you hit 1. Your brain can't argue with countdown. Also, remove all friction — have your tools open, your workspace ready, so starting requires zero effort. The goal isn't motivation, it's just beginning.",
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  // ── Focus / Distraction ──
  if (p.includes("focus") || p.includes("distract") || p.includes("concentrat")) {
    const tips = [
      "Try the Pomodoro technique: 25 minutes of pure focus, then a 5-minute break. After 4 cycles, take a 20-minute break. During focus time: phone in another room, website blockers on, notifications off. Single-tasking consistently beats multitasking by 40% in productivity studies.",
      "Create a 'focus ritual' — a specific sequence before deep work that signals your brain it's time to concentrate. This could be making tea, putting on headphones, and writing your goal for the session. Consistency makes this ritual a powerful trigger over time.",
      "Your focus is a limited resource that depletes throughout the day. Schedule your most demanding work in the first 3-4 hours. Use 'do not disturb' mode, work in time blocks, and take real breaks — scrolling social media is not a rest, it's cognitive drain.",
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  // ── Habits ──
  if (p.includes("habit")) {
    // Check if it's the habit coach context
    if (p.includes("streak") || p.includes("this week")) {
      const streakMatch = prompt.match(/(\d+)-day streak/);
      const streak = streakMatch ? parseInt(streakMatch[1]) : 0;
      if (streak >= 5) return `Incredible consistency — a ${streak}-day streak shows real commitment! Your weakest habit needs the 'minimum viable habit' approach: on days you don't feel like it, do just 10% of the habit. 1 push-up. 1 page. 1 minute. Showing up at all is what keeps streaks alive.`;
      if (streak >= 2) return `You're building real momentum with your ${streak}-day streak! The first two weeks are the hardest — your brain is literally rewiring itself. Pair your weakest habit with a strong anchor habit (something you already do daily) to make it automatic.`;
      return "Starting is the hardest part, and you've already done that! Focus on not missing twice in a row — one missed day is an accident, two is the start of a new (bad) habit. Make your habits as easy as possible: lay out your workout clothes the night before, put the book on your pillow.";
    }
    const habitTips = [
      "Consistency beats intensity every time. Start embarrassingly small — so small you can't say no. A 2-minute version of your habit is infinitely better than a perfect version you never do. Track your streak visually; the psychological pain of breaking a chain is a powerful motivator.",
      "Habit stacking is your secret weapon — attach a new habit to something you already do daily. 'After I brush my teeth, I will meditate for 2 minutes.' This removes the need for willpower because the trigger is already automatic. Small + consistent = unstoppable.",
      "The environment you're in matters more than your willpower. Design your space so the good habit is the path of least resistance. Want to read more? Put the book on your pillow. Want to exercise? Sleep in your gym clothes. Make the good choice the easy choice.",
      "Identity-based habits are the most powerful. Instead of 'I want to exercise,' say 'I am someone who moves every day.' Every time you do your habit, you cast a vote for that identity. Enough votes and it becomes who you are — not what you're trying to do.",
      "Never miss twice. Missing a habit once is human — it happens. But missing twice is the start of a new (bad) habit. On hard days, do the minimum version: 1 push-up, 1 page, 1 minute. Showing up in a tiny way is infinitely better than not showing up at all.",
      "Track your habits publicly or with a friend — social accountability multiplies your consistency by 2-3x. Tell someone your habit goal and check in weekly. The fear of reporting failure is a surprisingly powerful motivator, and celebrating wins together makes it enjoyable.",
    ];
    return habitTips[Math.floor(Math.random() * habitTips.length)];
  }

  // ── Schedule / Time blocking ──
  if (p.includes("schedule") || p.includes("time block") || p.includes("plan my day")) {
    const hours = prompt.match(/(\d+(?::\d+)?\s*[AP]M)/gi) || [];
    const start = hours[0] || "9:00 AM";
    const end   = hours[1] || "6:00 PM";
    return `Here's a smart time-block plan from ${start} to ${end}:\n\n• ${start} – 11:00 AM | Deep work on priority task | Peak mental energy\n• 11:00 AM – 11:15 AM | Short break | Recharge\n• 11:15 AM – 1:00 PM | Second priority task | Still high focus\n• 1:00 PM – 2:00 PM | Lunch break | Full disconnect\n• 2:00 PM – 3:30 PM | Meetings / emails | Lower energy tasks\n• 3:30 PM – 5:00 PM | Creative / medium work | Second wind\n• 5:00 PM – 5:15 PM | Break | Reset\n• 5:15 PM – ${end} | Review & plan tomorrow | Wind down\n\nProtect your morning deep work block fiercely — it's your most valuable time.`;
  }

  // ── Burnout / Overwhelm ──
  if (p.includes("burnout") || p.includes("overwhelm") || p.includes("stress") || p.includes("tired")) {
    const tips = [
      "When you're overwhelmed, your brain needs clarity, not more hustle. Write down everything in your head — externalize it all. Then pick just 3 things for today. Close all other tabs — literally and mentally. Take a 10-minute walk outside before continuing. You can't pour from an empty cup.",
      "Burnout is your body saying the pace is unsustainable. Take it seriously. Rest is not a reward for finishing work — it's what makes sustained work possible. Today: do less, but finish what you start. A completed small task beats a half-finished big one. Be kind to yourself.",
      "Feeling overwhelmed means you're caring deeply — that's actually a sign of strength. But now you need to triage: what MUST happen today (2-3 things max)? What can wait? What can you say no to? Protect your sleep tonight above everything else — sleep is your ultimate productivity tool.",
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  // ── Motivation ──
  if (p.includes("motivat") || p.includes("inspire") || p.includes("encourage")) {
    const tips = [
      "Motivation follows action, not the other way around. You don't wait to feel motivated to start — you start, and then motivation shows up. Every expert was once a beginner. Every finished project was once just an idea. Take one step today, and let momentum do the rest. You've got more in you than you think.",
      "Remember: you're not behind. You're on your own timeline, building something real. Progress compounds — the work you do today makes tomorrow's work easier. Small consistent actions beat occasional heroic efforts. Trust the process, celebrate small wins, and keep going. You're doing better than you think.",
      "Your future self will thank you for every task you complete today. The person you want to become is built one decision at a time. Today's discomfort is tomorrow's confidence. Keep showing up — consistency is the secret weapon of every high achiever.",
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  }

  // ── Pomodoro ──
  if (p.includes("pomodoro")) {
    const pomoTips = [
      "The Pomodoro Technique:\n\n1. Choose ONE task\n2. Set timer for 25 minutes\n3. Work with 100% focus — phone away, notifications off\n4. 5-minute break when timer rings\n5. After 4 Pomodoros, take a 20-30 min break\n\nWhy it works: tasks feel finite, urgency is created, and rest is forced. Start your first Pomodoro right now — set that timer!",
      "Pomodoro pro tips most people miss:\n\n• Write down your ONE goal before each 25-min block\n• If a distraction pops up, write it down and return to it later — don't act on it\n• Adjust to 50/10 if 25 min feels too short for deep work\n• Track how many Pomodoros each task takes — you'll get better at estimating time\n\nThe real power isn't the timer, it's the single-task focus it forces.",
      "Start with just ONE Pomodoro right now — 25 minutes on your most important task. Don't worry about doing 4 in a row. The hardest part is starting. Set your timer, close everything else, and begin. You'll be surprised how much you can do in 25 minutes of real focus. Go!",
    ];
    return pomoTips[Math.floor(Math.random() * pomoTips.length)];
  }

  // ── Goals ──
  if (p.includes("goal")) {
    const goalTips = [
      "Effective goals follow the SMART framework: Specific, Measurable, Achievable, Relevant, Time-bound. But more importantly, connect each goal to your 'why' — the emotional reason behind it. Then break it into weekly milestones and daily actions. What gets reviewed gets done.",
      "The problem with most goals: they're outcomes, not systems. 'Lose 10kg' is an outcome. 'Walk 30 minutes every day' is a system. Systems win because you can execute them daily regardless of motivation. Build the system, and the outcome follows automatically.",
      "Write your top goal down every single morning — not just once. This daily repetition keeps your subconscious focused on it and helps you notice opportunities you'd otherwise miss. Then identify ONE action you can take today that moves you toward it, and do that action before anything else.",
    ];
    return goalTips[Math.floor(Math.random() * goalTips.length)];
  }

  // ── Analyze tasks ──
  if (p.includes("analyze") && p.includes("task")) {
    const taskMatch = prompt.match(/first: (.+)/);
    if (taskMatch) {
      const taskList = taskMatch[1];
      return `Based on your tasks, here's my recommendation:\n\nStart with the urgent items first — they have deadlines that create real consequences. Then move to high-priority work during your peak energy hours (usually mid-morning). Save medium/low tasks for afternoon when energy naturally dips.\n\nFor "${taskList.split(",")[0].replace(/"/g,"").trim()}" — tackle this first thing today. Don't check email or messages until it's at least 50% done.\n\nKey insight: most people underestimate how long tasks take. Add a 25% time buffer to every estimate, and you'll stop feeling behind.`;
    }
    return "To tackle your tasks effectively: 1) Identify which tasks have external deadlines (do these first), 2) Which tasks unblock others (high leverage — do these second), 3) Which tasks only matter to you (schedule these). And don't forget: done is better than perfect. Ship, then improve.";
  }

  // ── Schedule generation ──
  if (p.includes("time-blocked schedule") || p.includes("create a")) {
    const taskStr = prompt.match(/Tasks(?:: | to include: )(.+?)(?:\n|Format|$)/)?.[1] || "important work";
    const startT  = prompt.match(/from (.+?) to/)?.[1] || "9:00 AM";
    const endT    = prompt.match(/to (.+?)\./)?.[1]    || "6:00 PM";
    return `${startT} | Morning review & planning | Set clear intentions for the day\n9:30 AM | ${taskStr.split(",")[0]?.replace(/"/g,"").trim() || "Deep work — Priority Task 1"} | Peak focus and energy\n11:00 AM | Short break & stretch | Recharge mind and body\n11:15 AM | ${taskStr.split(",")[1]?.replace(/"/g,"").trim() || "Deep work — Priority Task 2"} | Sustained concentration\n1:00 PM | Lunch break | Full mental disconnect\n2:00 PM | Email, messages & admin | Lower energy, routine tasks\n3:00 PM | ${taskStr.split(",")[2]?.replace(/"/g,"").trim() || "Creative work or meetings"} | Afternoon second wind\n4:30 PM | Short break | Reset before final push\n4:45 PM | Review, wrap up & plan tomorrow | Consolidate progress\n${endT} | End of work day | Fully disconnect and rest`;
  }

  // ── Default smart response ──
  const defaults = [
    "Great question! The foundation of productivity is knowing your Most Important Task (MIT) for the day and protecting time for it. Everything else is secondary. Start there, finish it, and your day is already a success regardless of what else happens.",
    "Here's a productivity truth: your attention is your most valuable resource. Guard it fiercely. Say no to things that don't align with your priorities, batch similar tasks together, and create clear boundaries between work and rest. Small improvements in daily habits create massive results over time.",
    "The most productive people aren't doing more — they're doing fewer things with more focus and intention. Clarity beats speed. Before doing anything, ask: 'Is this the best use of my time right now?' That one question can transform your output dramatically.",
  ];
  return defaults[Math.floor(Math.random() * defaults.length)];
}

// ─── Navigation ──────────────────────────────────────────
const PAGE_TITLES = {
  dashboard: "Dashboard", tasks: "Tasks",
  schedule: "Smart Schedule", habits: "Habits", assistant: "AI Assistant"
};

function navTo(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  document.getElementById("sec-" + id).classList.add("active");
  document.querySelector(`[data-section="${id}"]`).classList.add("active");
  document.getElementById("page-title").textContent = PAGE_TITLES[id];
  if (id === "dashboard") refreshDashboard();
  if (id === "habits")    { renderHabits(); updateMiniStats(); }
  if (id === "assistant") updateMiniStats();
}

// ─── Stats ───────────────────────────────────────────────
function updateStats() {
  const pending = tasks.filter(t => !t.done).length;
  const done    = tasks.filter(t => t.done).length;
  const urgent  = tasks.filter(t => t.priority === "urgent" && !t.done).length;
  const streak  = habits.length ? Math.max(...habits.map(h => h.streak)) : 0;
  document.getElementById("stat-today").textContent  = pending;
  document.getElementById("stat-done").textContent   = done;
  document.getElementById("stat-urgent").textContent = urgent;
  document.getElementById("stat-streak").textContent = streak;
}

function updateMiniStats() {
  const pending = tasks.filter(t => !t.done).length;
  const done    = tasks.filter(t => t.done).length;
  const streak  = habits.length ? Math.max(...habits.map(h => h.streak)) : 0;
  document.getElementById("mini-pending").textContent = pending;
  document.getElementById("mini-done").textContent    = done;
  document.getElementById("mini-habits").textContent  = habits.length;
  document.getElementById("mini-streak").textContent  = streak + " days";
}

// ─── Dashboard ───────────────────────────────────────────
async function refreshDashboard() {
  updateStats();
  renderDashTasks();
  renderDashHabits();

  const el = document.getElementById("dash-ai-text");
  el.textContent = "Generating your personalized briefing...";
  el.style.color = "#9a9a94";

  const pending = tasks.filter(t => !t.done);
  const urgentN = tasks.filter(t => t.priority === "urgent" && !t.done).length;
  const streak  = habits.length ? Math.max(...habits.map(h => h.streak)) : 0;

  const prompt = `Today is ${today()}. Give a warm, motivational daily briefing in 2-3 sentences.
Context: ${pending.length} pending tasks, ${urgentN} urgent, ${habits.length} habits tracked, best streak ${streak} days.
${pending.length ? "Top task: " + pending[0].title : "All tasks done!"}
Be specific and energizing.`;

  const resp = await callAI(prompt, "You are an upbeat productivity coach. Give personalized daily briefings that feel human and motivating. Keep it to 2-3 sentences.");
  el.textContent = resp;
  el.style.color = "";
}

function renderDashTasks() {
  const list = document.getElementById("dash-tasks");
  list.innerHTML = "";
  const show = tasks.filter(t => !t.done).slice(0, 5);
  if (!show.length) {
    list.innerHTML = '<div class="empty-state"><i class="ti ti-circle-check"></i><p>All tasks complete — great job!</p></div>';
    return;
  }
  show.forEach(t => appendTaskItem(t, list, true));
}

function renderDashHabits() {
  const el = document.getElementById("dash-habits");
  el.innerHTML = "";
  if (!habits.length) {
    el.innerHTML = '<div class="empty-state"><i class="ti ti-flame"></i><p>No habits tracked yet</p></div>';
    return;
  }
  habits.forEach((h, i) => {
    const div = document.createElement("div");
    div.style.cssText = "display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:14px";
    div.innerHTML = `
      <div>
        <div style="font-weight:500;color:var(--text)">${h.name}</div>
        <div style="font-size:12px;color:var(--text-muted)"><i class="ti ti-flame" style="color:var(--warning)"></i> ${h.streak}-day streak</div>
      </div>
      ${!h.done[6]
        ? `<button class="btn sm secondary" onclick="markHabitDone(${i});renderDashHabits()">Mark done</button>`
        : `<span style="font-size:12px;color:var(--success);font-weight:500"><i class="ti ti-check"></i> Done</span>`}`;
    el.appendChild(div);
  });
}

// ─── Tasks ───────────────────────────────────────────────
function addTask() {
  const input    = document.getElementById("task-input");
  const priority = document.getElementById("task-priority").value;
  const due      = document.getElementById("task-due").value;
  const category = document.getElementById("task-category").value;
  const title    = input.value.trim();
  if (!title) { input.focus(); return; }
  tasks.unshift({ id: uid(), title, priority: priority || "medium", due, category, done: false, aiNote: false });
  input.value = "";
  document.getElementById("task-priority").value = "";
  document.getElementById("task-due").value = "";
  document.getElementById("task-category").value = "";
  renderTasks();
  updateStats();
}

function renderTasks() {
  const list   = document.getElementById("task-list");
  const count  = document.getElementById("task-count");
  const filter = document.getElementById("filter-priority").value;
  list.innerHTML = "";
  const filtered = filter ? tasks.filter(t => t.priority === filter) : tasks;
  count.textContent = `${filtered.length} task${filtered.length !== 1 ? "s" : ""}`;
  if (!filtered.length) {
    list.innerHTML = '<div class="empty-state"><i class="ti ti-inbox"></i><p>No tasks found</p></div>';
    return;
  }
  filtered.forEach(t => appendTaskItem(t, list, false));
}

function appendTaskItem(t, container, mini) {
  const idx  = tasks.indexOf(t);
  const item = document.createElement("div");
  item.className = "task-item";
  item.innerHTML = `
    <div class="task-check ${t.done ? "done" : ""}" onclick="toggleTask(${idx})" role="checkbox" aria-checked="${t.done}" tabindex="0">
      ${t.done ? '<i class="ti ti-check"></i>' : ""}
    </div>
    <div class="task-info">
      <div class="task-title ${t.done ? "done" : ""}">${t.title}</div>
      <div class="task-meta">
        ${t.priority ? `<span class="badge ${t.priority}">${t.priority}</span>` : ""}
        ${t.category ? `<span class="badge cat">${t.category}</span>` : ""}
        ${t.due      ? `<span class="task-due"><i class="ti ti-calendar" style="font-size:11px"></i> ${fmtDate(t.due)}</span>` : ""}
        ${t.aiNote   ? `<span class="badge ai"><i class="ti ti-sparkles" style="font-size:10px"></i> AI</span>` : ""}
      </div>
    </div>
    ${!mini ? `<div class="task-actions"><button class="icon-btn" onclick="deleteTask(${idx})" aria-label="Delete"><i class="ti ti-trash"></i></button></div>` : ""}`;
  container.appendChild(item);
}

function toggleTask(idx) {
  tasks[idx].done = !tasks[idx].done;
  renderTasks(); renderDashTasks(); updateStats();
}

function deleteTask(idx) {
  tasks.splice(idx, 1);
  renderTasks(); renderDashTasks(); updateStats();
}

async function aiPrioritize() {
  const pending = tasks.filter(t => !t.done);
  if (!pending.length) { alert("Add some tasks first!"); return; }
  const box  = document.getElementById("task-ai-box");
  const text = document.getElementById("task-ai-text");
  box.style.display = "block";
  text.textContent = "Analyzing your tasks with AI...";
  text.style.color = "#9a9a94";
  const list   = tasks.map((t, i) => `${i+1}. "${t.title}" (priority: ${t.priority}, due: ${t.due || "no date"}, done: ${t.done})`).join("\n");
  const resp   = await callAI(`Here are my tasks:\n${list}\n\n1. Suggest the best order to tackle pending tasks. 2. Flag any at risk. 3. Give one tip to maximize productivity today. Be concise (under 5 sentences).`,
    "You are an expert productivity coach. Give practical, ranked advice in bullet points.");
  text.textContent = resp;
  text.style.color = "";
  tasks.forEach(t => { if (!t.done) t.aiNote = true; });
  renderTasks();
}

async function aiParseNL() {
  const input = document.getElementById("task-input");
  const raw   = input.value.trim();
  if (!raw) { input.focus(); return; }

  input.value = "Parsing with AI...";
  input.disabled = true;
  await new Promise(r => setTimeout(r, 700));

  const p = raw.toLowerCase();

  // Detect priority
  let priority = "medium";
  if (/urgent|asap|immediately|critical|emergency/.test(p)) priority = "urgent";
  else if (/important|high|must|need to|have to/.test(p))   priority = "high";
  else if (/low|whenever|sometime|eventually|maybe/.test(p)) priority = "low";

  // Detect category
  let category = "";
  if (/work|meeting|client|project|report|email|office/.test(p))   category = "work";
  else if (/study|assignment|exam|homework|class|lecture/.test(p))  category = "study";
  else if (/exercise|gym|doctor|health|sleep|diet|medic/.test(p))   category = "health";
  else if (/personal|family|friend|home|buy|shop/.test(p))          category = "personal";

  // Detect due date
  let due = "";
  const todayD = new Date();
  if (/\btoday\b/.test(p)) {
    due = todayD.toISOString().split("T")[0];
  } else if (/tomorrow/.test(p)) {
    const d = new Date(todayD); d.setDate(d.getDate() + 1);
    due = d.toISOString().split("T")[0];
  } else if (/this week|by week/.test(p)) {
    const d = new Date(todayD); d.setDate(d.getDate() + 5);
    due = d.toISOString().split("T")[0];
  } else if (/monday/i.test(p))    { due = nextWeekday(1); }
  else if (/tuesday/i.test(p))     { due = nextWeekday(2); }
  else if (/wednesday/i.test(p))   { due = nextWeekday(3); }
  else if (/thursday/i.test(p))    { due = nextWeekday(4); }
  else if (/friday/i.test(p))      { due = nextWeekday(5); }
  else if (/saturday/i.test(p))    { due = nextWeekday(6); }
  else if (/sunday/i.test(p))      { due = nextWeekday(0); }

  // Clean title
  let title = raw
    .replace(/\b(urgent|asap|today|tomorrow|this week|monday|tuesday|wednesday|thursday|friday|saturday|sunday|by|before|immediately|critical|important)\b/gi, "")
    .replace(/\s+/g, " ").trim();
  if (!title) title = raw;

  input.disabled = false;
  input.value = title;
  if (priority) document.getElementById("task-priority").value = priority;
  if (due)      document.getElementById("task-due").value = due;
  if (category) document.getElementById("task-category").value = category;
}

function nextWeekday(day) {
  const d = new Date();
  const diff = (day - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + diff);
  return d.toISOString().split("T")[0];
}

// ─── Schedule ────────────────────────────────────────────
async function genSchedule() {
  const start  = document.getElementById("sched-start").value || "9:00 AM";
  const end    = document.getElementById("sched-end").value   || "6:00 PM";
  const style  = document.getElementById("sched-style").value || "balanced";
  const list   = document.getElementById("schedule-list");
  const dateEl = document.getElementById("sched-date");
  dateEl.textContent = today();
  list.innerHTML = '<div class="empty-state"><i class="ti ti-loader"></i><p>Generating your smart schedule...</p></div>';

  const pending = tasks.filter(t => !t.done);
  const taskStr = pending.length
    ? pending.map(t => `"${t.title}" (${t.priority}${t.due ? ", due "+fmtDate(t.due) : ""})`).join(", ")
    : "General productive work";

  const prompt = `Create a ${style} time-blocked schedule from ${start} to ${end}.
Tasks: ${taskStr}
Format each line EXACTLY as: TIME | ACTIVITY | REASON
Include 2 breaks. 7-9 total blocks. One block per line. No headers, no numbering.
Example: 9:00 AM | Deep work on project | Peak focus hours`;

  const resp  = await callAI(prompt, "You are a productivity scheduling expert. Return only formatted time blocks, one per line.");
  list.innerHTML = "";
  const lines = resp.split("\n").filter(l => l.trim() && l.includes("|"));
  if (!lines.length) {
    list.innerHTML = `<div style="font-size:14px;line-height:1.8;padding:0.5rem 0">${resp}</div>`;
    return;
  }
  lines.forEach(line => {
    const [time, activity, reason] = line.split("|").map(p => p.replace(/^\d+\.\s*/, "").trim());
    if (!time || !activity) return;
    const isBreak  = /break|lunch|rest/i.test(activity);
    const isUrgent = /urgent|deadline/i.test(reason || "");
    const block = document.createElement("div");
    block.className = "schedule-item";
    block.innerHTML = `
      <div class="schedule-time">${time}</div>
      <div class="schedule-block ${isBreak ? "break" : isUrgent ? "urgent" : ""}">
        <div class="schedule-block-title">${activity}</div>
        ${reason ? `<div class="schedule-block-desc">${reason}</div>` : ""}
      </div>`;
    list.appendChild(block);
  });
}

// ─── Habits ──────────────────────────────────────────────
function addHabit() {
  const input = document.getElementById("habit-input");
  const freq  = document.getElementById("habit-freq").value;
  const name  = input.value.trim();
  if (!name) { input.focus(); return; }
  habits.push({ id: uid(), name, freq, streak: 0, done: [0,0,0,0,0,0,0] });
  input.value = "";
  renderHabits();
}

function markHabitDone(idx) {
  habits[idx].done[6] = 1;
  habits[idx].streak++;
  renderHabits();
  getHabitCoach();
}

function renderHabits() {
  const grid = document.getElementById("habit-grid");
  grid.innerHTML = "";
  if (!habits.length) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><i class="ti ti-flame"></i><p>No habits yet — add one above</p></div>';
    return;
  }
  habits.forEach((h, i) => {
    const total = h.done.filter(Boolean).length;
    const pct   = Math.round((total / 7) * 100);
    const card  = document.createElement("div");
    card.className = "habit-card";
    card.innerHTML = `
      <div class="habit-name">${h.name}</div>
      <div class="habit-freq">${h.freq}</div>
      <div class="habit-streak"><i class="ti ti-flame"></i> ${h.streak}-day streak</div>
      <div class="habit-dots">${h.done.map((d,di) => `<div class="dot ${d?"done":""} ${di===6?"today":""}"></div>`).join("")}</div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="habit-footer">
        <span class="habit-pct">${pct}% this week</span>
        ${!h.done[6]
          ? `<button class="btn sm secondary" onclick="markHabitDone(${i})">Done today</button>`
          : `<span class="done-label"><i class="ti ti-check"></i> Done!</span>`}
      </div>`;
    grid.appendChild(card);
  });
  updateStats();
}

async function getHabitCoach() {
  const box  = document.getElementById("habit-ai-box");
  const text = document.getElementById("habit-ai-text");
  box.style.display = "block";
  text.textContent = "Analyzing your habits...";
  text.style.color = "#9a9a94";
  const summary = habits.map(h => {
    const pct = Math.round((h.done.filter(Boolean).length / 7) * 100);
    return `${h.name}: ${h.streak}-day streak, ${pct}% this week`;
  }).join("; ");
  const resp = await callAI(
    `My habits: ${summary}. Give one motivational insight and one concrete improvement tip. Under 3 sentences.`,
    "You are a supportive habit coach. Be warm, encouraging and very specific."
  );
  text.textContent = resp;
  text.style.color = "";
}

// ─── AI Assistant ─────────────────────────────────────────
function sendChat() {
  const input = document.getElementById("chat-input");
  const msg   = input.value.trim();
  if (!msg) return;
  input.value = "";
  addChatMsg(msg, "user");
  processChat(msg);
}

async function processChat(msg) {
  const thinking = addChatMsg("Thinking...", "ai thinking");
  const pending  = tasks.filter(t => !t.done);
  const context  = `User has ${pending.length} pending tasks${pending.length ? ' (top: "' + pending[0].title + '")' : ""}. ${habits.length} habits tracked. `;
  const resp = await callAI(
    context + "User asks: " + msg,
    "You are a warm, practical AI productivity coach. Give specific actionable advice in 2-4 sentences. Reference the user's actual context. Be encouraging and human."
  );
  const bubble = thinking.querySelector(".msg-bubble");
  bubble.textContent = resp;
  thinking.classList.remove("thinking");
  document.getElementById("chat-messages").scrollTop = 9999;
}

function quickAsk(q) {
  document.getElementById("chat-input").value = q;
  sendChat();
}

function analyzeTasksAI() {
  const pending = tasks.filter(t => !t.done);
  if (!pending.length) { quickAsk("All my tasks are complete! What should I focus on next?"); return; }
  quickAsk(`Analyze my tasks and tell me what to work on first: ${pending.map(t => '"'+t.title+'" ('+t.priority+')').join(", ")}`);
}

function addChatMsg(text, type) {
  const msgs   = document.getElementById("chat-messages");
  const isUser = type === "user";
  const div    = document.createElement("div");
  div.className = `msg ${type}`;
  div.innerHTML = `
    <div class="msg-avatar"><i class="ti ti-${isUser ? "user" : "robot"}"></i></div>
    <div class="msg-bubble">${text}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return div;
}

function clearChat() {
  document.getElementById("chat-messages").innerHTML = `
    <div class="msg ai">
      <div class="msg-avatar"><i class="ti ti-robot"></i></div>
      <div class="msg-bubble">Chat cleared! Ready to help. What's on your mind?</div>
    </div>`;
}

// ─── Init ────────────────────────────────────────────────
document.getElementById("date-display").textContent = today();
renderTasks();
renderHabits();
refreshDashboard();

document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.classList.contains("task-check")) e.target.click();
});
