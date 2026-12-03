(function () {
  "use strict";

  // Fill these in from Supabase Settings -> API. The anon key is safe to
  // ship client-side; access is governed by the RLS policies in the
  // project's SQL, not by keeping this secret.
  var SUPABASE_URL = "https://reoakjuipgdlggxtjtqg.supabase.co";
  var SUPABASE_ANON_KEY = "sb_publishable_rmQtGBLHZq3TGm_wGDxGlg_fwrLjV08";

  var sb = null;
  var configOk = SUPABASE_URL.indexOf("REPLACE_WITH") !== 0 && SUPABASE_ANON_KEY.indexOf("REPLACE_WITH") !== 0;
  if (configOk && window.supabase) {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }

  var TRACKS = ["Ops", "SOPS", "Both"];
  var STAGES = ["Identify", "Investigate", "Integrate", "Install", "Invest"];
  var CATEGORIES = ["Active", "Explore", "Dropped"];
  var CATEGORY_COLOR = { Active: "var(--accent)", Explore: "var(--warn)", Dropped: "var(--off)" };
  var DROPPED_LABEL = "Dropped / Paused";
  var STAGE_COLOR = {
    Identify: "var(--stage-identify)", Investigate: "var(--stage-investigate)",
    Integrate: "var(--stage-integrate)", Install: "var(--stage-install)", Invest: "var(--stage-invest)"
  };
  var EDU_FIELDS = [["sl1", "SL1.0"], ["freedom", "Freedom"], ["theology", "Theology"], ["htgg", "How to teach Gospel"]];

  var FIVE_CS_DESC = "The five requirements for serving on an Embark team, and how you are evaluated once you are on it: Character, Commitment, Competence, Chemistry, and Call.";
  var LEVELS_DESC = "A way to describe where a person is spiritually, from Level 1 (Not Interested) to Level 5 (Disciple-Maker). It helps us meet people where they are and help them take the next step.";
  var FIVE_IS_DESC = "Embark’s five-phase process for finding, training, and keeping leaders: Identify, Investigate, Integrate, Install, and Invest.";
  var FIVE_CS = [
    { key: "c1", num: "1", name: "Character", body:
      "<p><b>Character is who you are as a person.</b> What we expect:</p>" +
      "<ul><li><b>Be teachable.</b> Welcome constructive criticism and use it to grow. Don’t get defensive or resist it.</li>" +
      "<li><b>Be transparent.</b> What you do when no one is looking is the same as what you do when people can see you.</li>" +
      "<li><b>Be honest.</b> Don’t lie or tell half-truths to protect yourself or to look smart and competent.</li>" +
      "<li><b>Be humble.</b> Serve without needing to be seen, give credit to others, and be willing to do the unglamorous work.</li>" +
      "<li><b>Grow spiritually.</b> Spend time growing in your relationship with God, on your own and with others.</li>" +
      "<li><b>Respect the team leader’s role.</b> The team leader is responsible for making the final calls.</li>" +
      "<li><b>Stay composed under pressure.</b> When something goes wrong, keep a level head and help fix it.</li>" +
      "<li><b>Be able to say no.</b> Communicate clearly what you can and can’t take on.</li></ul>" +
      "<p>Being unteachable and lying are the two character issues that lead to removal from the team.</p>" },
    { key: "c2", num: "2", name: "Commitment", body:
      "<p><b>A committed team member shows by their actions that they are committed to the team.</b> What we expect:</p>" +
      "<ul><li><b>Show up on time and prepared.</b> Consistent lateness is disrespectful to the team. It tells your teammates you don’t value their time.</li>" +
      "<li><b>Be dedicated.</b> When you are called on, get there and get to work. Within reason, give your time and energy to get the job done. That includes attending the trainings your team leader sets.</li>" +
      "<li><b>Be dependable.</b> Do what you commit to do, and follow through on what you say you will do. Your team leader and teammates should never have to wonder whether your part will get done.</li>" +
      "<li><b>Communicate.</b> Keep your teammates and team leader informed. If you will be late or can’t do something, tell them as soon as you know and give a real reason. Enter your blockout dates in Planning Center as far ahead as possible so your team leader can schedule the team.</li></ul>" },
    { key: "c3", num: "3", name: "Competence", body:
      "<p><b>A competent team member shows the skill the job requires.</b> Someone on the worship team needs the singing or playing ability to do the job well. A Kids teacher needs to be able to manage a classroom. An AVL operator needs to be able to run the board.</p>" +
      "<p>What we expect:</p>" +
      "<ul><li><b>Be proficient in your skill.</b></li>" +
      "<li><b>Show sapience.</b> Think a situation through, read the room correctly, and make the right call at the right time.</li></ul>" },
    { key: "c4", num: "4", name: "Chemistry", body:
      "<p><b>Chemistry is being able to work well with your team and teammates.</b> Most of us have been on a team with someone who was difficult to work with. That one person hurts team morale and keeps the team from working well. Conflict on a team is inevitable. How you handle it matters.</p>" +
      "<p>What we expect:</p>" +
      "<ul><li><b>Be a team player.</b> Your concern is the team’s success, not yourself. Leave your own agenda at the door.</li>" +
      "<li><b>Handle conflict directly.</b> When you have a conflict with someone, talk with that person directly, right away. Don’t talk to others about them, and don’t engage in dark conversations. If you don’t know what a dark conversation is, ask, and you will be taught. If talking directly doesn’t resolve it, bring in your team leader.</li>" +
      "<li><b>Be tactful and respectful</b> in how you deal with others.</li></ul>" },
    { key: "c5", num: "5", name: "Call", body:
      "<p><b>Call is a strong sense that God is placing you in this position.</b> If you are living out Character, Commitment, Competence, and Chemistry well, you are most likely called to the position.</p>" +
      "<p>A call is usually confirmed by three things:</p>" +
      "<ol><li>It feels right in you.</li><li>Others can confirm it.</li><li>Doors are supernaturally opened or closed.</li></ol>" }
  ];

  // Open positions shown on the Open positions screen.
  // Read from the positions table in the database, which Claude keeps matching the Leadership Pipeline Tracker.
  var POSITIONS = null;
  var POSITIONS_ERROR = "";
  var POSITION_SUMMARIES = {};
  // Positions kept out of the Open positions screen (they stay in the database).
  var HIDDEN_POSITIONS = ["MAD", "Admin", "Weekend Services Planning"];

  var SPIRITUAL_LEVELS = [
    { level: "L1", name: "Not Interested", body:
      "<p>The not interested person is someone who either has no real knowledge of and belief in Jesus or was once connected to church and, for whatever reason, has since walked away (de-churched). They are not currently seeking Jesus or looking to approach faith. This person is most likely to show up on Christmas or Easter, most often dragged by a family member. In short, they have no real spiritual interest.</p>" },
    { level: "L2", name: "Spiritually Curious / Seeking", body:
      "<p>The seeker is a person who senses that “something” is missing from their life and does not know what it is. Usually a felt need such as loneliness, anxiety, a broken relationship, marriage problems, or any number of other things is the cause of this “missing something” feeling. Although they may not yet be asking about God, they are open to Him, wondering if He might be the answer. Typically, these people are brought into the church by someone who knows them and has what they want. In short, we believe the Holy Spirit is stirring in their souls drawing them to Him.</p>" },
    { level: "L3", name: "Believer", body:
      "<p>A believer is someone who has responded to the movement of the Holy Spirit in their heart and has professed Jesus as Savior. If a level 2 “seeker” senses something is missing from their life and is wondering if it is God, the believer knows it is God and now professes Him to be true. This professed response is a line crossed and only happens from experiencing the Holy Spirit, not simply mentally assenting to it. In the immediate aftermath, new believers are excited, spiritually hungry, and wanting more of Jesus, His way and so much more. These folks now need the basics of faith to put words to what they are experiencing.</p><p>There is one warning for the believer however. If the believer is not fed with the basics of faith, they will quickly stall and fall away never experiencing real joy and life in Jesus.</p>" },
    { level: "L4", name: "Maturing", body:
      "<p>A maturing person is someone whose heart is oriented toward Jesus and is actively pursuing Him. They know the basics of faith, they are hungry for God’s ways, open to being challenged and allowing the Word to change their daily life. They are not just accumulating head knowledge — their thinking, acting and speaking are different and others can see it. They are in community with others, show evidence of a changed life and can mark spiritual growth from year to year. In short, they can be known in 7 ways:</p>" +
      "<ul><li>They initiate — they stop waiting to be fed and seek it on their own, fully engaging feeding themselves.</li>" +
      "<li>They get uncomfortable in the right ways — they experience conviction, have hard conversations, are willing to engage sin and experience struggle.</li>" +
      "<li>They make different decisions concerning money, relationships, and their time.</li>" +
      "<li>They can name what God is doing in them — when asked, they have a specific answer, not just “good” or “fine.”</li>" +
      "<li>They talk differently — God’s activity shows up in their everyday language.</li>" +
      "<li>They start thinking about others — their orientation begins to shift outward and they want others to experience what they experience.</li>" +
      "<li>They can mark spiritual growth and depth from year to year.</li></ul>" +
      "<p>People that are maturing are both group attendees and group leaders.</p>" },
    { level: "L5", name: "Disciple-Maker", body:
      "<p>A disciple-maker is someone who knows how to effectively feed themselves, has habitualized the spiritual disciplines, and is actively helping Level 2s, 3s, and 4s grow deeper. They cannot help but bring others along — for it is not an assignment, it is who they are. They are others-focused by default, feel a sense of responsibility for others’ spiritual growth, and are compelled to do something about it. They often meet with others regularly, either leading a group or doing 1-on-1 discipleship.</p>" }
  ];

  var QUAD_SPIRITUAL_LEVELS = [
    { level: "L2", name: "Seeking", body: "Senses something is missing. Open to God, not yet professing faith." },
    { level: "L3", name: "Believer", body: "Responded to Jesus. Excited and hungry. Needs basics of faith or stalls." },
    { level: "L4", name: "Maturing", body: "Self-feeding, visibly living out faith, initiates for more. Marks growth year over year." },
    { level: "L5", name: "Disciple-maker", body: "Actively grows L2-4s. Others-focused by default." }
  ];
  var QUAD_LEADERSHIP_LEVELS = [
    { level: "1", name: "Follows", body: "Does assigned work reliably. Needs some supervision." },
    { level: "2", name: "Owns a task", body: "On a team, performs their job or task without supervision." },
    { level: "3", name: "Leads a team", body: "Owns outcomes. Recruits for their team. Requires little supervision on running their team." },
    { level: "4", name: "Leads teams", body: "Invites others onto their team, trains and takes ownership of them." },
    { level: "5", name: "Leads leaders", body: "Identifies, develops and leads team leaders. They lead leaders." }
  ];

  var FIVE_IS_INFO = [
    { key: "identify", name: "1 · Identify", objective: "Spot potential leaders and match them to open positions.", body:
      "<p>Search two pools of candidates:</p>" +
      "<ul><li><b>Potential leaders</b> — people who show leadership potential but are still raw; you see more in them than they see in themselves.</li>" +
      "<li><b>Existing leaders</b> — people who arrive with a solid faith life and leadership skills already in place.</li></ul>" +
      "<p>An Embark leader is someone who:</p>" +
      "<ul><li>Has the desire and ability (or potential ability) to lead a ministry area or team</li>" +
      "<li>Will assume and can be trusted with responsibility for that area</li>" +
      "<li>Values both relationships and results</li>" +
      "<li>Is willing to be held accountable for results</li></ul>" +
      "<p>Key characteristics to look for:</p>" +
      "<ul><li><b>Initiative</b> — acts or takes charge before others do</li>" +
      "<li><b>Hungry</b> to grow spiritually and as a leader</li>" +
      "<li><b>Reliable and consistent</b> — demonstrates follow-through</li>" +
      "<li><b>Teachable</b> — receptive to coaching in discipleship, leadership, and ministry</li>" +
      "<li><b>Ownership</b> — has bought into Embark’s culture</li>" +
      "<li><b>Authentic</b> — open and honest about struggles</li>" +
      "<li><b>Relational</b> — friendly, inclusive, gets to know people</li>" +
      "<li><b>Positive attitude</b> — chooses joy</li>" +
      "<li><b>Presence</b> — self-led, secure, carries themselves with authority</li></ul>" },
    { key: "investigate", name: "2 · Investigate", objective: "Assess the candidate’s interest and determine whether to invite them into leadership.", body:
      "<p>Get to know the candidate through conversation and interviews. You are looking for:</p>" +
      "<ul><li>Red, yellow, and green flags regarding culture fit and personal agenda</li>" +
      "<li>Their passions and areas of interest</li>" +
      "<li>Whether they genuinely want to be in leadership</li>" +
      "<li>Relational connection and trust</li></ul>" +
      "<p>Interview questions move from general → narrowing → leadership-focused. If a candidate is interested and you believe they can do it, present open positions and explain the duties, expectations, and the full 5I process. If they are not a fit, point them clearly to their next step.</p>" },
    { key: "integrate", name: "3 · Integrate", objective: "Train the leader for the role.", body:
      "<p>Training is hands-on and structured, tailored to the level of leadership. The core training sequence is:</p>" +
      "<ol><li>I do, you watch</li><li>I do, you help</li><li>You do, I help</li><li>You do, I watch</li><li>You do with another</li></ol>" +
      "<p>Format varies by level: weekly meetings + AARs for Staff; simplified “I do / you do” for Ministry Area leaders; 1-hour meeting for Serve Team leaders; formal sessions with 1-on-1 follow-up for Group Leaders.</p>" },
    { key: "install", name: "4 · Install", objective: "Formally confer authority and full responsibility on the leader.", body:
      "<p>Installation happens publicly — in front of the team, congregation, or relevant group — so others recognize the leader’s authority. It takes place after the leader has already begun working in the role, confirming they can do the job.</p>" +
      "<p>Commissioning order:</p>" +
      "<ol><li>Gather the team, congregation, or relevant group</li>" +
      "<li>Explain what you are doing — you are installing this person as the leader</li>" +
      "<li>Choose and read a Scripture</li>" +
      "<li>Explain their job description and responsibilities to the group</li>" +
      "<li>Have the group lay hands on them</li>" +
      "<li>Pray a short commissioning prayer</li></ol>" },
    { key: "invest", name: "5 · Invest", objective: "Continuously grow, assess, and retain the leader.", body:
      "<p>Hold regular, scheduled check-ins to assess whether the leader remains Faithful, Available, and Teachable (FAT) and to guard against burnout. The leader should talk 70% of the time; you talk 30%. Ask open-ended questions and resist moving to problem-solving too quickly.</p>" +
      "<p>Meeting conversation areas:</p>" +
      "<ul><li><b>Spiritual development</b> — How connected do they feel to God? What is God teaching them? What are they reading?</li>" +
      "<li><b>Performance feedback</b> — What’s going well / not going well? What goals are they working toward? What resources do they need?</li>" +
      "<li><b>Personal check-in</b> — How is family, work outside the church, rest, and enjoyment of their role?</li></ul>" +
      "<p><b>Repeat</b> — once invested in, every leader is invited to do the same with someone else.</p>" }
  ];

  var state = {
    identity: null,
    authChecked: false,
    authMode: "landing",
    authName: "",
    authError: "",
    signingUp: false,
    dbUnavailable: !configOk,
    people: null,
    peopleChannel: null,
    developers: null,
    developersChannel: null,
    view: "auth",
    boardScope: "mine",
    boardFilterName: null,
    currentPersonId: null,
    currentNotes: null,
    notesChannel: null,
    noteComposerOpen: false,
    suppressDetailRerender: false,
    formError: "",
    peopleLoadTimedOut: false,
    deleteConfirmOpen: false,
    dropConfirmOpen: false,
    dropError: "",
    currentStageHistory: null,
    deleteError: "",
    deleteNoteConfirmId: null,
    newDeveloperError: "",
    lastNoted: {},
    statsChangedAt: null,
    quickNoteOpen: false,
    quickNoteError: "",
    allNotes: null,
    guideTab: "quad",
    guideOpen: {},
    dashDevExpand: false,
    dashDevError: "",
    dashNoteExpand: false,
    dashNoteError: "",
    justAddedDeveloperId: null,
    justAddedNoteId: null
  };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(d) {
    // Notes carry a plain calendar date (no time). Parse and format it in
    // UTC on both ends so it reads the same regardless of the viewer's
    // timezone, instead of shifting a day depending on local offset.
    try { return new Date(d + "T00:00:00Z").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }); }
    catch (e) { return d; }
  }
  function localDateStr(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function qid(id) { return JSON.stringify(id).replace(/"/g, "&quot;"); }

  // ---------------- row <-> app field mapping ----------------
  function rowToPerson(row) {
    return {
      id: row.id, name: row.name, developer: row.developer, track: row.track,
      stageOps: row.stage_ops, stageSops: row.stage_sops, education: row.education || {},
      category: row.category, developingToward: row.developing_toward || "",
      createdAt: row.created_at, createdBy: row.created_by
    };
  }
  function rowToNote(row) {
    return { id: row.id, author: row.author, date: row.note_date, text: row.body, createdAt: row.created_at };
  }

  // ---------------- identity (real Supabase Auth) ----------------
  function slugEmail(name) {
    var slug = (name || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return slug + "@embark-leaders.internal";
  }

  function handleAuthChange(session) {
    if (state.signingUp) return;
    if (!session) {
      state.identity = null;
      state.authChecked = true;
      state.view = "auth";
      render();
      return;
    }
    sb.from("developers").select("*").eq("user_id", session.user.id).maybeSingle().then(function (res) {
      if (state.signingUp) return;
      if (res.error || !res.data) {
        state.identity = null;
        state.authChecked = true;
        state.authMode = "landing";
        state.view = "auth";
        render();
        return;
      }
      state.identity = { name: res.data.name, isAdmin: res.data.is_admin, devId: res.data.id };
      state.authChecked = true;
      if (state.view === "auth") state.view = "dashboard";
      render();
      subscribePeople();
      subscribeDevelopers();
    });
  }

  window.selectAuthName = function (name) {
    name = (name || "").trim();
    if (!name) return;
    state.authError = "";
    var existing = (state.developers || []).find(function (d) { return d.name.trim().toLowerCase() === name.toLowerCase(); });
    if (existing) {
      state.authName = existing.name;
      state.authMode = existing.user_id ? "signin" : "signup";
    } else {
      state.authName = name;
      state.authMode = "signup";
    }
    render();
  };

  window.submitAuthOther = function () {
    var el = document.getElementById("auth-other-name");
    var name = el ? el.value.trim() : "";
    if (name) window.selectAuthName(name);
  };

  window.authBack = function () {
    state.authMode = "landing";
    state.authName = "";
    state.authError = "";
    render();
  };

  window.submitSignIn = function () {
    var el = document.getElementById("auth-pin");
    var pin = el ? el.value : "";
    if (!/^\d{6}$/.test(pin)) { state.authError = "Enter your 6-digit code."; render(); return; }
    if (!sb) return;
    state.authError = "";
    sb.auth.signInWithPassword({ email: slugEmail(state.authName), password: pin }).then(function (res) {
      if (res.error) {
        state.authError = "That code doesn’t look right. Try again, or ask Jud to reset it.";
        render();
      }
    });
  };

  window.submitSignUp = function () {
    var pinEl = document.getElementById("auth-pin-new");
    var confirmEl = document.getElementById("auth-pin-confirm");
    var pin = pinEl ? pinEl.value : "";
    var confirmPin = confirmEl ? confirmEl.value : "";
    if (!/^\d{6}$/.test(pin)) { state.authError = "Code must be exactly 6 digits."; render(); return; }
    if (pin !== confirmPin) { state.authError = "Codes don’t match."; render(); return; }
    if (!sb) return;
    state.authError = "";
    state.signingUp = true;
    var name = state.authName;
    sb.auth.signUp({ email: slugEmail(name), password: pin }).then(function (res) {
      if (res.error || !res.data || !res.data.user) {
        state.signingUp = false;
        state.authError = "Couldn’t create the account. Try again.";
        render();
        return;
      }
      var uid = res.data.user.id;
      var existing = (state.developers || []).find(function (d) {
        return d.name.trim().toLowerCase() === name.trim().toLowerCase() && !d.user_id;
      });
      var op = existing
        ? sb.from("developers").update({ user_id: uid }).eq("id", existing.id).select().single()
        : sb.from("developers").insert({ name: name, user_id: uid, is_admin: false }).select().single();
      op.then(function (res2) {
        state.signingUp = false;
        if (res2.error || !res2.data) {
          state.authError = "Account created, but couldn’t finish setup. Try signing in.";
          render();
          return;
        }
        state.developers = (state.developers || []).filter(function (d) { return d.id !== res2.data.id; }).concat([res2.data]);
        state.identity = { name: res2.data.name, isAdmin: res2.data.is_admin, devId: res2.data.id };
        state.view = "dashboard";
        render();
        subscribePeople();
        subscribeDevelopers();
      });
    });
  };

  window.signOut = function () {
    if (!sb) return;
    sb.auth.signOut().then(function () {
      state.view = "auth";
      state.authMode = "landing";
      state.authName = "";
      state.authError = "";
      render();
    });
  };

  // ---------------- data: people ----------------
  // Date the dashboard counts last changed (kept by the database in app_stats).
  function refetchStatsDate() {
    if (!sb) return;
    sb.from("app_stats").select("stats_changed_at").eq("id", 1).maybeSingle().then(function (res) {
      if (res.error || !res.data) return;
      state.statsChangedAt = res.data.stats_changed_at;
      if (state.view === "dashboard") render();
    });
  }

  function refetchPeople() {
    if (!sb) return;
    refetchStatsDate();
    sb.from("people").select("*").order("created_at", { ascending: true }).then(function (res) {
      if (res.error) { state.dbUnavailable = true; render(); return; }
      state.people = res.data.map(rowToPerson);
      state.peopleLoadTimedOut = false;
      if (!(state.suppressDetailRerender && state.view === "detail")) render();
    });
  }

  function subscribePeople() {
    if (!sb || state.peopleChannel) return;
    state.peopleLoadTimedOut = false;
    var timeoutId = setTimeout(function () {
      if (state.people === null) { state.peopleLoadTimedOut = true; render(); }
    }, 8000);
    refetchPeople();
    try {
      state.peopleChannel = sb.channel("people-changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "people" }, function () {
          clearTimeout(timeoutId);
          refetchPeople();
        })
        .subscribe();
    } catch (e) {}
    setTimeout(function () { clearTimeout(timeoutId); }, 8100);
  }

  // ---------------- data: developers ----------------
  function refetchDevelopers() {
    if (!sb) return;
    refetchStatsDate();
    sb.from("developers").select("*").order("created_at", { ascending: true }).then(function (res) {
      if (res.error) return;
      state.developers = res.data;
      render();
    });
  }

  function subscribeDevelopers() {
    if (!sb || state.developersChannel) return;
    refetchDevelopers();
    try {
      state.developersChannel = sb.channel("developers-changes")
        .on("postgres_changes", { event: "*", schema: "public", table: "developers" }, refetchDevelopers)
        .subscribe();
    } catch (e) {}
  }

  function ensureDeveloper(name) {
    if (!sb || !name) return;
    var exists = (state.developers || []).some(function (d) { return d.name.trim().toLowerCase() === name.trim().toLowerCase(); });
    if (exists) return;
    sb.from("developers").insert({ name: name.trim() }).then(function () {});
  }

  window.retryLoad = function () {
    state.people = null;
    state.peopleLoadTimedOut = false;
    state.dbUnavailable = !configOk;
    render();
    if (!state.peopleChannel) subscribePeople(); else refetchPeople();
    if (!state.developersChannel) subscribeDevelopers(); else refetchDevelopers();
  };

  // Stage history: when each person entered their current 5I stage.
  function refetchStageHistory(personId) {
    if (!sb) return;
    sb.from("stage_history").select("track, new_stage, changed_at, is_baseline").eq("person_id", personId)
      .order("changed_at", { ascending: false }).then(function (res) {
        if (res.error) return;
        if (state.currentPersonId !== personId) return;
        state.currentStageHistory = res.data || [];
        if (state.view === "detail" && !state.suppressDetailRerender && !state.noteComposerOpen && !state.dropConfirmOpen) render();
      });
  }

  function fmtShortDate(d) {
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function stageSinceLine(p, field) {
    var stage = p[field] || "Identify";
    var hist = state.currentStageHistory;
    if (!hist) return "";
    var track = field === "stageOps" ? "ops" : "sops";
    var row = null;
    for (var i = 0; i < hist.length; i++) {
      if (hist[i].track === track) { row = hist[i]; break; }
    }
    var start = null, atLeast = false;
    if (row && !row.is_baseline && row.new_stage === stage) {
      start = new Date(row.changed_at);
    } else if (stage === "Identify" && p.createdAt) {
      start = new Date(p.createdAt);
    } else if (row) {
      start = new Date(row.changed_at);
      atLeast = true;
    }
    if (!start) return "";
    var days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    return '<div class="stage-since">In ' + esc(stage) + " since " + (atLeast ? "at least " : "") + esc(fmtShortDate(start)) +
      " · " + days + (days === 1 ? " day" : " days") + "</div>";
  }

  // The column a person sits in: Dropped / Paused, or their further-along 5I stage.
  function boardColumn(p) {
    if (p.category === "Dropped") return DROPPED_LABEL;
    var ops = (p.track === "Ops" || p.track === "Both") ? STAGES.indexOf(p.stageOps || "Identify") : -1;
    var sops = (p.track === "SOPS" || p.track === "Both") ? STAGES.indexOf(p.stageSops || "Identify") : -1;
    var idx = Math.max(ops, sops, 0);
    return STAGES[idx];
  }

  function trackLabel(track) {
    if (track === "Both") return "OPS · SOPS";
    if (track === "SOPS") return "SOPS";
    return "OPS";
  }

  function subscribeNotes(personId) {
    if (state.notesChannel) { sb.removeChannel(state.notesChannel); state.notesChannel = null; }
    state.currentNotes = null;
    if (!sb) return;
    function refetchNotes() {
      sb.from("notes").select("*").eq("person_id", personId).order("created_at", { ascending: false }).then(function (res) {
        if (res.error) return;
        state.currentNotes = res.data.map(rowToNote);
        if (!state.noteComposerOpen && !state.suppressDetailRerender) render();
      });
    }
    refetchNotes();
    state.notesChannel = sb.channel("notes-changes-" + personId)
      .on("postgres_changes", { event: "*", schema: "public", table: "notes", filter: "person_id=eq." + personId }, refetchNotes)
      .subscribe();
  }

  function visiblePeople() {
    var list = state.people || [];
    if (state.boardFilterName) {
      var target = state.boardFilterName.trim().toLowerCase();
      return list.filter(function (p) { return (p.developer || "").trim().toLowerCase() === target; });
    }
    if (state.boardScope === "all") return list;
    if (!state.identity) return [];
    if (state.identity.isAdmin) return list;
    return list.filter(function (p) { return (p.developer || "").trim().toLowerCase() === state.identity.name.trim().toLowerCase(); });
  }

  function myPeopleForNotes() {
    var list = state.people || [];
    if (!state.identity) return [];
    if (state.identity.isAdmin) return list;
    var name = state.identity.name.trim().toLowerCase();
    return list.filter(function (p) { return (p.developer || "").trim().toLowerCase() === name; });
  }

  function findPerson(id) { return (state.people || []).find(function (p) { return p.id === id; }); }
  function patchLocalPerson(id, patch) {
    if (!state.people) return;
    var idx = state.people.findIndex(function (p) { return p.id === id; });
    if (idx > -1) state.people[idx] = Object.assign({}, state.people[idx], patch);
  }

  // ---------------- navigation ----------------
  window.goBoard = function () {
    state.view = "board";
    state.currentPersonId = null;
    state.noteComposerOpen = false;
    if (state.notesChannel) { sb.removeChannel(state.notesChannel); state.notesChannel = null; }
    render();
  };
  window.openBoard = function () {
    state.boardScope = "all";
    state.boardFilterName = null;
    window.goBoard();
  };
  window.viewDeveloperPeople = function (name) {
    state.boardFilterName = name;
    window.goBoard();
  };
  window.openPerson = function (id) {
    state.view = "detail";
    state.currentPersonId = id;
    state.noteComposerOpen = false;
    state.deleteConfirmOpen = false;
    state.deleteError = "";
    state.dropConfirmOpen = false;
    state.dropError = "";
    state.deleteNoteConfirmId = null;
    state.justAddedNoteId = null;
    render();
    subscribeNotes(id);
    refetchStageHistory(id);
  };
  window.openAddForm = function () {
    state.view = "add";
    state.formError = "";
    render();
  };
  window.openGuide = function () {
    state.view = "guide";
    render();
  };
  window.openPositions = function () {
    state.view = "positions";
    render();
    loadPositions();
  };

  function loadPositions() {
    if (!sb) return;
    sb.from("position_summaries").select("*").then(function (r) {
      if (r.error) return;
      POSITION_SUMMARIES = {};
      (r.data || []).forEach(function (s) { POSITION_SUMMARIES[s.position_id] = s; });
      if (state.view === "positions" || state.view === "positionDetail") render();
    });
    sb.from("positions").select("*").order("sort_order", { ascending: true }).then(function (res) {
      if (res.error) { POSITIONS_ERROR = res.error.message || "Could not load open positions."; }
      else { POSITIONS = res.data || []; POSITIONS_ERROR = ""; }
      if (state.view === "positions" || state.view === "positionDetail") render();
    });
  }

  function positionStem(name) {
    return String(name || "").toLowerCase().replace(/s$/, "");
  }

  function developingTowardNames(p) {
    if (!state.people) return [];
    var stem = positionStem(p.name).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var re = new RegExp("\\b" + stem + "s?\\b", "i");
    return state.people.filter(function (x) {
      return x.category !== "Dropped" && x.developingToward && re.test(x.developingToward);
    }).map(function (x) { return x.name; }).sort();
  }
  window.openGuide5I = function () {
    state.view = "guide";
    state.guideTab = "fivei";
    render();
  };
  window.openDevelopers = function () {
    state.view = "developers";
    state.newDeveloperError = "";
    state.justAddedDeveloperId = null;
    render();
    refetchLastNoted();
  };

  function refetchLastNoted() {
    if (!sb) return;
    sb.from("notes").select("author, note_date").then(function (res) {
      if (res.error) return;
      var map = {};
      (res.data || []).forEach(function (n) {
        var key = (n.author || "").trim().toLowerCase();
        // Notes Claude writes are authored "Claude for [developer]"; count them toward that developer.
        key = key.replace(/^claude for /, "");
        if (!key) return;
        if (!map[key] || n.note_date > map[key]) map[key] = n.note_date;
      });
      state.lastNoted = map;
      if (state.view === "developers") render();
    });
  }
  window.openDashboard = function () {
    state.view = "dashboard";
    state.dashDevExpand = false;
    state.dashDevError = "";
    state.dashNoteExpand = false;
    state.dashNoteError = "";
    render();
  };
  window.openNotesFeed = function () {
    state.view = "notesFeed";
    render();
    refetchAllNotes();
  };

  function refetchAllNotes() {
    if (!sb) return;
    sb.from("notes").select("*").order("created_at", { ascending: false }).then(function (res) {
      if (res.error) return;
      state.allNotes = res.data;
      if (state.view === "notesFeed") render();
    });
  }

  function notesFeedList() {
    var latestByPerson = {};
    (state.allNotes || []).forEach(function (n) {
      if (!latestByPerson[n.person_id]) latestByPerson[n.person_id] = n;
    });
    var basePeople = (state.identity && state.identity.isAdmin) ? (state.people || []) : myPeopleForNotes();
    var list = basePeople.map(function (p) {
      var n = latestByPerson[p.id];
      return {
        personId: p.id, personName: p.name,
        hasNote: !!n,
        date: n ? n.note_date : null,
        createdAt: n ? n.created_at : null,
        text: n ? n.body : null,
        author: n ? n.author : null
      };
    });
    list.sort(function (a, b) {
      if (a.hasNote && b.hasNote) {
        if (a.date !== b.date) return a.date < b.date ? 1 : -1;
        return a.createdAt < b.createdAt ? 1 : (a.createdAt > b.createdAt ? -1 : 0);
      }
      if (a.hasNote !== b.hasNote) return a.hasNote ? -1 : 1;
      return a.personName.localeCompare(b.personName);
    });
    return list;
  }

  window.setGuideTab = function (tab) {
    state.guideTab = tab;
    render();
  };
  window.toggleGuideItem = function (key) {
    state.guideOpen[key] = !state.guideOpen[key];
    render();
  };

  window.removeDeveloper = function (id) {
    if (!sb || !state.identity || !state.identity.isAdmin) return;
    var d = (state.developers || []).find(function (x) { return x.id === id; });
    if (!d || d.is_admin) return;
    sb.from("developers").delete().eq("id", id).then(function () {});
  };

  window.toggleDashDev = function (open) {
    state.dashDevExpand = open;
    state.dashDevError = "";
    render();
    if (open) {
      var el = document.getElementById("dash-dev-name");
      if (el) el.focus();
    }
  };

  window.submitDashDeveloper = function () {
    var el = document.getElementById("dash-dev-name");
    var name = el ? el.value.trim() : "";
    if (!name) { state.dashDevError = "Enter a name first."; render(); return; }
    if (!sb) return;
    state.dashDevError = "";
    sb.from("developers").insert({ name: name, user_id: null, is_admin: false }).select().single().then(function (res) {
      if (res.error || !res.data) {
        state.dashDevError = "Couldn’t add. Check the name isn’t already on the list.";
        render();
        return;
      }
      state.developers = (state.developers || []).concat([res.data]);
      state.dashDevExpand = false;
      window.openDevelopers();
      state.justAddedDeveloperId = res.data.id;
      render();
    });
  };

  window.toggleDashNote = function (open) {
    state.dashNoteExpand = open;
    state.dashNoteError = "";
    render();
  };

  function insertNote(personId, text, onError) {
    if (!sb) return;
    var person = findPerson(personId);
    var author = (person && person.developer) ? person.developer : (state.identity ? state.identity.name : "Unknown");
    var now = new Date();
    var noteRow = { person_id: personId, author: author, note_date: localDateStr(now), body: text };
    sb.from("notes").insert(noteRow).select().single().then(function (res) {
      if (res.error || !res.data) { onError(); return; }
      state.dashNoteExpand = false;
      state.quickNoteOpen = false;
      window.openPerson(personId);
      state.justAddedNoteId = res.data.id;
      render();
    });
  }

  window.submitDashNote = function () {
    var personSel = document.getElementById("dash-note-person");
    var textEl = document.getElementById("dash-note-text");
    var personId = personSel ? personSel.value : "";
    var text = textEl ? textEl.value.trim() : "";
    if (!personId) { state.dashNoteError = "Pick a developee first."; render(); return; }
    if (!text) { state.dashNoteError = "Write a note first."; render(); return; }
    insertNote(personId, text, function () {
      state.dashNoteError = "Couldn't save. Try again.";
      render();
    });
  };

  window.toggleQuickNote = function (open) {
    state.quickNoteOpen = open;
    state.quickNoteError = "";
    render();
  };

  window.submitQuickNote = function () {
    var personSel = document.getElementById("quick-note-person");
    var textEl = document.getElementById("quick-note-text");
    var personId = personSel ? personSel.value : "";
    var text = textEl ? textEl.value.trim() : "";
    if (!personId) { state.quickNoteError = "Pick a developee first."; render(); return; }
    if (!text) { state.quickNoteError = "Write a note first."; render(); return; }
    insertNote(personId, text, function () {
      state.quickNoteError = "Couldn't save. Try again.";
      render();
    });
  };

  // ---------------- writes ----------------
  function updatePerson(id, patch) {
    patchLocalPerson(id, patch);
    render();
    if (!sb) return;
    var row = {};
    if ("name" in patch) row.name = patch.name;
    if ("developer" in patch) row.developer = patch.developer;
    if ("track" in patch) row.track = patch.track;
    if ("stageOps" in patch) row.stage_ops = patch.stageOps;
    if ("stageSops" in patch) row.stage_sops = patch.stageSops;
    if ("education" in patch) row.education = patch.education;
    if ("category" in patch) row.category = patch.category;
    if ("developingToward" in patch) row.developing_toward = patch.developingToward;
    sb.from("people").update(row).eq("id", id).then(function () {
      if (("stageOps" in patch || "stageSops" in patch || "track" in patch) && state.currentPersonId === id) refetchStageHistory(id);
    });
  }

  window.onFieldBlur = function (id, field, el) {
    var patch = {}; patch[field] = el.value;
    updatePerson(id, patch);
  };

  window.onTrackChange = function (id, el) {
    var person = findPerson(id);
    if (!person) return;
    var track = el.value;
    var patch = { track: track };
    if ((track === "Ops" || track === "Both") && !person.stageOps) patch.stageOps = "Identify";
    if ((track === "SOPS" || track === "Both") && !person.stageSops) patch.stageSops = "Identify";
    updatePerson(id, patch);
  };

  window.onStageChange = function (id, field, el) {
    var patch = {}; patch[field] = el.value;
    updatePerson(id, patch);
  };

  window.onCategoryChange = function (id, el) { updatePerson(id, { category: el.value }); };
  window.onDeveloperChange = function (id, el) { updatePerson(id, { developer: el.value }); };

  function developerOptions(currentValue, includeBlank) {
    var names = (state.developers || []).map(function (d) { return d.name; });
    var norm = (currentValue || "").trim().toLowerCase();
    var hasCurrent = norm && names.some(function (n) { return n.trim().toLowerCase() === norm; });
    var opts = "";
    if (includeBlank && !currentValue) opts += '<option value="" selected disabled>Select developer</option>';
    opts += names.map(function (n) {
      return '<option value="' + esc(n) + '"' + (norm && n.trim().toLowerCase() === norm ? " selected" : "") + ">" + esc(n) + "</option>";
    }).join("");
    if (currentValue && !hasCurrent) {
      opts += '<option value="' + esc(currentValue) + '" selected>' + esc(currentValue) + " (not in list)</option>";
    }
    return opts;
  }

  window.onEduToggle = function (id, key, el) {
    var person = findPerson(id);
    var edu = Object.assign({}, (person && person.education) || {});
    edu[key] = el.checked;
    updatePerson(id, { education: edu });
  };

  window.setTextFocus = function (v) { state.suppressDetailRerender = v; };

  window.toggleNoteComposer = function (open) {
    state.noteComposerOpen = open;
    render();
    if (open) {
      var ta = document.getElementById("note-textarea");
      if (ta) ta.focus();
    }
  };

  window.saveNote = function (personId) {
    var ta = document.getElementById("note-textarea");
    if (!ta || !ta.value.trim() || !sb) return;
    var text = ta.value.trim();
    var author = state.identity ? state.identity.name : "Unknown";
    var now = new Date();
    var noteRow = { person_id: personId, author: author, note_date: localDateStr(now), body: text };
    sb.from("notes").insert(noteRow).select().single().then(function (res) {
      if (!res.error && res.data) {
        if (!state.currentNotes) state.currentNotes = [];
        state.currentNotes = [rowToNote(res.data)].concat(state.currentNotes);
      }
      state.noteComposerOpen = false;
      render();
    });
  };

  window.toggleDropConfirm = function (open) {
    state.dropConfirmOpen = open;
    state.dropError = "";
    render();
    if (open) {
      var ta = document.getElementById("drop-reason");
      if (ta) ta.focus();
    }
  };

  window.confirmDropPerson = function (id) {
    var ta = document.getElementById("drop-reason");
    var reason = ta ? ta.value.trim() : "";
    if (!reason) { state.dropError = "Please give a reason."; render(); return; }
    if (!sb) return;
    var author = state.identity ? state.identity.name : "Unknown";
    var noteRow = { person_id: id, author: author, note_date: localDateStr(new Date()), body: "Dropped / Paused: " + reason };
    sb.from("notes").insert(noteRow).select().single().then(function (res) {
      if (res.error) { state.dropError = "Couldn't save the reason. Try again."; render(); return; }
      state.dropConfirmOpen = false;
      state.dropError = "";
      if (res.data) state.currentNotes = [rowToNote(res.data)].concat(state.currentNotes || []);
      updatePerson(id, { category: "Dropped" });
    });
  };

  window.returnToPipeline = function (id) {
    var person = findPerson(id);
    if (!person) return;
    var col = boardColumn({ category: "", track: person.track, stageOps: person.stageOps, stageSops: person.stageSops });
    var cat = (col === "Identify" || col === "Investigate") ? "Explore" : "Active";
    updatePerson(id, { category: cat });
  };

  window.toggleDeleteConfirm = function (open) {
    state.deleteConfirmOpen = open;
    state.deleteError = "";
    render();
  };

  window.confirmDeletePerson = function (id) {
    if (!sb) return;
    sb.from("people").delete().eq("id", id).then(function (res) {
      if (res.error) {
        state.deleteError = "Couldn't delete. Try again.";
        render();
        return;
      }
      if (state.people) state.people = state.people.filter(function (p) { return p.id !== id; });
      window.goBoard();
    });
  };

  window.toggleDeleteNoteConfirm = function (noteId) {
    state.deleteNoteConfirmId = (state.deleteNoteConfirmId === noteId) ? null : noteId;
    render();
  };

  window.confirmDeleteNote = function (noteId) {
    if (!sb) return;
    sb.from("notes").delete().eq("id", noteId).then(function (res) {
      if (res.error) return;
      if (state.currentNotes) state.currentNotes = state.currentNotes.filter(function (n) { return n.id !== noteId; });
      state.deleteNoteConfirmId = null;
      render();
    });
  };

  window.submitAddForm = function () {
    var name = document.getElementById("f-name").value.trim();
    var developer = document.getElementById("f-developer").value.trim();
    var track = document.getElementById("f-track").value;
    var category = "Explore";
    var developingToward = document.getElementById("f-toward").value.trim();

    if (!name || !developer) {
      state.formError = "Name and Developer are required.";
      render();
      return;
    }
    var edu = {};
    EDU_FIELDS.forEach(function (pair) {
      var el = document.getElementById("f-edu-" + pair[0]);
      edu[pair[0]] = !!(el && el.checked);
    });
    var row = {
      name: name, developer: developer, track: track,
      stage_ops: (track === "Ops" || track === "Both") ? "Identify" : null,
      stage_sops: (track === "SOPS" || track === "Both") ? "Identify" : null,
      education: edu, category: category, developing_toward: developingToward,
      created_by: state.identity ? state.identity.name : ""
    };
    if (!sb) { state.formError = "Shared data isn't available right now."; render(); return; }
    sb.from("people").insert(row).select().single().then(function (res) {
      if (res.error || !res.data) {
        state.formError = "Couldn't save. Try again.";
        render();
        return;
      }
      var localDoc = rowToPerson(res.data);
      state.people = (state.people || []).concat([localDoc]);
      ensureDeveloper(developer);
      window.openPerson(localDoc.id);
    });
  };

  // ---------------- render ----------------
  function render() {
    var app = document.getElementById("app");
    if (state.view === "auth") { app.innerHTML = renderAuthGate(); return; }
    var html = renderHeader();
    if (state.identity) html += '<div class="header-greeting">Hello, ' + esc(state.identity.name) + '. <button class="header-signout" onclick="signOut()">Sign out?</button></div>';
    if (state.dbUnavailable) {
      html += '<div class="banner">Shared data isn’t available right now. Check your connection, or make sure the app’s Supabase keys are configured.</div>';
    }
    if (state.view === "dashboard") html += renderDashboard();
    else if (state.view === "board") html += renderBoard();
    else if (state.view === "detail") html += renderDetail();
    else if (state.view === "add") html += renderAddForm();
    else if (state.view === "guide") html += renderGuide();
    else if (state.view === "developers") html += renderDevelopers();
    else if (state.view === "notesFeed") html += renderNotesFeed();
    else if (state.view === "positions") html += renderPositions();
    else if (state.view === "positionDetail") html += renderPositionDetail();
    if (state.identity) html += renderQuickNoteFab();
    app.innerHTML = html;
  }

  function renderQuickNoteFab() {
    if (state.quickNoteOpen) return renderQuickNoteModal();
    return '<div class="fab-wrap fab-wrap-left"><div class="fab-label">Quick add note on developee</div><button class="fab" onclick="toggleQuickNote(true)" aria-label="Quick add note on developee">+</button></div>';
  }

  function renderQuickNoteModal() {
    var people = myPeopleForNotes().slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    var html = '<div class="quick-note-overlay" onclick="if(event.target===this)toggleQuickNote(false)">';
    html += '<div class="quick-note-modal">';
    html += '<div class="section-label">Quick note</div>';
    html += '<label class="qn-label">Developee</label>';
    html += '<select id="quick-note-person">' + (people.length
      ? people.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>"; }).join("")
      : '<option value="">No one yet</option>') + "</select>";
    html += '<label class="qn-label">Note</label>';
    html += '<textarea id="quick-note-text" placeholder="What happened? What’s next?"></textarea>';
    if (state.quickNoteError) html += '<div class="error-text">' + esc(state.quickNoteError) + "</div>";
    html += '<div class="dash-expand-actions"><button class="btn ghost" onclick="toggleQuickNote(false)">Cancel</button><button class="btn" onclick="submitQuickNote()">Save note</button></div>';
    html += "</div></div>";
    return html;
  }

  function renderAuthGate() {
    if (!state.authChecked) return '<div class="auth-wrap"><p class="sub">Loading…</p></div>';
    if (state.authMode === "signin") return renderAuthSignIn();
    if (state.authMode === "signup") return renderAuthSignUp();
    return renderAuthLanding();
  }

  function renderAuthLanding() {
    var names = (state.developers || []).slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    var html = '<div class="auth-wrap">';
    html += '<h2 class="display">Who’s this?</h2>';
    html += '<p class="sub">Pick your name to sign in, or add yourself if you’re new.</p>';
    html += '<div class="gate-options">';
    html += names.map(function (d) {
      return '<button class="gate-btn" onclick="selectAuthName(' + qid(d.name) + ')">' + esc(d.name) + "</button>";
    }).join("");
    html += "</div>";
    html += '<div class="gate-other"><input id="auth-other-name" type="text" placeholder="Someone else’s name" onkeydown="if(event.key===\'Enter\')submitAuthOther()">' +
      '<button class="btn secondary" onclick="submitAuthOther()">Go</button></div>';
    if (state.authError) html += '<div class="error-text">' + esc(state.authError) + "</div>";
    html += "</div>";
    return html;
  }

  function renderAuthSignIn() {
    var html = '<div class="auth-wrap">';
    html += '<button class="back-link" onclick="authBack()">← Not you?</button>';
    html += '<h2 class="display">Hi, ' + esc(state.authName) + "</h2>";
    html += '<p class="sub">Enter your 6-digit code.</p>';
    html += '<div class="pin-label">Code</div>';
    html += '<input id="auth-pin" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" oninput="this.value=this.value.replace(/\\D/g,&quot;&quot;).slice(0,6)" onkeydown="if(event.key===\'Enter\')submitSignIn()">';
    if (state.authError) html += '<div class="error-text">' + esc(state.authError) + "</div>";
    html += '<button class="btn block" onclick="submitSignIn()">Sign in</button>';
    html += "</div>";
    return html;
  }

  function renderAuthSignUp() {
    var html = '<div class="auth-wrap">';
    html += '<button class="back-link" onclick="authBack()">← Not you?</button>';
    html += '<h2 class="display">Welcome, ' + esc(state.authName) + "</h2>";
    html += '<p class="sub">Set a 6-digit numerical code you’ll use to sign in from now on. Numbers only, no letters. Write it down somewhere — if you forget it, Jud will need to reset it for you.</p>';
    html += '<div class="pin-label">Choose a 6-digit numerical code</div>';
    html += '<input id="auth-pin-new" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" oninput="this.value=this.value.replace(/\\D/g,&quot;&quot;).slice(0,6)">';
    html += '<div class="pin-label">Confirm code</div>';
    html += '<input id="auth-pin-confirm" class="pin-input" type="password" inputmode="numeric" maxlength="6" placeholder="••••••" oninput="this.value=this.value.replace(/\\D/g,&quot;&quot;).slice(0,6)" onkeydown="if(event.key===\'Enter\')submitSignUp()">';
    if (state.authError) html += '<div class="error-text">' + esc(state.authError) + "</div>";
    html += '<button class="btn block" onclick="submitSignUp()">Create account</button>';
    html += "</div>";
    return html;
  }

  function renderHeader() {
    var developeesActive = state.view === "board" || state.view === "detail" || state.view === "add";
    return "" +
      '<header class="topbar"><div class="topbar-row">' +
      '<h1>Embark Leadership Development Tracking</h1>' +
      '<div class="nav-grid">' +
      '<button class="nav-btn' + (state.view === "dashboard" ? " active" : "") + '" onclick="openDashboard()"><span aria-hidden="true">🏠</span> Dashboard</button>' +
      '<button class="nav-btn' + (state.view === "guide" ? " active" : "") + '" onclick="openGuide()"><span aria-hidden="true">📖</span> Resources</button>' +
      '<button class="nav-btn nav-center' + ((state.view === "positions" || state.view === "positionDetail") ? " active" : "") + '" onclick="openPositions()"><span aria-hidden="true">📌</span> Open positions</button>' +
      '<button class="nav-btn' + (state.view === "developers" ? " active" : "") + '" onclick="openDevelopers()"><span aria-hidden="true">🧑‍🤝‍🧑</span> Developer List</button>' +
      '<button class="nav-btn' + (developeesActive ? " active" : "") + '" onclick="openBoard()"><span aria-hidden="true">📋</span> Developee List</button>' +
      "</div>" +
      "</div></header>";
  }

  function renderDashboard() {
    var people = state.people;
    var devCount = state.developers === null ? "…" : state.developers.length;
    var opsCount = people === null ? "…" : people.filter(function (p) { return p.track === "Ops" || p.track === "Both"; }).length;
    var sopsCount = people === null ? "…" : people.filter(function (p) { return p.track === "SOPS" || p.track === "Both"; }).length;
    var bothCount = people === null ? "…" : people.filter(function (p) { return p.track === "Both"; }).length;
    var statsDate = state.statsChangedAt
      ? new Date(state.statsChangedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
      : "…";
    var html = '<div class="dash">';
    html += '<hr class="dash-rule">';
    html += '<div class="dash-heading">Current stats as of ' + esc(statsDate) + "</div>";
    html += '<div class="dash-stats">' +
      '<div class="stat-tile"><div class="stat-num">' + devCount + '</div><div class="stat-label">Developers</div></div>' +
      '<div class="stat-tile"><div class="stat-num">' + opsCount + '</div><div class="stat-label">OPS Developees</div></div>' +
      '<div class="stat-tile"><div class="stat-num">' + sopsCount + '</div><div class="stat-label">SOPS Developees</div></div>' +
      '<div class="stat-tile"><div class="stat-num">' + bothCount + '</div><div class="stat-label">Both OPS and SOPS</div></div>' +
      "</div>";
    html += '<hr class="dash-rule">';
    html += '<div class="dash-heading">Actions to take</div>';
    html += '<div class="dash-actions">';

    if (state.identity && state.identity.isAdmin) {
      if (state.dashDevExpand) {
        html += '<div class="dash-expand"><label>Full name</label>' +
          '<input id="dash-dev-name" type="text" placeholder="e.g. Alex Rivera" onkeydown="if(event.key===\'Enter\')submitDashDeveloper()">' +
          (state.dashDevError ? '<div class="error-text">' + esc(state.dashDevError) + "</div>" : "") +
          '<div class="dash-expand-actions"><button class="btn ghost" onclick="toggleDashDev(false)">Cancel</button><button class="btn" onclick="submitDashDeveloper()">Add developer</button></div>' +
          "</div>";
      } else {
        html += '<button class="dash-action-btn" onclick="toggleDashDev(true)"><span class="icon" aria-hidden="true">➕</span> Add a developer<span class="admin-tag">Admin</span></button>';
      }
    }

    html += '<button class="dash-action-btn" onclick="openAddForm()"><span class="icon" aria-hidden="true">🧑</span> Add a developee</button>';

    if (state.dashNoteExpand) {
      var people = myPeopleForNotes().slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
      html += '<div class="dash-expand"><label>Developee</label>' +
        '<select id="dash-note-person">' + (people.length
          ? people.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>"; }).join("")
          : '<option value="">No one yet</option>') +
        "</select>" +
        '<label>Note</label>' +
        '<textarea id="dash-note-text" placeholder="What happened? What’s next?"></textarea>' +
        (state.dashNoteError ? '<div class="error-text">' + esc(state.dashNoteError) + "</div>" : "") +
        '<div class="dash-expand-actions"><button class="btn ghost" onclick="toggleDashNote(false)">Cancel</button><button class="btn" onclick="submitDashNote()">Save note</button></div>' +
        "</div>";
    } else {
      html += '<button class="dash-action-btn" onclick="toggleDashNote(true)"><span class="icon" aria-hidden="true">📝</span> Add note to developee</button>';
    }

    html += '<button class="dash-action-btn" onclick="openNotesFeed()"><span class="icon" aria-hidden="true">🗂️</span> View latest notes on developees</button>';

    html += "</div>";
    html += '<p class="app-version dash-version">Version as of 28 Nov 2026</p>';
    html += "</div>";
    return html;
  }

  function renderBoard() {
    var people = visiblePeople();
    var header = "";
    if (state.boardFilterName) {
      header = '<div class="back-row"><button class="back-btn" onclick="openDevelopers()">← Developer List</button></div>' +
        '<h2 class="display" style="margin:6px 18px 4px;">' + esc(state.boardFilterName) + '’s developees</h2>';
    }
    var body;
    if (state.people === null) {
      body = state.peopleLoadTimedOut
        ? '<div class="empty-state"><h2 class="display">Taking a while</h2><p>The roster is taking longer than expected to load. Your connection or the shared data store may be having trouble.</p><button class="btn" onclick="retryLoad()">Try again</button></div>'
        : '<div class="empty-state"><p>Loading roster…</p></div>';
    } else if (people.length === 0) {
      body = state.boardFilterName
        ? '<div class="empty-state"><h2 class="display">No one yet</h2><p>' + esc(state.boardFilterName) + ' isn’t developing anyone yet.</p></div>'
        : '<div class="empty-state"><h2 class="display">No one here yet</h2><p>Add the first person you’re developing to get started.</p><button class="btn" onclick="openAddForm()">+ Add person</button></div>';
    } else {
      body = '<div class="board-wrap">' + STAGES.concat([DROPPED_LABEL]).map(function (colName) {
        var col = people.filter(function (p) { return boardColumn(p) === colName; })
          .sort(function (a, b) { return a.name.localeCompare(b.name); });
        var isDrop = colName === DROPPED_LABEL;
        var color = isDrop ? "var(--off)" : STAGE_COLOR[colName];
        var empty = isDrop ? "No one dropped or paused." : "No one in " + colName + ".";
        return '<div class="column' + (isDrop ? " column-dropped" : "") + '">' +
          '<div class="column-head"><div class="column-title"><span class="dot" style="background:' + color + '"></span>' + esc(colName) + '</div><span class="count">' + col.length + "</span></div>" +
          '<div class="cards">' + (col.length ? col.map(renderCard).join("") : '<div class="empty-col">' + empty + "</div>") + "</div>" +
          "</div>";
      }).join("") + "</div>";
    }
    var infoBtn = '<div class="board-info-row"><button class="board-info-btn" onclick="openGuide5I()"><span aria-hidden="true">📖</span> Click here for 5I explanation</button></div>';
    var moveRules = '<div class="move-rules"><h3>Move people when:</h3><ol>' +
      '<li><span class="mv">Identify<span class="arr">&rarr;</span>Investigate</span><span>Developee is scheduled to initially meet with you.</span></li>' +
      '<li><span class="mv">Investigate<span class="arr">&rarr;</span>Integrate</span><span>Developee is meeting with you regularly.</span></li>' +
      '<li><span class="mv">Integrate<span class="arr">&rarr;</span>Install</span><span>Developee is in the position and performing.</span></li>' +
      '<li><span class="mv">Install<span class="arr">&rarr;</span>Invest</span><span>Developee feels, in your opinion, that they will work in the position, and they have a regularly scheduled follow-up meeting with you.</span></li>' +
      "</ol></div>";
    return header + infoBtn + moveRules + body + '<div class="fab-wrap fab-wrap-right"><div class="fab-label">Add developee</div><button class="fab" onclick="openAddForm()" aria-label="Add developee">+</button></div>';
  }

  function renderCard(p) {
    var showDev = state.boardScope === "all" && !state.boardFilterName;
    return '<div class="card" onclick="openPerson(' + qid(p.id) + ')">' +
      '<div class="card-name">' + esc(p.name) + "</div>" +
      '<div class="card-meta"><span class="pill">' + esc(trackLabel(p.track)) + "</span></div>" +
      (showDev ? '<div class="card-dev">' + esc(p.developer || "") + "</div>" : "") +
      "</div>";
  }

  function stageSelect(p, field, label) {
    var val = p[field] || "Identify";
    return '<div class="field-row"><div class="field-label">' + label + " (Identify/Investigate/Integrate/Install/Invest)</div>" +
      '<div class="field-control chip-select-wrap"><span class="dot" style="background:' + STAGE_COLOR[val] + '"></span>' +
      '<select class="chip-select" onchange="onStageChange(' + qid(p.id) + "," + qid(field) + ',this)">' +
      STAGES.map(function (s) { return '<option value="' + s + '"' + (s === val ? " selected" : "") + ">" + s + "</option>"; }).join("") +
      "</select></div></div>" + stageSinceLine(p, field);
  }

  function renderDetail() {
    var p = findPerson(state.currentPersonId);
    if (!p) {
      return '<div class="detail"><div class="back-row"><button class="back-btn" onclick="goBoard()">← Developee List</button></div><div class="empty-state"><p>This person isn’t available.</p></div></div>';
    }
    var edu = p.education || {};
    var idJs = qid(p.id);

    var html = '<div class="detail">';
    html += '<div class="back-row"><button class="back-btn" onclick="goBoard()">← Developee List</button></div>';

    html += '<div class="detail-head">';
    html += '<div class="field-name"><input type="text" value="' + esc(p.name) + '" onfocus="setTextFocus(true)" onblur="setTextFocus(false);onFieldBlur(' + idJs + ",'name',this)\"></div>";
    html += "</div>";

    html += '<div class="section"><div class="section-label">Developer</div>';
    html += '<div class="field-row"><div class="field-label">Developer</div><div class="field-control chip-select-wrap"><select class="chip-select" onchange="onDeveloperChange(' + idJs + ',this)">' +
      developerOptions(p.developer, false) +
      "</select></div></div>";
    html += "</div>";

    html += '<div class="section"><div class="section-label">Track &amp; stage</div>';
    html += '<div class="field-row"><div class="field-label">Track (OPS/SOPS/Both)</div><div class="field-control chip-select-wrap"><select class="chip-select" onchange="onTrackChange(' + idJs + ',this)">' +
      TRACKS.map(function (t) { return '<option value="' + t + '"' + (t === p.track ? " selected" : "") + ">" + t + "</option>"; }).join("") +
      "</select></div></div>";
    if (p.track === "Both") {
      html += stageSelect(p, "stageOps", "Ops 5I Stage");
      html += stageSelect(p, "stageSops", "SOPS 5I Stage");
    } else if (p.track === "SOPS") {
      html += stageSelect(p, "stageSops", "5I Stage");
    } else {
      html += stageSelect(p, "stageOps", "5I Stage");
    }
    html += "</div>";

    html += '<div class="section"><div class="section-label">Education</div><div class="edu-grid">';
    html += EDU_FIELDS.map(function (pair) {
      var key = pair[0], label = pair[1];
      return '<div class="edu-row"><label>' + label + '<input class="check" type="checkbox" ' + (edu[key] ? "checked" : "") + ' onchange="onEduToggle(' + idJs + "," + qid(key) + ',this)"></label></div>';
    }).join("");
    html += "</div></div>";

    html += '<div class="section"><div class="section-label">Developing toward</div>';
    if (p.category === "Dropped") html += '<div class="dropped-banner">' + esc(DROPPED_LABEL) + ": not on the active 5I board.</div>";
    html += '<div class="field-block"><textarea class="free-textarea" rows="2" placeholder="e.g. SERVE Team Director" onfocus="setTextFocus(true)" onblur="setTextFocus(false);onFieldBlur(' + idJs + ",'developingToward',this)\">" + esc(p.developingToward || "") + "</textarea></div>";
    html += "</div>";

    var canSeeNotes = !!(state.identity && (state.identity.isAdmin || (p.developer || "").trim().toLowerCase() === state.identity.name.trim().toLowerCase()));

    html += '<div class="section"><div class="section-label">Notes</div>';
    if (canSeeNotes) {
      html += '<div class="notes-top-actions">';
      if (state.noteComposerOpen) {
        html += '<div class="note-composer"><textarea id="note-textarea" placeholder="What happened? What’s next?" onfocus="setTextFocus(true)" onblur="setTextFocus(false)"></textarea>' +
          '<div class="composer-actions"><button class="btn ghost" onclick="toggleNoteComposer(false)">Cancel</button><button class="btn" onclick="saveNote(' + idJs + ')">Save note</button></div></div>';
      } else {
        html += '<button class="add-note-btn" onclick="toggleNoteComposer(true)">+ Add note</button>';
      }
      html += '</div>';
    }
    if (!canSeeNotes) {
      html += '<div class="notes-locked"><span class="icon" aria-hidden="true">🔒</span><p>Notes are private.</p></div>';
    } else if (state.currentNotes === null) {
      html += '<div class="notes-empty">Loading notes…</div>';
    } else if (state.currentNotes.length === 0) {
      html += '<div class="notes-empty">No notes yet.</div>';
    } else {
      html += '<div class="notes-list">' + state.currentNotes.map(function (n) {
        var noteIdJs = qid(n.id);
        var confirming = state.deleteNoteConfirmId === n.id;
        var isNewNote = state.justAddedNoteId === n.id;
        return '<div class="note' + (isNewNote ? " is-new" : "") + '"><div class="note-meta"><span>' + esc(n.author) + ' &middot; <span class="mono">' + fmtDate(n.date) + "</span></span>" +
          '<button class="note-delete" onclick="toggleDeleteNoteConfirm(' + noteIdJs + ')" aria-label="Delete note">✕</button></div>' +
          '<div class="note-text">' + esc(n.text) + "</div>" +
          (confirming ? '<div class="note-delete-confirm">Delete this note? <button class="btn ghost" onclick="toggleDeleteNoteConfirm(null)">Cancel</button><button class="btn danger" onclick="confirmDeleteNote(' + noteIdJs + ')">Delete</button></div>' : "") +
          "</div>";
      }).join("") + "</div>";
    }
    html += "</div>";

    html += '<div class="section danger-section">';
    if (p.category === "Dropped") {
      html += '<button class="drop-btn" onclick="returnToPipeline(' + idJs + ')">↩ Return to pipeline</button>';
    } else if (state.dropConfirmOpen) {
      html += '<div class="danger-confirm"><p>Why is ' + esc(p.name) + ' being dropped or paused? This is saved as a dated note.</p>' +
        '<textarea id="drop-reason" class="free-textarea" rows="2" placeholder="e.g. Paused for work schedule until spring"></textarea>' +
        (state.dropError ? '<div class="error-text">' + esc(state.dropError) + "</div>" : "") +
        '<div class="composer-actions"><button class="btn ghost" onclick="toggleDropConfirm(false)">Cancel</button><button class="btn" onclick="confirmDropPerson(' + idJs + ')">Mark as dropped / paused</button></div></div>';
    } else {
      html += '<button class="drop-btn" onclick="toggleDropConfirm(true)">⏸ Mark as dropped / paused</button>';
    }
    if (state.deleteConfirmOpen) {
      html += '<div class="danger-confirm"><p>Delete ' + esc(p.name) + '? This removes their record and all notes — it can’t be undone.</p>' +
        '<div class="composer-actions"><button class="btn ghost" onclick="toggleDeleteConfirm(false)">Cancel</button><button class="btn danger" onclick="confirmDeletePerson(' + idJs + ')">Delete person</button></div></div>';
    } else {
      html += '<button class="delete-btn" onclick="toggleDeleteConfirm(true)">Delete person</button>';
    }
    if (state.deleteError) html += '<div class="error-text">' + esc(state.deleteError) + "</div>";
    html += "</div>";

    html += "</div>";
    return html;
  }

  function renderAddForm() {
    var defaultDeveloper = state.identity ? state.identity.name : "";
    var html = '<div class="form-wrap">';
    html += '<div class="back-row"><button class="back-btn" onclick="goBoard()">← Developee List</button></div>';
    html += '<h2 class="display" style="margin:6px 0 2px;">Add person</h2>';

    html += '<div class="form-field"><label>Name</label><input id="f-name" type="text" placeholder="Full name"></div>';
    html += '<div class="form-field"><label>Developer</label><div class="select-wrap"><select id="f-developer">' + developerOptions(defaultDeveloper, true) + '</select></div><div class="hint">Who’s leading this person’s development.</div></div>';

    html += '<div class="form-field"><label>Track (OPS/SOPS/Both)</label><div class="select-wrap"><select id="f-track">' +
      TRACKS.map(function (t) { return '<option value="' + t + '">' + t + "</option>"; }).join("") + "</select></div></div>";

    html += '<div class="hint" style="margin:-4px 0 12px;">New people start at Identify on their track.</div>';

    html += '<div class="form-field"><label>Education completed</label><div class="checkbox-grid">' +
      EDU_FIELDS.map(function (pair) { return '<label class="check-pill"><input type="checkbox" id="f-edu-' + pair[0] + '"> ' + pair[1] + "</label>"; }).join("") + "</div></div>";

    html += '<div class="form-field"><label>Developing toward</label><textarea id="f-toward" rows="2" placeholder="e.g. SERVE Team Director, alternate preaching"></textarea></div>';

    if (state.formError) html += '<div class="error-text">' + esc(state.formError) + "</div>";
    html += '<div class="form-actions"><button class="btn secondary block" onclick="goBoard()">Cancel</button><button class="btn block" onclick="submitAddForm()">Add person</button></div>';
    html += "</div>";
    return html;
  }

  function accordion(items, openMap, keyField, nameField, extraLabelHtml) {
    return '<div class="accordion">' + items.map(function (item) {
      var key = item[keyField];
      var open = !!openMap[key];
      return '<div class="accordion-item">' +
        '<button class="accordion-head" onclick="toggleGuideItem(' + qid(key) + ')">' +
        '<span>' + esc(item[nameField]) + "</span>" +
        (extraLabelHtml ? extraLabelHtml(item) : "") +
        '<span class="accordion-chevron">' + (open ? "▾" : "▸") + "</span>" +
        "</button>" +
        (open ? '<div class="accordion-body">' + (item.objective ? "<p class=\"objective\"><b>Objective:</b> " + esc(item.objective) + "</p>" : "") + item.body + "</div>" : "") +
        "</div>";
    }).join("") + "</div>";
  }

  function renderQuadChart() {
    var L = 64, R = 284, T = 16, B = 196; // plot area edges
    var xAt = { 1: 64, 2: 119, 3: 174, 4: 229, 5: 284 };
    var yAt = { 2: 196, 3: 136, 4: 76, 5: 16 };
    var xMid = xAt[3], yMid = (yAt[3] + yAt[4]) / 2;
    var g = 2; // gap between quadrants

    function rect(cls, x, y, w, h) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"></rect>'; }
    function tick(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="quad-axis-line"></line>'; }

    var svg = '<svg class="quad-svg" viewBox="0 0 300 260" role="img" aria-label="Leadership Quad: Spiritual Levels (SOPS) on the vertical axis (L2 to L5), Leadership Ability (OPS) on the horizontal axis (1 to 5), divided into four quadrants.">';

    svg += rect("quad-r-developing", L, T, xMid - L - g, yMid - T - g);
    svg += rect("quad-r-both", xMid + g, T, R - xMid - g, yMid - T - g);
    svg += rect("quad-r-growing", L, yMid + g, xMid - L - g, B - yMid - g);
    svg += rect("quad-r-leading", xMid + g, yMid + g, R - xMid - g, B - yMid - g);

    svg += '<text class="quad-r-label" x="' + (L + (xMid - L) / 2) + '" y="' + (T + (yMid - T) / 2) + '" text-anchor="middle" dominant-baseline="middle">Developing</text>';
    svg += '<text class="quad-r-label quad-r-label-both" x="' + (xMid + (R - xMid) / 2) + '" y="' + (T + (yMid - T) / 2 - 8) + '" text-anchor="middle" dominant-baseline="middle">' +
      '<tspan x="' + (xMid + (R - xMid) / 2) + '" dy="0">Both Developing</tspan><tspan x="' + (xMid + (R - xMid) / 2) + '" dy="16">and Leading</tspan></text>';
    svg += '<text class="quad-r-label" x="' + (L + (xMid - L) / 2) + '" y="' + (yMid + (B - yMid) / 2) + '" text-anchor="middle" dominant-baseline="middle">Growing</text>';
    svg += '<text class="quad-r-label" x="' + (xMid + (R - xMid) / 2) + '" y="' + (yMid + (B - yMid) / 2) + '" text-anchor="middle" dominant-baseline="middle">Leading</text>';

    svg += tick(L, T, L, B) + tick(L, B, R, B);

    [2, 3, 4, 5].forEach(function (v) {
      var y = yAt[v];
      svg += tick(L - 5, y, L, y);
      svg += '<text class="quad-tick-label" x="' + (L - 10) + '" y="' + (y + 4) + '" text-anchor="end">L' + v + "</text>";
    });
    [1, 2, 3, 4, 5].forEach(function (v) {
      var x = xAt[v];
      svg += tick(x, B, x, B + 5);
      svg += '<text class="quad-tick-label" x="' + x + '" y="' + (B + 18) + '" text-anchor="middle">' + v + "</text>";
    });

    var yc = (T + B) / 2;
    svg += '<text class="quad-axis-title" x="18" y="' + yc + '" text-anchor="middle" transform="rotate(-90 18 ' + yc + ')">' +
      '<tspan x="18" dy="-6">Spiritual Levels</tspan><tspan class="quad-axis-subtitle" x="18" dy="15">SOPS</tspan></text>';
    var xc = (L + R) / 2;
    svg += '<text class="quad-axis-title" x="' + xc + '" y="232" text-anchor="middle">' +
      '<tspan x="' + xc + '" dy="0">Leadership Ability</tspan><tspan class="quad-axis-subtitle" x="' + xc + '" dy="15">OPS</tspan></text>';

    svg += "</svg>";
    return svg;
  }

  function renderGuide() {
    var html = '<div class="detail info-page">';
    html += '<div class="back-row"><button class="back-btn" onclick="openDashboard()">← Dashboard</button></div>';
    html += '<h2 class="display" style="margin:6px 0 14px;">Resources</h2>';

    html += '<div class="info-tabs">' +
      ["quad", "levels", "fivei", "fivec"].map(function (t) {
        var labels = { quad: "OPS / SOPS Quad", levels: "The 5 Spiritual Levels", fivei: "The 5Is", fivec: "The 5Cs" };
        return '<button class="info-tab' + (state.guideTab === t ? " active" : "") + '" onclick="setGuideTab(' + qid(t) + ')">' + labels[t] + "</button>";
      }).join("") + "</div>";

    if (state.guideTab === "quad") {
      html += '<div class="info-section">' +
        "<p>Spiritual Operations develops <b>developers</b> who grow people spiritually. Operations develops <b>leaders</b> who run the work. At level 4 or above on either axis, the person is reproducing another leader or developer.</p>" +
        renderQuadChart() +
        '<div class="quad-legends">' +
        '<div class="quad-legend"><div class="section-label">Spiritual levels</div>' +
        QUAD_SPIRITUAL_LEVELS.map(function (l) { return '<div class="quad-legend-item"><b>' + l.level + " · " + esc(l.name) + "</b><span>" + esc(l.body) + "</span></div>"; }).join("") +
        "</div>" +
        '<div class="quad-legend"><div class="section-label">Leadership ability</div>' +
        QUAD_LEADERSHIP_LEVELS.map(function (l) { return '<div class="quad-legend-item"><b>' + l.level + " · " + esc(l.name) + "</b><span>" + esc(l.body) + "</span></div>"; }).join("") +
        "</div></div>" +
        "</div>";
    } else if (state.guideTab === "levels") {
      html += '<div class="info-defn">' + esc(LEVELS_DESC) + "</div>";
      html += '<div class="info-section">' + accordion(SPIRITUAL_LEVELS, state.guideOpen, "level", "name", function (item) { return '<span class="accordion-badge">' + item.level + "</span>"; }) + "</div>";
    } else if (state.guideTab === "fivec") {
      html += '<div class="info-defn">' + esc(FIVE_CS_DESC) + "</div>";
      html += '<div class="info-section">' + accordion(FIVE_CS, state.guideOpen, "key", "name", function (item) { return '<span class="accordion-badge">' + item.num + "</span>"; }) + "</div>";
    } else {
      html += '<div class="info-defn">' + esc(FIVE_IS_DESC) + "</div>";
      html += '<div class="info-section">' + accordion(FIVE_IS_INFO, state.guideOpen, "key", "name") + "</div>";
    }

    html += "</div>";
    return html;
  }

  function positionCard(p) {
    return '<div class="pos-card" style="cursor:pointer;" onclick="openPosition(' + qid(p.id) + ')">' +
      '<div class="pos-top"><div class="pos-name">' + esc(p.name) + '</div><span class="pill">' + esc(p.area) + "</span></div>" +
      '<div class="pos-row"><b>Status:</b> ' + (p.temp ? '<span class="pill pill-temp">Temporary</span> ' : "") + esc(p.status) + "</div>" +
      '<div class="pos-row"><b>Size needed:</b> ' + esc(p.size_needed || "unknown") + "</div>" +
      '<div class="pos-row"><b>Leading candidates:</b> ' + esc(p.leading_candidates || "none") + "</div>" +
      '<div class="pos-row"><b>Description recorded:</b> ' + (p.has_description ? "Yes" : "Not yet") + "</div>" +
      '<div class="pos-row" style="color:var(--accent);font-weight:600;">See position summary &rsaquo;</div>' +
      (function () { var n = developingTowardNames(p); return n.length ? '<div class="pos-row"><b>Developing toward it in the app:</b> ' + esc(n.join(", ")) + "</div>" : ""; })() +
      "</div>";
  }

  function renderPositions() {
    if (POSITIONS === null) {
      return '<div class="detail info-page"><div class="back-row"><button class="back-btn" onclick="openDashboard()">← Dashboard</button></div>' +
        '<h2 class="display" style="margin:6px 0 6px;">Open positions</h2><p class="pos-intro">' + (POSITIONS_ERROR ? esc(POSITIONS_ERROR) : "Loading…") + "</p></div>";
    }
    var openOnes = POSITIONS.filter(function (p) {
      return HIDDEN_POSITIONS.indexOf(p.name) === -1 && !/^closed/i.test(p.status || "");
    });
    var asOf = openOnes.reduce(function (m, p) { return p.updated_at && p.updated_at > m ? p.updated_at : m; }, "");
    var pri = openOnes.filter(function (p) { return p.priority; });
    var rest = openOnes.filter(function (p) { return !p.priority; });
    var html = '<div class="detail info-page">';
    html += '<div class="back-row"><button class="back-btn" onclick="openDashboard()">← Dashboard</button></div>';
    html += '<h2 class="display" style="margin:6px 0 6px;">Open positions</h2>';
    html += '<p class="pos-intro">' + openOnes.length + ' open positions. ' + (rest.length ? 'The first ' + pri.length + ' are equal priority.' : 'All are equal priority.') + '</p>';
    html += '<div class="pos-section">Priority positions</div><div class="pos-grid">' + pri.map(positionCard).join("") + "</div>";
    if (rest.length) {
      html += '<div class="pos-section">Open, not yet prioritized</div><div class="pos-grid">' + rest.map(positionCard).join("") + "</div>";
    }
    html += '<p class="pos-source">Kept matching the Leadership Pipeline Tracker. Last updated ' + (asOf ? fmtDate(asOf.slice(0, 10)) : "unknown") + '.</p>';
    html += "</div>";
    return html;
  }

  window.openPosition = function (id) {
    state.view = "positionDetail";
    state.currentPositionId = id;
    render();
    window.scrollTo(0, 0);
  };

  var SUMMARY_FIELDS = [
    ["purpose", "1. Purpose"],
    ["relationship_or_task", "2. Relationship or task oriented"],
    ["size_needed", "3. Size needed"],
    ["ops_or_sops", "4. OPS or SOPS"],
    ["skills", "5. Skills needed"],
    ["ready_made_or_developed", "6. Ready made or developed in the position"],
    ["requirements", "7. Requirements"],
    ["time_needed", "8. Time needed"],
    ["reports_to", "9. Reports to"]
  ];

  function renderPositionDetail() {
    var p = (POSITIONS || []).filter(function (x) { return x.id === state.currentPositionId; })[0];
    var back = '<div class="back-row"><button class="back-btn" onclick="openPositions()">← Open positions</button></div>';
    if (!p) {
      return '<div class="detail info-page">' + back + '<div class="empty-state"><p>This position isn’t available.</p></div></div>';
    }
    var s = POSITION_SUMMARIES[p.id];
    var html = '<div class="detail info-page">' + back;
    html += '<h2 class="display" style="margin:6px 0 8px;">' + esc(p.name) + "</h2>";
    html += '<div class="pos-row"><span class="pill">' + esc(p.area) + "</span></div>";
    html += '<div class="pos-row"><b>Status:</b> ' + (p.temp ? '<span class="pill pill-temp">Temporary</span> ' : "") + esc(p.status) + "</div>";
    if (!p.has_description) {
      html += '<p style="margin:16px 0 0;line-height:1.5;"><b>No description yet.</b></p>';
    } else if (!s) {
      html += '<p style="margin:16px 0 0;line-height:1.5;">A description has been recorded for this position. Its summary has not been written yet.</p>';
    } else {
      SUMMARY_FIELDS.forEach(function (f) {
        html += '<div class="section-label" style="margin-top:16px;">' + esc(f[1]) + "</div>" +
          '<p style="margin:4px 0 0;line-height:1.5;">' + esc(s[f[0]] || "Not said") + "</p>";
      });
    }
    var stamp = s ? s.updated_at : p.updated_at;
    html += '<p class="pos-source" style="margin-top:20px;">Last updated ' + (stamp ? fmtDate(stamp.slice(0, 10)) : "unknown") + ".</p>";
    html += "</div>";
    return html;
  }

  function renderNotesFeed() {
    var html = '<div class="detail">';
    html += '<div class="back-row"><button class="back-btn" onclick="openDashboard()">← Dashboard</button></div>';
    html += '<h2 class="display" style="margin:6px 0 4px;">Latest Notes</h2>';
    html += '<p style="font-size:13px; color:var(--muted); margin:0 0 14px; line-height:1.5;">Most recent note entry for each developee.</p>';
    if (state.people === null || state.allNotes === null) {
      html += '<div class="notes-empty">Loading…</div>';
    } else {
      var list = notesFeedList();
      if (list.length === 0) {
        html += '<div class="notes-empty">No developees yet.</div>';
      } else {
        html += '<div class="notes-list">' + list.map(function (item) {
          return '<div class="note" onclick="openPerson(' + qid(item.personId) + ')" style="cursor:pointer;">' +
            '<div class="note-meta"><span><b>' + esc(item.personName) + "</b>" + (item.hasNote ? " · " + esc(item.author) + ' · <span class="mono">' + fmtDate(item.date) + "</span>" : "") + "</span></div>" +
            '<div class="note-text">' + (item.hasNote ? esc(item.text) : '<span style="color:var(--muted);">No notes yet.</span>') + "</div>" +
            "</div>";
        }).join("") + "</div>";
      }
    }
    html += "</div>";
    return html;
  }

  // Developers board: one column per developer, scrolling sideways like the developee board.
  // Each column lists only the names of the people that developer is developing, in 5I order
  // (earliest stage first), with Dropped / Paused people last and muted.
  function developeesOf(devName) {
    var key = (devName || "").trim().toLowerCase();
    var mine = (state.people || []).filter(function (p) { return (p.developer || "").trim().toLowerCase() === key; });
    mine.sort(function (a, b) {
      var ad = a.category === "Dropped" ? 1 : 0, bd = b.category === "Dropped" ? 1 : 0;
      if (ad !== bd) return ad - bd;
      var ai = ad ? 0 : STAGES.indexOf(boardColumn(a)), bi = bd ? 0 : STAGES.indexOf(boardColumn(b));
      if (ai !== bi) return ai - bi;
      return a.name.localeCompare(b.name);
    });
    return mine;
  }

  function renderDevelopers() {
    var list = state.developers || [];
    var header = '<div style="padding:0 18px;"><div class="back-row"><button class="back-btn" onclick="openDashboard()">← Dashboard</button></div>' +
      '<h2 class="display" style="margin:6px 0 4px;">Developer List</h2></div>';
    if (list.length === 0) {
      return header + '<div class="empty-state"><p>Loading…</p></div>';
    }
    var isAdmin = !!(state.identity && state.identity.isAdmin);
    var cols = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).map(function (d) {
      var isYou = !!(state.identity && d.id === state.identity.devId);
      var isNewDev = state.justAddedDeveloperId === d.id;
      var mine = state.people === null ? [] : developeesOf(d.name);
      var cards = state.people === null
        ? '<div class="empty-col">Loading…</div>'
        : mine.length
          ? mine.map(function (p) {
              var dropped = p.category === "Dropped";
              return '<div class="card" onclick="openPerson(' + qid(p.id) + ')"' + (dropped ? ' style="opacity:.6;"' : "") + '>' +
                '<div class="card-name">' + esc(p.name) + "</div></div>";
            }).join("")
          : '<div class="empty-col">No developees yet.</div>';
      var extra = isNewDev
        ? '<span class="new-badge">Added</span>'
        : (isAdmin && !d.is_admin)
          ? '<button class="devlist-delete" onclick="removeDeveloper(' + qid(d.id) + ')">Remove</button>'
          : "";
      return '<div class="column">' +
        '<div class="column-head"><div class="column-title"><button class="devlist-name-btn" onclick="viewDeveloperPeople(' + qid(d.name) + ')">' + esc(d.name) +
        (isYou ? ' <span class="devlist-you">(you)</span>' : "") + '</button></div><span class="count">' + (state.people === null ? "" : mine.length) + "</span></div>" +
        (extra ? '<div style="padding:0 4px;">' + extra + "</div>" : "") +
        '<div class="cards">' + cards + "</div>" +
        "</div>";
    });
    return header + '<div class="board-wrap">' + cols.join("") + "</div>";
  }

  // ---------------- boot ----------------
  render();
  if (!configOk) {
    state.dbUnavailable = true;
    state.authChecked = true;
    render();
  } else {
    subscribePeople();
    subscribeDevelopers();
    sb.auth.onAuthStateChange(function (event, session) { handleAuthChange(session); });
    sb.auth.getSession().then(function (res) { handleAuthChange(res.data.session); });
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    });
  }
})();
