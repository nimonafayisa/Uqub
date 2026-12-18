ONLINE UQUB — TELEGRAM ONLY

Faayiloota:
index.html, homepage.html, admin-ticket.html, ticket-status.html,
style.css, script.js, config.js, worker.js.

1. Telegram Bot:
- Telegram irratti @BotFather bani; /newbot ergi; Bot Token argadhu.
- Bot kee Telegram Group keessa galchi; akka ergaa barreessu hayyami.
- CHAT_ID group kee argadhu (getUpdates irratti bot kee group keessatti ergaa ergi).

2. Cloudflare Worker:
- Cloudflare Dashboard > Workers & Pages > Create Worker.
- worker.js guutuu paste godhi; Deploy.
- Settings > Variables and Secrets keessatti Secret variables kana dabali:
  BOT_TOKEN = @BotFather irraa argatte
  CHAT_ID = Telegram Group ID
  ADMIN_PIN = PIN admin kee lakkoofsa 6
  AUTH_SECRET = jecha icciitii dheeraa fi tilmaamuun hin danda'amne

3. config.js:
- WORKER_URL keessatti URL Worker kee galchi (https://...workers.dev).

4. Hosting:
- index.html, homepage.html, admin-ticket.html, ticket-status.html,
  style.css, script.js, config.js static hosting irratti upload godhi.
- worker.js Cloudflare Worker keessatti qofa deploy godhi.

BARBAACHISAA:
- PHP/MySQL/database hin jiru; ticket data browser/localStorage keessatti hin kuufamu.
- Ticket create, assignment, edit fi admin message Telegram Group irratti ergaa ta'anii kuufamu.
- Website Telegram irraa ticket history hin dubbisu; duplicate assignment ofumaan hin ittisu.
  Ticket duraan ramadame Telegram Group keessatti barbaadi/mirkaneeffadhu.
- Bot Token HTML/JavaScript keessa hin kaa'in; Worker Secret keessatti qofa kaa'i.
- Admin PIN Worker irratti mirkanaa'a; token session sa'aatii 8 booda dhuma.
- Telegram group private godhi; namoota amanamoo qofa itti dabali.
