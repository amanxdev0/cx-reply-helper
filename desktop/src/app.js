/* CX Reply Helper — web / desktop app logic.
   Policy logic (STORE_POLICIES, policyBlock, detectStore) comes from policies.js,
   generated verbatim from extension/content.js v1.1.0.
   Long-term memory comes from memory.js, generated from /memory/*.md.
   Your API key is stored only in this browser / on this computer (localStorage).
   Drafting only — nothing is ever sent in Freshdesk by this app. */
var state = { subject: "", ticketId: "", store: "unknown" };

/* Whole-word language detection (the extension's substring version misfires:
   "refund" contains "und", "order" contains "der" — false German). */
function detectLang(text) {
  var t = " " + (text || "").toLowerCase().replace(/[^a-z\u00e4\u00f6\u00fc\u00df ]/g, " ") + " ";
  function score(words) { return words.reduce(function (n, w) { return n + (t.indexOf(" " + w + " ") !== -1 ? 1 : 0); }, 0); }
  if (score(["und", "die", "der", "ihre", "bestellung", "vielen", "dank", "bitte", "nicht", "wichtige"]) >= 2) return "German";
  if (score(["uw", "bestelling", "bedankt", "alstublieft", "verzending"]) >= 2) return "Dutch";
  return "English";
}

function buildPrompt(convo, instruction, tone, lang, storeKey) {
    var language = lang === "auto" ? detectLang(convo) : lang;
    var key = storeKey || state.store || "unknown";
    var memBlock = "";
    try {
      if (typeof window !== "undefined" && window.CX_MEMORY && window.CX_MEMORY.main) {
        memBlock = "LONG-TERM MEMORY — follow these instructions (from /memory in the repo; a rebuild picks up edits):\n" + window.CX_MEMORY.main + "\n\nSKILLS — apply the ones relevant to this ticket:\n" + window.CX_MEMORY.skills.map(function (s) { return s.content; }).join("\n\n");
      }
    } catch (e) { memBlock = ""; }
    return [
      "You are a senior customer support agent for Prime Amsterdam, writing a customer-ready reply.",
      "",
      memBlock,
      "Read the FULL ticket conversation below carefully — the customer's problem, what they already said, what was already offered, and any order number, dates and amounts. Do not contradict anything already said in the thread, and do not ask for information the customer already gave.",
      "",
      "AGENT'S INSTRUCTION (the master prompt — follow this exactly, including any refund % or policy stated here. This is the decision, not a suggestion):",
      instruction.trim(),
      "",
      "STRICT STORE POLICY — READ FIRST, FOLLOW EXACTLY:",
      policyBlock(key),
      "",
      "HARD RULES (these override any generic wording in the instruction):",
      "- NEVER promise a free / prepaid return label unless the STORE POLICY block above offers one. No readable store offers a free label as policy; Sophie By Mae's label is offered but NOT free (its cost is deducted from the refund). A prepaid label is only an agent/manager authorisation for that ticket, never a policy quote.",
      "- Use ONLY the selected store's refund timing: 7 business days for the template family (Cilvella, Nora Monroe, North Society, Maison Avery, Elle Lane, Stella Carolina, Sophia Fashion, Rose Malibu, Glamstadt); 1-2 business days (up to 5 to credit) for DRÜHNN; within 7 days for Sophie By Mae; within 5 days to the bank account (banks 3-5 business days) for Aussie Fashion — and flag that Aussie timing is internally conflicting on the same page.",
      "- Return window is 30 days at every readable store (wording varies: from delivery / receipt / arrival). Do not quote a different window.",
      "- Quote a return address ONLY as the STORE POLICY block states it. For stores whose policy says the address is provided exclusively via email, do NOT paste an address into the reply. For Cilvella, no address is printed at all — say it will be sent by email.",
      "- Offer a partial refund % ONLY where the policy allows it: Sophie By Mae — partial refunds in defined cases only, with NO % stated (do not invent one); Aussie Fashion — the 15% restocking fee is a FEE on approved returns (waived only if damaged/defective), not a refund offer. For every other store, a % is an AGENT goodwill offer only: present it explicitly as 'I am offering you' / a goodwill offer, never as store policy, and only if the agent's instruction explicitly offers it.",
      "- Cancellation ONLY as the selected store states it. Most stores cannot cancel an order once placed; offer a pre-shipment change (size/colour/address) only if the order has not shipped and that store's policy allows it. Never promise a cancellation. Cilvella's cancellation wording is contradictory — quote it as written, do not smooth it.",
      "- Do NOT quote 'tags intact' as policy except for DRÜHNN (tags explicitly required) and Cilvella's FAQ. For Sophia Fashion, Riverstone/Elle Lane, Alora/Stella Carolina, Celia/Rose Malibu, Glamstadt, Sophie By Mae and Aussie, tags are NOT stated in the policy.",
      "- Do NOT say tracking is required except for Aussie Fashion (tracking required + provide tracking details after posting). For Sophia Fashion, tracking is only recommended. For DRÜHNN and Sophie By Mae, no tracking requirement is stated.",
      "- Do NOT offer an exchange to a Sophie By Mae / Velanora customer — exchanges are not offered there. Do not tell a template-store customer they must fill in a return form, and do not tell an Aussie or DRÜHNN customer to 'just email' — the form is part of their process.",
      "- If the store is Cevelle Fashion or unknown, do NOT state any policy numbers at all. Say the policy is unverified / the store needs confirming, and ask for the details needed instead.",
      "- If a fact in the STORE POLICY block is marked NOT STATED or UNVERIFIED, do not state it to the customer as policy.",
      "",
      "TICKET:",
      "Subject: " + (state.subject || "(no subject)") + (state.ticketId ? "  |  Ticket #" + state.ticketId : ""),
      "Store selected: " + key,
      "---",
      convo.trim(),
      "---",
      "",
      "Now write the final reply to the customer.",
      "Rules:",
      "- Reply in " + language + " (the customer's language), unless the instruction says otherwise.",
      "- Tone: " + tone + ". Warm, professional, human — never robotic or template-sounding.",
      "- Keep it short enough to send as-is. No internal notes, no [placeholders], no 'Dear Sir/Madam' if a name is in the thread — use the customer's name if known.",
      "- State the policy / offer exactly as the agent instructed it and as the STORE POLICY block states it. Do not invent a free return label, a different refund %, or a delivery date.",
      "- If the instruction offers a partial refund to avoid a return, explain that choice clearly: full refund needs a return, partial refund is immediate and needs nothing from them — and label it as an agent goodwill offer, not policy, unless the policy itself states it.",
      "- End with one clear next step and a polite close.",
      "- Output ONLY the reply itself. No explanation, no preamble, no 'Here is a draft:'."
    ].join("\n");
  }

async function callGemini(key, prompt) {
    var url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + encodeURIComponent(key);
    var res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }) });
    var data = await res.json();
    if (!res.ok) throw new Error((data.error && data.error.message) || ("Gemini error " + res.status));
    var text = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts.map(function (p) { return p.text || ""; }).join("");
    if (!text) throw new Error("Gemini returned no text.");
    return text.trim();
  }

async function callOpenAI(key, prompt) {
    var res = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", "Authorization": "Bearer " + key }, body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], temperature: 0.4 }) });
    var data = await res.json();
    if (!res.ok) throw new Error((data.error && data.error.message) || ("OpenAI error " + res.status));
    return (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
  }

function $(id) { return document.getElementById(id); }
function detectName(text) {
  var m = (text || "").match(/(?:Hi|Hello|Dear)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/);
  return m ? m[1] : "";
}
function detectOrder(text) {
  var m = (text || "").match(/Order\s*#?\s*(\d{3,})/i) || (text || "").match(/#(\d{4,})/);
  return m ? m[1] : "";
}
function soften(s) {
  return s.replace(/you have to/gi, "you would need to")
          .replace(/we don't offer/gi, "we are unable to offer")
          .replace(/you must/gi, "please");
}
function localDraft(convo, instruction, storeKey) {
  /* Rule-based draft only — no AI. Labelled as such in the UI. */
  var name = detectName(convo), order = detectOrder(convo);
  var greet = name ? "Hi " + name + "," : "Hi,";
  var p = STORE_POLICIES[storeKey];
  var policyLine = "";
  if (p && storeKey !== "cevelle-fashion" && storeKey !== "unknown") {
    policyLine = " For reference, " + p.brand + " returns are " + p.returnWindow + " Refunds are " + p.refundTiming;
  }
  var body = soften(instruction.trim());
  if (!/[.!?]$/.test(body)) body += ".";
  return greet + " Thank you for reaching out" + (order ? " about Order #" + order : "") + ". " + body + policyLine + " Please let me know how you would like to proceed, and I will sort it right away. Thank you for your patience.";
}

function refreshStore() {
  var key = $("store").value;
  state.store = key;
  var note = $("store-note");
  note.textContent = policySummary(key);
  note.className = "policy" + ((key === "unknown" || key === "cevelle-fashion") ? " warn" : "");
  var links = $("policy-links");
  links.innerHTML = "";
  var p = STORE_POLICIES[key];
  if (p && p.policyLinks) {
    p.policyLinks.forEach(function (url) {
      var a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noreferrer"; a.textContent = url;
      links.appendChild(a); links.appendChild(document.createTextNode("  "));
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var storeSel = $("store");
  STORE_OPTIONS.forEach(function (opt) { var o = document.createElement("option"); o.value = opt[0]; o.textContent = opt[1]; storeSel.appendChild(o); });
  var chips = $("chips");
  Object.keys(TEMPLATES).forEach(function (name) {
    var b = document.createElement("button"); b.className = "chip"; b.type = "button"; b.textContent = name;
    b.onclick = function () { $("instr").value = TEMPLATES[name]; $("instr").focus(); };
    chips.appendChild(b);
  });
  storeSel.addEventListener("change", refreshStore);
  $("convo").addEventListener("input", function () {
    var detected = detectStore($("convo").value);
    if (detected !== "unknown") { storeSel.value = detected; refreshStore(); }
  });
  var savedKey = ""; try { savedKey = localStorage.getItem("novaCxKey") || ""; } catch (e) {}
  $("key").value = savedKey;
  $("key").addEventListener("change", function () { try { localStorage.setItem("novaCxKey", $("key").value.trim()); } catch (e) {} });
  refreshStore();

  function needInput() {
    if (!$("convo").value.trim()) { $("status").textContent = "Paste the ticket conversation first."; return false; }
    if (!$("instr").value.trim()) { $("status").textContent = "Add your instruction / master prompt first."; return false; }
    return true;
  }
  $("copy-prompt").onclick = function () {
    if (!needInput()) return;
    var prompt = buildPrompt($("convo").value, $("instr").value, $("tone").value, $("lang").value, $("store").value);
    navigator.clipboard.writeText(prompt).then(function () { $("status").textContent = "Full prompt copied — paste it into your Nova chat and I will write the reply."; });
  };
  $("copy").onclick = function () {
    if (!$("out").value.trim()) { $("status").textContent = "No reply yet — press Generate first."; return; }
    navigator.clipboard.writeText($("out").value).then(function () { $("status").textContent = "Reply copied."; });
  };
  $("gen").onclick = async function () {
    if (!needInput()) return;
    var prompt = buildPrompt($("convo").value, $("instr").value, $("tone").value, $("lang").value, $("store").value);
    var prov = $("prov").value;
    if (prov === "none") {
      $("out").value = localDraft($("convo").value, $("instr").value, $("store").value);
      $("status").textContent = "Rule-based draft (no AI) — review carefully. For a full AI draft, add a Gemini key or use “Copy full prompt for Nova”.";
      return;
    }
    var key = $("key").value.trim();
    if (!key) { $("status").textContent = "Add your API key above (Gemini key is free from Google AI Studio), or choose “No key — copy prompt for Nova”."; return; }
    $("status").textContent = "Generating…"; $("out").value = "";
    try {
      $("out").value = prov === "gemini" ? await callGemini(key, prompt) : await callOpenAI(key, prompt);
      $("status").textContent = "Done — review it, then copy it into Freshdesk. Nothing has been sent.";
    } catch (e) {
      $("status").textContent = "Generation failed: " + (e.message || e) + " — use “Copy full prompt for Nova” instead.";
    }
  };
});
