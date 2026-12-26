// Room to Grow: one screen of a hotel. Drawing only: the rules are elsewhere, and U is what ui.js lends it
TABS.rooms = U => ({ html: h => `${U.sec('house', 'Rooms', `${h.rooms}`)}<p class="soft">Every room here is a standard king.</p>`, act: {} });
