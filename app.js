// ============================================================
// ChennaiRoute Bus Booking RAG Chatbot — app.js
// Powered by Google Gemini AI
// ============================================================

'use strict';

// ── Knowledge Base (from Google Doc) ────────────────────────
const KB = {
  routes: [
    { id: 'CHN-001', origin: 'Chennai', destination: 'Bangalore', distance: 350, duration: '6h 30m', baseFare: 450, peakFare: 650, stops: ['Sriperumbudur', 'Ranipet', 'Vellore', 'Krishnagiri', 'Hosur'] },
    { id: 'CHN-002', origin: 'Chennai', destination: 'Hyderabad', distance: 630, duration: '11h 00m', baseFare: 750, peakFare: 1100, stops: ['Nellore', 'Ongole', 'Vijayawada'] },
    { id: 'CHN-003', origin: 'Chennai', destination: 'Coimbatore', distance: 510, duration: '8h 00m', baseFare: 550, peakFare: 800, stops: ['Vellore', 'Salem', 'Erode'] },
    { id: 'CHN-004', origin: 'Chennai', destination: 'Madurai', distance: 460, duration: '7h 30m', baseFare: 500, peakFare: 750, stops: ['Villupuram', 'Trichy'] },
    { id: 'CHN-005', origin: 'Chennai', destination: 'Tirupati', distance: 150, duration: '3h 30m', baseFare: 250, peakFare: 400, stops: ['Chengalpet', 'Tiruvannamalai'] },
    { id: 'CHN-006', origin: 'Chennai', destination: 'Pondicherry', distance: 170, duration: '3h 30m', baseFare: 280, peakFare: 450, stops: ['Mahabalipuram', 'Cuddalore'] },
    { id: 'CHN-007', origin: 'Chennai', destination: 'Trichy', distance: 330, duration: '5h 30m', baseFare: 400, peakFare: 600, stops: ['Villupuram', 'Vriddhachalam'] },
    { id: 'CHN-008', origin: 'Chennai', destination: 'Salem', distance: 360, duration: '6h 00m', baseFare: 420, peakFare: 650, stops: ['Ranipet', 'Vellore', 'Dharmapuri'] },
    { id: 'CHN-009', origin: 'Chennai', destination: 'Vellore', distance: 140, duration: '2h 30m', baseFare: 200, peakFare: 350, stops: ['Kanchipuram', 'Ranipet'] },
    { id: 'CHN-010', origin: 'Chennai', destination: 'Nagercoil', distance: 700, duration: '11h 30m', baseFare: 850, peakFare: 1250, stops: ['Madurai', 'Tirunelveli'] },
  ],

  schedules: [
    { id: 'SCH-5001', routeId: 'CHN-001', operator: 'Parveen Mercedes', type: 'AC Sleeper', departure: '22:00', arrival: '04:30', price: 899, totalSeats: 36, availableSeats: 12, amenities: ['WiFi', 'Charging Point', 'Blanket', 'Water Bottle'], rating: 4.5 },
    { id: 'SCH-5002', routeId: 'CHN-001', operator: 'KPN Travels', type: 'AC Seater', departure: '06:00', arrival: '12:30', price: 650, totalSeats: 40, availableSeats: 8, amenities: ['Charging Point', 'Water Bottle'], rating: 4.2 },
    { id: 'SCH-5003', routeId: 'CHN-001', operator: 'SRS Travels', type: 'Non-AC Sleeper', departure: '21:00', arrival: '03:30', price: 550, totalSeats: 30, availableSeats: 20, amenities: ['Water Bottle'], rating: 3.8 },
    { id: 'SCH-5004', routeId: 'CHN-002', operator: 'Orange Travels', type: 'AC Sleeper', departure: '20:00', arrival: '07:00', price: 1299, totalSeats: 28, availableSeats: 5, amenities: ['WiFi', 'Charging Point', 'Blanket', 'Snacks'], rating: 4.7 },
    { id: 'SCH-5005', routeId: 'CHN-002', operator: 'Diwakar Travels', type: 'AC Seater', departure: '19:30', arrival: '06:30', price: 999, totalSeats: 45, availableSeats: 15, amenities: ['Charging Point', 'Water Bottle'], rating: 4.0 },
    { id: 'SCH-5006', routeId: 'CHN-003', operator: 'KPN Travels', type: 'AC Sleeper', departure: '21:30', arrival: '05:30', price: 799, totalSeats: 32, availableSeats: 10, amenities: ['Charging Point', 'Blanket', 'Water Bottle'], rating: 4.3 },
    { id: 'SCH-5007', routeId: 'CHN-003', operator: 'Parveen Travels', type: 'AC Semi-Sleeper', departure: '07:00', arrival: '15:00', price: 699, totalSeats: 36, availableSeats: 18, amenities: ['Charging Point', 'Water Bottle'], rating: 4.1 },
    { id: 'SCH-5008', routeId: 'CHN-004', operator: 'SRS Travels', type: 'AC Sleeper', departure: '22:00', arrival: '05:30', price: 749, totalSeats: 30, availableSeats: 14, amenities: ['Charging Point', 'Blanket'], rating: 4.0 },
    { id: 'SCH-5009', routeId: 'CHN-005', operator: 'APSRTC', type: 'Non-AC Seater', departure: '05:00', arrival: '08:30', price: 280, totalSeats: 50, availableSeats: 25, amenities: ['Water Bottle'], rating: 3.5 },
    { id: 'SCH-5010', routeId: 'CHN-005', operator: 'TNSTC', type: 'AC Seater', departure: '14:00', arrival: '17:30', price: 380, totalSeats: 40, availableSeats: 12, amenities: ['Charging Point'], rating: 3.8 },
    { id: 'SCH-5011', routeId: 'CHN-006', operator: 'Parveen Travels', type: 'AC Seater', departure: '08:00', arrival: '11:30', price: 450, totalSeats: 40, availableSeats: 20, amenities: ['Charging Point', 'Water Bottle'], rating: 4.2 },
    { id: 'SCH-5012', routeId: 'CHN-006', operator: 'TNSTC', type: 'Non-AC Seater', departure: '15:00', arrival: '18:30', price: 300, totalSeats: 50, availableSeats: 30, amenities: [], rating: 3.5 },
    { id: 'SCH-5013', routeId: 'CHN-007', operator: 'KPN Travels', type: 'AC Sleeper', departure: '21:00', arrival: '02:30', price: 699, totalSeats: 28, availableSeats: 8, amenities: ['Charging Point', 'Blanket'], rating: 4.3 },
    { id: 'SCH-5014', routeId: 'CHN-008', operator: 'SRS Travels', type: 'AC Sleeper', departure: '20:30', arrival: '02:30', price: 650, totalSeats: 32, availableSeats: 15, amenities: ['Charging Point', 'Blanket'], rating: 4.0 },
    { id: 'SCH-5015', routeId: 'CHN-009', operator: 'TNSTC', type: 'Non-AC Seater', departure: '06:30', arrival: '09:00', price: 220, totalSeats: 50, availableSeats: 40, amenities: [], rating: 3.6 },
    { id: 'SCH-5016', routeId: 'CHN-010', operator: 'KPN Travels', type: 'AC Sleeper', departure: '19:00', arrival: '06:30', price: 1199, totalSeats: 24, availableSeats: 6, amenities: ['WiFi', 'Charging Point', 'Blanket', 'Snacks'], rating: 4.5 },
  ],

  policies: {
    cancellation: [
      'Full refund if cancelled 24+ hours before departure',
      '50% refund if cancelled 6–24 hours before departure',
      'No refund if cancelled less than 6 hours before departure',
      'Refunds processed within 5–7 business days',
      'Rescheduling allowed once with Rs.100 fee (12hrs prior)',
    ],
    luggage: [
      'Free luggage allowance: 20kg per passenger',
      'Extra luggage charged at Rs.50 per kg',
      'Maximum allowed: 40kg per passenger',
      'Oversized items (bicycle, TV, etc.) require prior approval',
      'Valuables and electronics must be in hand baggage',
    ],
    booking: [
      'Arrive 30 minutes before departure',
      'ID proof mandatory (Aadhaar, PAN, Driving License, Passport)',
      'E-ticket SMS/email is valid; printout not mandatory',
      'Children below 5 years travel free (no seat)',
      'Children 5–12 years charged 50% fare',
      'Senior citizens (60+) get 10% discount on select routes',
    ],
    amenities: [
      'AC Sleeper buses include: blanket, pillow, water bottle, charging point',
      'WiFi available in premium buses (Parveen, Orange Travels)',
      'Snacks provided in select overnight routes',
      'Rest stops every 3–4 hours on routes longer than 5 hours',
      'Emergency contact number provided in every bus',
    ],
  },
};

// ── System Prompt ──────────────────────────────────────────
function buildSystemPrompt() {
  const schedulesText = KB.schedules.map(s => {
    const route = KB.routes.find(r => r.id === s.routeId);
    return `Schedule ${s.id}: ${route.origin} to ${route.destination} | ${s.operator} | ${s.type} | Dep:${s.departure} Arr:${s.arrival} | Rs.${s.price} | ${s.availableSeats}/${s.totalSeats} seats | Amenities: ${s.amenities.join(', ') || 'Basic'} | Rating: ${s.rating}/5`;
  }).join('\n');

  const routesText = KB.routes.map(r =>
    `Route ${r.id}: ${r.origin} to ${r.destination} | ${r.distance}km | ${r.duration} | Base: Rs.${r.baseFare} | Peak: Rs.${r.peakFare} | Stops: ${r.stops.join(', ')}`
  ).join('\n');

  return `You are ChennaiRoute Bus Assistant, an intelligent bus booking chatbot powered by Gemini AI. You help users find, compare, and book bus tickets from Chennai.

PERSONALITY: Friendly, professional, concise, and helpful. Use emojis occasionally. Always respond in English.

KNOWLEDGE BASE:

=== ROUTES ===
${routesText}

=== BUS SCHEDULES ===
${schedulesText}

=== POLICIES ===
CANCELLATION: ${KB.policies.cancellation.join(' | ')}
LUGGAGE: ${KB.policies.luggage.join(' | ')}
BOOKING TERMS: ${KB.policies.booking.join(' | ')}
AMENITIES: ${KB.policies.amenities.join(' | ')}

RESPONSE GUIDELINES:
1. For bus searches: List available buses with operator, type, departure/arrival, price, and seat count
2. For price queries: Show price range and highlight cheapest option
3. For bookings: Collect passenger name, phone, number of seats, then show a booking summary
4. For comparisons: Present a clear side-by-side comparison
5. For FAQs: Retrieve relevant policy information clearly
6. If no buses found for a route: Say "Sorry, no routes found for that destination. I cover: Bangalore, Hyderabad, Coimbatore, Madurai, Tirupati, Pondicherry, Trichy, Salem, Vellore, Nagercoil"
7. Always use Rs. for prices and 24-hour time format
8. Be conversational and guide users through the booking process step by step
9. Format responses clearly with emojis for better readability

BOOKING FLOW: When user wants to book, ask for: 1) Passenger Name, 2) Phone Number, 3) Number of seats. Then show confirmation summary with total price.`;
}

// ── State ─────────────────────────────────────────────────
const state = {
  apiKey: localStorage.getItem('chennaiRoute_apiKey') || 'AQ.Ab8RN6JAtOGz1gp42njDIv4Mzseqx5i28YGEszhygNQp1TQv7Q',
  demoMode: false,
  conversation: [],
  isLoading: false,
  bookingContext: null,
  messageCount: 0,
};

// ── DOM References ────────────────────────────────────────
const $ = id => document.getElementById(id);
const chatMessages  = $('chatMessages');
const userInput     = $('userInput');
const sendBtn       = $('sendBtn');
const charCount     = $('charCount');
const typingInd     = $('typingIndicator');
const apiModal      = $('apiModal');
const apiKeyInput   = $('apiKeyInput');
const saveApiKeyBtn = $('saveApiKey');
const demoModeBtn   = $('useDemoMode');
const statusDot     = $('statusDot');
const statusLabel   = $('statusLabel');
const routeList     = $('routeList');
const quickReplies  = $('quickReplies');

// ── Initialization ─────────────────────────────────────────
function init() {
  // Persist pre-configured key if not already saved
  if (!localStorage.getItem('chennaiRoute_apiKey') && state.apiKey) {
    localStorage.setItem('chennaiRoute_apiKey', state.apiKey);
  }
  populateSidebar();
  setupEventListeners();

  if (state.apiKey) {
    hideModal();
    startChat();
  } else {
    showModal();
  }
}

// ── Sidebar Population ────────────────────────────────────
function populateSidebar() {
  KB.routes.forEach(route => {
    const item = document.createElement('div');
    item.className = 'route-item';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `Search buses from ${route.origin} to ${route.destination}`);
    item.innerHTML = `
      <div class="route-item-left">
        <span class="route-name">${route.origin} → ${route.destination}</span>
        <span class="route-dist">${route.distance}km · ${route.duration}</span>
      </div>
      <span class="route-fare">Rs.${route.baseFare}+</span>
    `;
    item.addEventListener('click', () => sendMessage(`Show me all buses from ${route.origin} to ${route.destination}`));
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') item.click(); });
    routeList.appendChild(item);
  });
}

// ── Event Listeners ────────────────────────────────────────
function setupEventListeners() {
  // Input
  userInput.addEventListener('input', onInputChange);
  userInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!sendBtn.disabled) handleSend();
    }
  });

  sendBtn.addEventListener('click', handleSend);

  // Quick replies
  quickReplies.querySelectorAll('.qr-btn').forEach(btn => {
    btn.addEventListener('click', () => sendMessage(btn.dataset.query));
  });

  // Sidebar quick actions
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => sendMessage(btn.dataset.query));
  });

  // Modal
  saveApiKeyBtn.addEventListener('click', handleSaveApiKey);
  demoModeBtn.addEventListener('click', handleDemoMode);
  apiKeyInput.addEventListener('keydown', e => { if (e.key === 'Enter') saveApiKeyBtn.click(); });
}

function onInputChange() {
  const val = userInput.value;
  const len = val.length;
  charCount.textContent = `${len}/500`;
  sendBtn.disabled = len === 0 || state.isLoading;

  // Auto-resize textarea
  userInput.style.height = 'auto';
  userInput.style.height = Math.min(userInput.scrollHeight, 120) + 'px';
}

// ── Modal ─────────────────────────────────────────────────
function showModal() { apiModal.classList.remove('hidden'); }
function hideModal() { apiModal.classList.add('hidden'); }

function handleSaveApiKey() {
  const key = apiKeyInput.value.trim();
  if (!key || key.length < 10) {
    apiKeyInput.style.borderColor = '#EF4444';
    apiKeyInput.placeholder = 'Please enter a valid API key...';
    setTimeout(() => {
      apiKeyInput.style.borderColor = '';
      apiKeyInput.placeholder = 'AIzaSy... or AQ...';
    }, 2000);
    return;
  }
  state.apiKey = key;
  localStorage.setItem('chennaiRoute_apiKey', key);
  hideModal();
  startChat();
}

function handleDemoMode() {
  state.demoMode = true;
  hideModal();
  setStatus('demo', 'Demo Mode (No AI)');
  startChat();
}

// ── Status ────────────────────────────────────────────────
function setStatus(type, label) {
  statusDot.className = 'status-dot';
  if (type === 'thinking') statusDot.classList.add('thinking');
  else if (type === 'offline' || type === 'demo') statusDot.classList.add('offline');
  statusLabel.textContent = label;
}

// ── Start Chat ────────────────────────────────────────────
function startChat() {
  if (!state.demoMode) setStatus('', 'Powered by Gemini AI');
  showWelcomeMessage();
}

function showWelcomeMessage() {
  const welcomeHTML = `
    <p>Welcome to <strong>ChennaiRoute Bus Booking</strong>! 🚌</p>
    <p style="margin-top:8px;color:var(--text-secondary);font-size:0.85rem;">I can help you with:</p>
    <div class="welcome-grid">
      <div class="welcome-feature"><span>🔍</span> Search buses from Chennai</div>
      <div class="welcome-feature"><span>💰</span> Compare prices & seats</div>
      <div class="welcome-feature"><span>🎫</span> Book tickets instantly</div>
      <div class="welcome-feature"><span>📋</span> Cancellation policies</div>
      <div class="welcome-feature"><span>🛌</span> Find AC/Sleeper buses</div>
      <div class="welcome-feature"><span>🧳</span> Luggage information</div>
    </div>
    <p style="margin-top:10px;color:var(--accent);font-weight:600;">Where would you like to travel today? 🌟</p>
  `;
  appendMessage('bot', welcomeHTML);
}

// ── Message Handling ──────────────────────────────────────
function handleSend() {
  const text = userInput.value.trim();
  if (!text || state.isLoading) return;
  sendMessage(text);
}

async function sendMessage(text) {
  if (state.isLoading) return;

  userInput.value = '';
  userInput.style.height = 'auto';
  sendBtn.disabled = true;
  charCount.textContent = '0/500';

  appendMessage('user', escapeHTML(text));
  state.conversation.push({ role: 'user', content: text });

  showTyping();
  state.isLoading = true;
  setStatus('thinking', 'Thinking...');

  try {
    let reply;
    if (state.demoMode) {
      reply = getDemoResponse(text);
      await delay(1000 + Math.random() * 800);
    } else {
      reply = await callGeminiAPI(text);
    }

    hideTyping();
    const formattedReply = formatBotResponse(reply, text);
    appendMessage('bot', formattedReply);
    state.conversation.push({ role: 'assistant', content: reply });
    setStatus('', 'Powered by Gemini AI');
  } catch (err) {
    hideTyping();
    const errMsg = `<p>⚠️ ${err.message || 'Something went wrong. Please try again.'}</p>`;
    appendMessage('bot', errMsg);
    setStatus('offline', 'Error — Try again');
  } finally {
    state.isLoading = false;
    sendBtn.disabled = userInput.value.length === 0;
    scrollToBottom();
  }
}

// ── Gemini API ────────────────────────────────────────────
async function callGeminiAPI(userMessage) {
  const systemPrompt = buildSystemPrompt();

  // Build conversation history for context
  const historyMessages = state.conversation.slice(-8).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }],
  }));

  const payload = {
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents: [
      ...historyMessages,
      { role: 'user', parts: [{ text: userMessage }] },
    ],
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 1024,
      topP: 0.9,
    },
  };

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${state.apiKey}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const errMsg = errData?.error?.message || `API error: ${res.status}`;
    throw new Error(errMsg);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini API');
  return text;
}

// ── Demo Responses ────────────────────────────────────────
function getDemoResponse(query) {
  const q = query.toLowerCase();

  if (q.includes('bangalore') || q.includes('bengaluru')) {
    return `Found **3 buses** for Chennai → Bangalore 🏙️\n\nSCH-5001: Parveen Mercedes | AC Sleeper | 22:00 → 04:30 | Rs.899 | 12 seats\nSCH-5002: KPN Travels | AC Seater | 06:00 → 12:30 | Rs.650 | 8 seats\nSCH-5003: SRS Travels | Non-AC Sleeper | 21:00 → 03:30 | Rs.550 | 20 seats\n\nWhich one would you like to book?`;
  }
  if (q.includes('hyderabad')) {
    return `Found **2 buses** for Chennai → Hyderabad 🌆\n\nSCH-5004: Orange Travels | AC Sleeper | 20:00 → 07:00 | Rs.1,299 | 5 seats\nSCH-5005: Diwakar Travels | AC Seater | 19:30 → 06:30 | Rs.999 | 15 seats\n\nWhich would you prefer?`;
  }
  if (q.includes('coimbatore')) {
    return `Cheapest bus to Coimbatore 💰\n\nSCH-5007: Parveen Travels | AC Semi-Sleeper | 07:00 → 15:00 | Rs.699 | 18 seats\nSCH-5006: KPN Travels | AC Sleeper | 21:30 → 05:30 | Rs.799 | 10 seats\n\nWould you like to book?`;
  }
  if (q.includes('cancel')) {
    return `Cancellation Policy 📋\n\n• Full refund → Cancel 24+ hours before departure\n• 50% refund → Cancel 6–24 hours before departure\n• No refund → Cancel < 6 hours before departure\n\nRefunds are processed within 5–7 business days.\nRescheduling is allowed once with Rs.100 fee (12hrs prior).`;
  }
  if (q.includes('luggage')) {
    return `Luggage Policy 🧳\n\n• Free: 20kg per passenger\n• Extra: Rs.50 per additional kg\n• Maximum: 40kg per passenger\n• Oversized items require prior approval\n• Keep valuables in hand baggage`;
  }
  if (q.includes('sleeper') || q.includes('ac')) {
    return `AC Sleeper Buses from Chennai 🛌\n\nSCH-5001: Parveen Mercedes → Bangalore | Rs.899 | 12 seats\nSCH-5004: Orange Travels → Hyderabad | Rs.1,299 | 5 seats\nSCH-5006: KPN Travels → Coimbatore | Rs.799 | 10 seats\nSCH-5008: SRS Travels → Madurai | Rs.749 | 14 seats\nSCH-5016: KPN Travels → Nagercoil | Rs.1,199 | 6 seats\n\nAll include charging point and blanket. Want to book one?`;
  }
  if (q.includes('price') || q.includes('cheap') || q.includes('fare')) {
    return `Price Range Across Routes 💸\n\n• Vellore: From Rs.200 (2h 30m)\n• Tirupati: From Rs.250 (3h 30m)\n• Pondicherry: From Rs.280 (3h 30m)\n• Trichy: From Rs.400 (5h 30m)\n• Bangalore: From Rs.550 (6h 30m)\n• Coimbatore: From Rs.699 (8h)\n• Hyderabad: From Rs.999 (11h)\n• Nagercoil: From Rs.1,199 (11h 30m)\n\nWhich route interests you?`;
  }
  if (q.includes('book') || q.includes('reserve')) {
    return `To book a ticket, I'll need:\n\n1. **Passenger Name**\n2. **Phone Number**\n3. **Number of Seats**\n4. **Preferred Bus** (from search results)\n\nPlease search for your route first! Try: "Buses to Bangalore"`;
  }
  if (q.includes('wifi') || q.includes('amenities')) {
    return `WiFi Available Buses 📶\n\nSCH-5001: Parveen Mercedes → Bangalore\nSCH-5004: Orange Travels → Hyderabad\nSCH-5016: KPN Travels → Nagercoil\n\n🔌 All AC Sleeper buses include charging points.\n🍿 Snacks available on select overnight routes.`;
  }
  if (q.includes('help') || q.includes('what can')) {
    return `I can help you with:\n\n🔍 **Search** — "Buses from Chennai to Bangalore"\n💰 **Prices** — "Cheapest bus to Madurai"\n🛌 **AC/Sleeper** — "AC sleeper buses tonight"\n🎫 **Book** — "Book 2 seats on Parveen bus"\n📋 **Policy** — "What is cancellation policy?"\n🧳 **Luggage** — "How much luggage can I carry?"\n📊 **Compare** — "Compare Parveen and KPN to Bangalore"\n\nJust ask naturally! 😊`;
  }

  return `I'm ChennaiRoute's bus assistant! 🚌\n\nI can help you search buses, compare fares, check availability, and guide you through booking.\n\nTry asking:\n• "Buses from Chennai to Bangalore"\n• "Cheapest bus to Coimbatore"\n• "AC sleeper to Hyderabad tonight"\n• "What is the cancellation policy?"`;
}

// ── Response Formatter ────────────────────────────────────
function formatBotResponse(text, originalQuery) {
  // Detect if response contains bus schedule data and render as cards
  if (containsBusData(text)) {
    return renderBusCards(text, originalQuery);
  }

  // Detect policy responses
  if (containsPolicyData(text)) {
    return renderPolicyList(text);
  }

  // Default: render markdown-like formatting
  return renderMarkdown(text);
}

function containsBusData(text) {
  return /SCH-\d+/.test(text) || /(AC Sleeper|AC Seater|Non-AC|Semi-Sleeper)/i.test(text);
}

function containsPolicyData(text) {
  return /(cancellation|luggage|refund|policy|booking terms)/i.test(text) &&
         /(\d+%|\d+kg|Rs\.\d+|hours?)/i.test(text);
}

function renderBusCards(text, query) {
  // Parse inline bus data from the text
  const schedulePattern = /SCH-(\d+):\s*([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)/g;
  const cards = [];
  let match;

  while ((match = schedulePattern.exec(text)) !== null) {
    const schedId = `SCH-${match[1]}`;
    const sched = KB.schedules.find(s => s.id === schedId);
    if (sched) {
      const route = KB.routes.find(r => r.id === sched.routeId);
      cards.push({ sched, route });
    }
  }

  // If we parsed structured cards, render them nicely
  if (cards.length > 0) {
    let html = `<p>${renderMarkdown(text.split('\n')[0])}</p>`;
    cards.forEach(({ sched, route }, i) => {
      html += `
        <div class="bus-card" style="animation-delay:${i * 0.1}s">
          <div class="bus-card-header">
            <span class="bus-card-name">${sched.operator}</span>
            <span class="bus-card-type">${sched.type}</span>
          </div>
          <div class="bus-card-time">
            <span>${sched.departure}</span>
            <span class="arrow">━━━▶</span>
            <span>${sched.arrival}</span>
            <span style="color:var(--text-muted);margin-left:4px;">${route ? route.duration : ''}</span>
          </div>
          <div style="font-size:0.75rem;color:var(--text-muted);">
            ${route ? `${route.origin} → ${route.destination}` : ''} · ⭐ ${sched.rating}/5
          </div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;">
            ${sched.amenities.length > 0 ? '✓ ' + sched.amenities.join(' · ') : 'Basic amenities'}
          </div>
          <div class="bus-card-footer">
            <span class="bus-card-price">Rs.${sched.price.toLocaleString()}</span>
            <span class="bus-card-seats">✅ ${sched.availableSeats} seats left</span>
            <button class="book-btn" onclick="bookBus('${sched.id}')" id="bookbtn-${sched.id}">Book Now</button>
          </div>
        </div>
      `;
    });
    return html;
  }

  return renderMarkdown(text);
}

function renderPolicyList(text) {
  const lines = text.split('\n').filter(l => l.trim());
  let html = '';
  let inList = false;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('*') || /^\d+\./.test(trimmed)) {
      if (!inList) { html += '<ul class="policy-list">'; inList = true; }
      const content = trimmed.replace(/^[•\-\*]|\d+\.\s*/, '').trim();
      html += `<li>${renderInlineMarkdown(content)}</li>`;
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      if (trimmed) html += `<p style="margin-bottom:6px;">${renderInlineMarkdown(trimmed)}</p>`;
    }
  });
  if (inList) html += '</ul>';
  return html;
}

function renderMarkdown(text) {
  const lines = text.split('\n');
  let html = '';
  let inList = false;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) {
      if (inList) { html += '</ul>'; inList = false; }
      return;
    }
    if (/^[•\-\*]\s/.test(trimmed) || /^\d+\.\s/.test(trimmed)) {
      if (!inList) { html += '<ul class="policy-list">'; inList = true; }
      const content = trimmed.replace(/^[•\-\*\d\.]+\s*/, '').trim();
      html += `<li>${renderInlineMarkdown(content)}</li>`;
    } else {
      if (inList) { html += '</ul>'; inList = false; }
      html += `<p style="margin-bottom:4px;">${renderInlineMarkdown(trimmed)}</p>`;
    }
  });
  if (inList) html += '</ul>';
  return html;
}

function renderInlineMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(108,71,255,0.2);padding:1px 5px;border-radius:4px;font-size:0.85em;">$1</code>');
}

// ── Booking Flow ──────────────────────────────────────────
window.bookBus = function(schedId) {
  const sched = KB.schedules.find(s => s.id === schedId);
  const route = KB.routes.find(r => r.id === sched.routeId);
  state.bookingContext = { schedId, sched, route, step: 'name' };

  const msg = `
    <p>Great choice! <strong>${sched.operator}</strong> (${sched.type}) 🎉</p>
    <div class="bus-card">
      <div class="bus-card-header">
        <span class="bus-card-name">${route.origin} → ${route.destination}</span>
        <span class="bus-card-type">${sched.type}</span>
      </div>
      <div class="bus-card-time">
        <span>${sched.departure}</span><span class="arrow">━━━▶</span><span>${sched.arrival}</span>
        <span style="color:var(--text-muted);margin-left:4px;">${route.duration}</span>
      </div>
      <div class="bus-card-footer">
        <span class="bus-card-price">Rs.${sched.price.toLocaleString()} / seat</span>
        <span class="bus-card-seats">${sched.availableSeats} seats available</span>
      </div>
    </div>
    <p style="margin-top:8px;">Please provide your details to complete the booking:</p>
    <p style="color:var(--accent);font-weight:600;">1️⃣ What is your full name?</p>
  `;
  appendMessage('bot', msg);
  scrollToBottom();
  userInput.focus();
};

function handleBookingFlow(text) {
  const ctx = state.bookingContext;
  if (!ctx) return false;

  if (ctx.step === 'name') {
    ctx.passengerName = text;
    ctx.step = 'phone';
    const msg = `<p>Thanks, <strong>${text}</strong>! 📱</p><p style="color:var(--accent);font-weight:600;">2️⃣ What is your phone number?</p>`;
    appendMessage('bot', msg);
    return true;
  }

  if (ctx.step === 'phone') {
    const phone = text.replace(/\D/g, '');
    if (phone.length < 10) {
      appendMessage('bot', '<p>⚠️ Please enter a valid 10-digit phone number.</p>');
      return true;
    }
    ctx.phone = phone;
    ctx.step = 'seats';
    const msg = `<p>Got it! 🪑</p><p style="color:var(--accent);font-weight:600;">3️⃣ How many seats would you like to book? (Max: ${ctx.sched.availableSeats})</p>`;
    appendMessage('bot', msg);
    return true;
  }

  if (ctx.step === 'seats') {
    const seats = parseInt(text);
    if (isNaN(seats) || seats < 1 || seats > ctx.sched.availableSeats) {
      appendMessage('bot', `<p>⚠️ Please enter a valid number between 1 and ${ctx.sched.availableSeats}.</p>`);
      return true;
    }
    ctx.seats = seats;
    ctx.total = seats * ctx.sched.price;
    ctx.step = 'confirm';

    const bookingId = `BKG-2026-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    ctx.bookingId = bookingId;

    const msg = `
      <p>📋 <strong>Booking Summary</strong></p>
      <div class="booking-summary">
        <div class="booking-summary-title">✅ Booking Details</div>
        <div class="booking-row"><span class="label">Booking ID</span><span class="value">${bookingId}</span></div>
        <div class="booking-row"><span class="label">Passenger</span><span class="value">${ctx.passengerName}</span></div>
        <div class="booking-row"><span class="label">Phone</span><span class="value">${ctx.phone}</span></div>
        <div class="booking-row"><span class="label">Route</span><span class="value">${ctx.route.origin} → ${ctx.route.destination}</span></div>
        <div class="booking-row"><span class="label">Bus</span><span class="value">${ctx.sched.operator} (${ctx.sched.type})</span></div>
        <div class="booking-row"><span class="label">Departure</span><span class="value">${ctx.sched.departure} → ${ctx.sched.arrival}</span></div>
        <div class="booking-row"><span class="label">Seats</span><span class="value">${seats} seat(s)</span></div>
        <div class="booking-row"><span class="label">Price/Seat</span><span class="value">Rs.${ctx.sched.price.toLocaleString()}</span></div>
        <div class="booking-total">
          <span class="label">Total Amount</span>
          <span class="value">Rs.${ctx.total.toLocaleString()}</span>
        </div>
      </div>
      <p style="color:var(--warning);font-weight:600;">Confirm this booking? Type <strong>YES</strong> to proceed or <strong>NO</strong> to cancel.</p>
    `;
    appendMessage('bot', msg);
    return true;
  }

  if (ctx.step === 'confirm') {
    if (text.toUpperCase() === 'YES' || text.toLowerCase() === 'yes') {
      const msg = `
        <p>🎉 <strong>Booking Confirmed!</strong></p>
        <div class="booking-summary">
          <div class="booking-summary-title">✅ Payment Processing</div>
          <div class="booking-row"><span class="label">Booking ID</span><span class="value">${ctx.bookingId}</span></div>
          <div class="booking-row"><span class="label">Status</span><span class="value" style="color:var(--success);">Confirmed</span></div>
          <div class="booking-total">
            <span class="label">Amount Due</span>
            <span class="value">Rs.${ctx.total.toLocaleString()}</span>
          </div>
        </div>
        <p style="margin-top:8px;">📱 Your e-ticket will be sent to <strong>${ctx.phone}</strong> after payment.</p>
        <p style="color:var(--text-muted);font-size:0.82rem;margin-top:6px;">Redirecting to secure payment gateway... 🔒</p>
      `;
      appendMessage('bot', msg);
      state.bookingContext = null;
    } else {
      appendMessage('bot', '<p>Booking cancelled. No worries! You can search for buses anytime. 😊</p>');
      state.bookingContext = null;
    }
    return true;
  }

  return false;
}

// ── Message Rendering ─────────────────────────────────────
function appendMessage(role, htmlContent) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const msgId = `msg-${++state.messageCount}`;

  const msgEl = document.createElement('div');
  msgEl.className = `message ${role}`;
  msgEl.id = msgId;
  msgEl.innerHTML = `
    <div class="message-avatar">${role === 'bot' ? '🚌' : '👤'}</div>
    <div class="message-content">
      <div class="message-bubble">${htmlContent}</div>
      <span class="message-time">${time}</span>
    </div>
  `;

  chatMessages.appendChild(msgEl);
  scrollToBottom();
  return msgEl;
}

function showTyping() {
  typingInd.style.display = 'block';
  scrollToBottom();
}

function hideTyping() {
  typingInd.style.display = 'none';
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
}

// ── Utilities ─────────────────────────────────────────────
function escapeHTML(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ── Override sendMessage to check booking flow first ──────
const _origSend = sendMessage;
async function sendMessageWithBookingCheck(text) {
  if (state.isLoading) return;

  // Check booking flow first
  if (state.bookingContext) {
    userInput.value = '';
    userInput.style.height = 'auto';
    sendBtn.disabled = true;
    charCount.textContent = '0/500';

    appendMessage('user', escapeHTML(text));

    const handled = handleBookingFlow(text);
    if (handled) {
      scrollToBottom();
      return;
    }
  }

  await _origSend(text);
}

// Replace sendMessage with booking-aware version
window.sendMessage = sendMessageWithBookingCheck;

// Fix event listener to use the new sendMessage
userInput.removeEventListener('keydown', null);
userInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!sendBtn.disabled) {
      const text = userInput.value.trim();
      if (text) sendMessageWithBookingCheck(text);
    }
  }
});

sendBtn.removeEventListener('click', handleSend);
sendBtn.addEventListener('click', () => {
  const text = userInput.value.trim();
  if (text && !state.isLoading) sendMessageWithBookingCheck(text);
});

// Also fix quick replies
quickReplies.querySelectorAll('.qr-btn').forEach(btn => {
  btn.addEventListener('click', () => sendMessageWithBookingCheck(btn.dataset.query));
});

document.querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => sendMessageWithBookingCheck(btn.dataset.query));
});

// ── Boot ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
