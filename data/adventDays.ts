import type { DayData, CheckResult } from '@/components/advent/DayPage';

function ok(msg: string): CheckResult { return { ok: true, msg }; }
function fail(msg: string): CheckResult { return { ok: false, msg }; }
function cs(doc: Document, el: Element) { return doc.defaultView!.getComputedStyle(el); }

function getRules(doc: Document): CSSStyleRule[] {
  const rules: CSSStyleRule[] = [];
  try {
    for (const sheet of doc.styleSheets) {
      for (const rule of sheet.cssRules) {
        if (rule.type === 1) rules.push(rule as CSSStyleRule);
        if (rule.type === 4) {
          for (const r of (rule as CSSMediaRule).cssRules)
            if (r.type === 1) rules.push(r as CSSStyleRule);
        }
      }
    }
  } catch { /* cross-origin fallback */ }
  return rules;
}

function hasMedia(doc: Document): boolean {
  try {
    for (const sheet of doc.styleSheets)
      for (const rule of sheet.cssRules)
        if (rule.type === 4) return true;
  } catch {}
  return false;
}

// ─── Official solutions ────────────────────────────────────────────────────

const S01 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
</head>
<body>
  <h1>Merry Christmas, Sam! 🎄</h1>
  <p>I <strong>made</strong> this card just for you.</p>
  <ul>
    <li>Lots of snow 🌨️</li>
    <li>Hot chocolate ☕</li>
    <li>A brand new game 🎮</li>
  </ul>
</body>
</html>`;

const S02 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree"></div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
  </div>
</body>
</html>`;

const S03 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree"></div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>
</body>
</html>`;

const S04 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <style>
    body {
      background: #0b1230;
      color: white;
    }
    h1 {
      color: #ffd700;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree"></div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>
</body>
</html>`;

const S05 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body {
      background: #0b1230;
      color: white;
      font-family: 'Fredoka', sans-serif;
    }
    h1 {
      color: #ffd700;
      font-size: 30px;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree"></div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>
</body>
</html>`;

const S06 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body {
      background: #0b1230;
      color: white;
      font-family: 'Fredoka', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    h1 {
      color: #ffd700;
      font-size: 30px;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree"></div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>
</body>
</html>`;

const S07 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body {
      background: #0b1230;
      color: white;
      font-family: 'Fredoka', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    h1 {
      color: #ffd700;
      font-size: 30px;
    }
    .card {
      width: 340px;
      padding: 24px;
      border-radius: 24px;
      border: 2px solid #ffffff33;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree"></div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>
</body>
</html>`;

const S08 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body {
      background: #0b1230;
      color: white;
      font-family: 'Fredoka', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    h1 { color: #ffd700; font-size: 30px; }
    .card {
      width: 340px;
      padding: 24px;
      border-radius: 24px;
      border: 2px solid #ffffff33;
      text-align: center;
    }
    .tree { position: relative; width: 200px; height: 230px; margin: 12px auto 0; }
    .layer {
      position: absolute;
      left: 0;
      width: 200px;
      background: #2f8f46;
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
    }
    .top    { top: 30px;  height: 80px;  transform: scale(0.6); }
    .middle { top: 70px;  height: 90px;  transform: scale(0.8); }
    .bottom { top: 115px; height: 95px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree">
      <div class="layer bottom"></div>
      <div class="layer middle"></div>
      <div class="layer top"></div>
    </div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>
</body>
</html>`;

const S09 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
    body {
      background: #0b1230;
      color: white;
      font-family: 'Fredoka', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    h1 { color: #ffd700; font-size: 30px; }
    .card { width: 340px; padding: 24px; border-radius: 24px; border: 2px solid #ffffff33; text-align: center; }
    .tree { position: relative; width: 200px; height: 230px; margin: 12px auto 0; }
    .layer { position: absolute; left: 0; width: 200px; background: #2f8f46;
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%); }
    .top    { top: 30px;  height: 80px;  transform: scale(0.6); }
    .middle { top: 70px;  height: 90px;  transform: scale(0.8); }
    .bottom { top: 115px; height: 95px; }
    .trunk { position: absolute; bottom: 0; left: 88px; width: 24px; height: 24px; background: #6b3f22; }
    .star  { position: absolute; top: 0; left: 76px;
      font-size: 40px; background: none; border: none; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree">
      <div class="layer bottom"></div>
      <div class="layer middle"></div>
      <div class="layer top"></div>
      <div class="trunk"></div>
      <button class="star" id="star">⭐</button>
    </div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>
</body>
</html>`;

const LIGHTS_HTML = `      <div class="light" style="top:95px;  left:92px;"></div>
      <div class="light" style="top:125px; left:72px;"></div>
      <div class="light" style="top:130px; left:118px;"></div>
      <div class="light" style="top:165px; left:50px;"></div>
      <div class="light" style="top:170px; left:98px;"></div>
      <div class="light" style="top:160px; left:140px;"></div>
      <div class="light" style="top:192px; left:30px;"></div>
      <div class="light" style="top:195px; left:160px;"></div>`;

const CSS_BASE_D10 = `    body {
      background: #0b1230;
      color: white;
      font-family: 'Fredoka', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
    }
    h1 { color: #ffd700; font-size: 30px; }
    .card { width: 340px; padding: 24px; border-radius: 24px; border: 2px solid #ffffff33; text-align: center; }
    .tree { position: relative; width: 200px; height: 230px; margin: 12px auto 0; }
    .layer { position: absolute; left: 0; width: 200px; background: #2f8f46;
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%); }
    .top    { top: 30px;  height: 80px;  transform: scale(0.6); }
    .middle { top: 70px;  height: 90px;  transform: scale(0.8); }
    .bottom { top: 115px; height: 95px; }
    .trunk { position: absolute; bottom: 0; left: 88px; width: 24px; height: 24px; background: #6b3f22; }
    .star  { position: absolute; top: 0; left: 76px;
      font-size: 40px; background: none; border: none; cursor: pointer; }`;

const BODY_D10 = `  <div class="card">
    <h1>Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree">
      <div class="layer bottom"></div>
      <div class="layer middle"></div>
      <div class="layer top"></div>
      <div class="trunk"></div>
      <button class="star" id="star">⭐</button>
${LIGHTS_HTML}
    </div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>`;

const S10 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_BASE_D10}
    .light { position: absolute; width: 12px; height: 12px; border-radius: 50%;
      background: gold; box-shadow: 0 0 10px gold; }
  </style>
</head>
<body>
${BODY_D10}
</body>
</html>`;

const S11 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_BASE_D10}
    .light { position: absolute; width: 12px; height: 12px; border-radius: 50%;
      background: gold; box-shadow: 0 0 10px gold; animation: blink 1.2s infinite; }
    .light:nth-child(even) { animation-delay: 0.6s; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
  </style>
</head>
<body>
${BODY_D10}
</body>
</html>`;

const S12 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_BASE_D10}
    .light { position: absolute; width: 12px; height: 12px; border-radius: 50%;
      background: gold; box-shadow: 0 0 10px gold; animation: blink 1.2s infinite; }
    .light:nth-child(even) { animation-delay: 0.6s; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
    input, #santaButton {
      font-family: inherit; font-size: 16px;
      padding: 10px 14px; border-radius: 12px; border: none;
    }
    #santaButton { background: #d6372f; color: white; cursor: pointer; margin-top: 12px; }
    #santaButton:hover { background: #b82a23; }
    #santaSays { min-height: 24px; margin-top: 12px; color: #ffe27a; }
  </style>
</head>
<body>
${BODY_D10}
</body>
</html>`;

const CSS_D13_BODY = `    body {
      margin: 0;
      min-height: 100vh;
      background: linear-gradient(#050a1f, #101a45);
      color: white;
      font-family: 'Fredoka', sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
    }`;

const CSS_AFTER_D13 = `    h1 { font-size: 30px; text-shadow: 0 0 16px rgba(255,215,0,0.6); }
    .card { width: 340px; padding: 24px; border-radius: 24px;
      border: 2px solid rgba(255,255,255,0.15); text-align: center; }
    .tree { position: relative; width: 200px; height: 230px; margin: 12px auto 0; }
    .layer { position: absolute; left: 0; width: 200px; background: #2f8f46;
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%); }
    .top    { top: 30px;  height: 80px;  transform: scale(0.6); }
    .middle { top: 70px;  height: 90px;  transform: scale(0.8); }
    .bottom { top: 115px; height: 95px; }
    .trunk { position: absolute; bottom: 0; left: 88px; width: 24px; height: 24px; background: #6b3f22; }
    .star  { position: absolute; top: 0; left: 76px;
      font-size: 40px; background: none; border: none; cursor: pointer; filter: grayscale(1); }
    .light { position: absolute; width: 12px; height: 12px; border-radius: 50%;
      background: gold; box-shadow: 0 0 10px gold; animation: blink 1.2s infinite; }
    .light:nth-child(even) { animation-delay: 0.6s; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
    input, #santaButton {
      font-family: inherit; font-size: 16px;
      padding: 10px 14px; border-radius: 12px; border: none;
    }
    #santaButton { background: #d6372f; color: white; cursor: pointer; margin-top: 12px; }
    #santaButton:hover { background: #b82a23; }
    #santaSays { min-height: 24px; margin-top: 12px; color: #ffe27a; }`;

const S13 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
  </style>
</head>
<body>
${BODY_D10}
</body>
</html>`;

const S14 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
    @media (max-width: 400px) {
      .card { width: 90%; }
      h1 { font-size: 24px; }
    }
  </style>
</head>
<body>
${BODY_D10}
</body>
</html>`;

const BODY_D15 = `  <div class="card">
    <h1 id="title">Merry Christmas, Sam! 🎄</h1>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree">
      <div class="layer bottom"></div>
      <div class="layer middle"></div>
      <div class="layer top"></div>
      <div class="trunk"></div>
      <button class="star" id="star">⭐</button>
${LIGHTS_HTML}
    </div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>`;

const S15 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D15}
  <script>
    let friendName = "Sam";
    document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";
  </script>
</body>
</html>`;

const CSS_STAR_ON = `    .star.on { filter: none; text-shadow: 0 0 20px gold; }`;

const S16 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
${CSS_STAR_ON}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D15}
  <script>
    let friendName = "Sam";
    document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });
  </script>
</body>
</html>`;

const BODY_D17 = `  <div class="card">
    <h1 id="title">Merry Christmas, Sam! 🎄</h1>
    <p id="greeting">Hello!</p>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree">
      <div class="layer bottom"></div>
      <div class="layer middle"></div>
      <div class="layer top"></div>
      <div class="trunk"></div>
      <button class="star" id="star">⭐</button>
${LIGHTS_HTML}
    </div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <input id="nameBox" placeholder="Your friend's name">
    <button id="santaButton">Ask Santa 🎅</button>
    <p id="santaSays"></p>
  </div>`;

const S17 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
${CSS_STAR_ON}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D17}
  <script>
    let friendName = "Sam";
    document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });

    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    if (hour < 12) {
      greeting.textContent = "Good morning! ☀️";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! 🌤️";
    } else {
      greeting.textContent = "Good evening! 🌙";
    }
  </script>
</body>
</html>`;

const CSS_SNOW = `    .snow { position: fixed; top: -20px; color: white; opacity: 0.8;
      animation: fall linear infinite; }
    @keyframes fall { to { transform: translateY(110vh); } }`;

const S18 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
${CSS_STAR_ON}
${CSS_SNOW}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D17}
  <script>
    let friendName = "Sam";
    document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });

    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    if (hour < 12) {
      greeting.textContent = "Good morning! ☀️";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! 🌤️";
    } else {
      greeting.textContent = "Good evening! 🌙";
    }

    for (let i = 0; i < 40; i++) {
      let flake = document.createElement("div");
      flake.className = "snow";
      flake.textContent = "❄";
      document.body.appendChild(flake);
    }
  </script>
</body>
</html>`;

const S19 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
${CSS_STAR_ON}
${CSS_SNOW}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D17}
  <script>
    let friendName = "Sam";
    document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });

    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    if (hour < 12) {
      greeting.textContent = "Good morning! ☀️";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! 🌤️";
    } else {
      greeting.textContent = "Good evening! 🌙";
    }

    for (let i = 0; i < 40; i++) {
      let flake = document.createElement("div");
      flake.className = "snow";
      flake.textContent = "❄";
      flake.style.left = Math.random() * 100 + "vw";
      flake.style.fontSize = 8 + Math.random() * 14 + "px";
      flake.style.animationDuration = 5 + Math.random() * 8 + "s";
      flake.style.animationDelay = -Math.random() * 10 + "s";
      document.body.appendChild(flake);
    }
  </script>
</body>
</html>`;

const S20 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
${CSS_STAR_ON}
${CSS_SNOW}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D17}
  <script>
    let friendName = "Sam";
    let santaMessages = [
      "Ho ho ho! 🎅",
      "You're on the nice list! ✅",
      "The reindeer say hi 🦌",
      "Don't forget the cookies 🍪",
      "Have a wonderful Christmas! ✨"
    ];

    document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });

    document.getElementById("santaButton").addEventListener("click", function () {
      let pick = Math.floor(Math.random() * santaMessages.length);
      document.getElementById("santaSays").textContent = santaMessages[pick];
    });

    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    if (hour < 12) {
      greeting.textContent = "Good morning! ☀️";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! 🌤️";
    } else {
      greeting.textContent = "Good evening! 🌙";
    }

    for (let i = 0; i < 40; i++) {
      let flake = document.createElement("div");
      flake.className = "snow";
      flake.textContent = "❄";
      flake.style.left = Math.random() * 100 + "vw";
      flake.style.fontSize = 8 + Math.random() * 14 + "px";
      flake.style.animationDuration = 5 + Math.random() * 8 + "s";
      flake.style.animationDelay = -Math.random() * 10 + "s";
      document.body.appendChild(flake);
    }
  </script>
</body>
</html>`;

const S21 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
${CSS_STAR_ON}
${CSS_SNOW}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D17}
  <script>
    let friendName = "Sam";
    let santaMessages = [
      "Ho ho ho! 🎅",
      "You're on the nice list! ✅",
      "The reindeer say hi 🦌",
      "Don't forget the cookies 🍪",
      "Have a wonderful Christmas! ✨"
    ];

    function showName() {
      document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";
    }

    function makeSnow() {
      for (let i = 0; i < 40; i++) {
        let flake = document.createElement("div");
        flake.className = "snow";
        flake.textContent = "❄";
        flake.style.left = Math.random() * 100 + "vw";
        flake.style.fontSize = 8 + Math.random() * 14 + "px";
        flake.style.animationDuration = 5 + Math.random() * 8 + "s";
        flake.style.animationDelay = -Math.random() * 10 + "s";
        document.body.appendChild(flake);
      }
    }

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });

    document.getElementById("santaButton").addEventListener("click", function () {
      let pick = Math.floor(Math.random() * santaMessages.length);
      document.getElementById("santaSays").textContent = santaMessages[pick];
    });

    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    if (hour < 12) {
      greeting.textContent = "Good morning! ☀️";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! 🌤️";
    } else {
      greeting.textContent = "Good evening! 🌙";
    }

    showName();
    makeSnow();
  </script>
</body>
</html>`;

const S22 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_AFTER_D13}
${CSS_STAR_ON}
${CSS_SNOW}
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }
  </style>
</head>
<body>
${BODY_D17}
  <script>
    let friendName = "Friend";
    let santaMessages = [
      "Ho ho ho! 🎅",
      "You're on the nice list! ✅",
      "The reindeer say hi 🦌",
      "Don't forget the cookies 🍪",
      "Have a wonderful Christmas! ✨"
    ];

    function showName() {
      document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";
    }

    function makeSnow() {
      for (let i = 0; i < 40; i++) {
        let flake = document.createElement("div");
        flake.className = "snow";
        flake.textContent = "❄";
        flake.style.left = Math.random() * 100 + "vw";
        flake.style.fontSize = 8 + Math.random() * 14 + "px";
        flake.style.animationDuration = 5 + Math.random() * 8 + "s";
        flake.style.animationDelay = -Math.random() * 10 + "s";
        document.body.appendChild(flake);
      }
    }

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });

    document.getElementById("santaButton").addEventListener("click", function () {
      let pick = Math.floor(Math.random() * santaMessages.length);
      document.getElementById("santaSays").textContent = santaMessages[pick];
    });

    document.getElementById("nameBox").addEventListener("input", function () {
      friendName = document.getElementById("nameBox").value || "Friend";
      showName();
    });

    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    if (hour < 12) {
      greeting.textContent = "Good morning! ☀️";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! 🌤️";
    } else {
      greeting.textContent = "Good evening! 🌙";
    }

    showName();
    makeSnow();
  </script>
</body>
</html>`;

const BODY_D23 = `  <div class="card">
    <h1 id="title">Merry Christmas, Friend! 🎄</h1>
    <p id="greeting">Hello!</p>
    <p>I <strong>made</strong> this card just for you.</p>
    <div class="tree">
      <div class="layer bottom"></div>
      <div class="layer middle"></div>
      <div class="layer top"></div>
      <div class="trunk"></div>
      <button class="star" id="star">⭐</button>
${LIGHTS_HTML}
    </div>
    <ul>
      <li>Lots of snow 🌨️</li>
      <li>Hot chocolate ☕</li>
      <li>A brand new game 🎮</li>
    </ul>
    <div class="controls">
      <input id="nameBox" placeholder="Your friend's name">
      <input id="colorBox" type="color" value="#ffd700" aria-label="Light color">
      <button class="santa" id="santaButton">Ask Santa 🎅</button>
    </div>
    <p id="santaSays"></p>
  </div>`;

const CSS_D23_BUTTONS = `    .controls { display: flex; gap: 8px; margin-top: 18px; flex-wrap: wrap; justify-content: center; }
    input, button.santa { font-family: inherit; font-size: 16px;
      padding: 10px 14px; border-radius: 12px; border: none; }
    input[type="color"] { width: 48px; height: 44px; padding: 4px; background: white; cursor: pointer; }
    button.santa { background: #d6372f; color: white; cursor: pointer; }
    button.santa:hover { background: #b82a23; }
    #santaSays { min-height: 24px; margin-top: 12px; color: #ffe27a; }`;

// Replace the simpler button styles in CSS_AFTER_D13 for the Day 23 solution
const CSS_D23_FULL = `    h1 { font-size: 30px; text-shadow: 0 0 16px rgba(255,215,0,0.6); }
    .card { width: 340px; padding: 24px; border-radius: 24px;
      border: 2px solid rgba(255,255,255,0.15); text-align: center; }
    .tree { position: relative; width: 200px; height: 230px; margin: 12px auto 0; }
    .layer { position: absolute; left: 0; width: 200px; background: #2f8f46;
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%); }
    .top    { top: 30px;  height: 80px;  transform: scale(0.6); }
    .middle { top: 70px;  height: 90px;  transform: scale(0.8); }
    .bottom { top: 115px; height: 95px; }
    .trunk { position: absolute; bottom: 0; left: 88px; width: 24px; height: 24px; background: #6b3f22; }
    .star  { position: absolute; top: 0; left: 76px;
      font-size: 40px; background: none; border: none; cursor: pointer; filter: grayscale(1); }
    .star.on { filter: none; text-shadow: 0 0 20px gold; }
    .light { position: absolute; width: 12px; height: 12px; border-radius: 50%;
      background: gold; box-shadow: 0 0 10px gold; animation: blink 1.2s infinite; }
    .light:nth-child(even) { animation-delay: 0.6s; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
    .controls { display: flex; gap: 8px; margin-top: 18px; flex-wrap: wrap; justify-content: center; }
    input, button.santa { font-family: inherit; font-size: 16px;
      padding: 10px 14px; border-radius: 12px; border: none; }
    input[type="color"] { width: 48px; height: 44px; padding: 4px; background: white; cursor: pointer; }
    button.santa { background: #d6372f; color: white; cursor: pointer; }
    button.santa:hover { background: #b82a23; }
    #santaSays { min-height: 24px; margin-top: 12px; color: #ffe27a; }
    .snow { position: fixed; top: -20px; color: white; opacity: 0.8; animation: fall linear infinite; }
    @keyframes fall { to { transform: translateY(110vh); } }
    @media (max-width: 400px) { .card { width: 90%; } h1 { font-size: 24px; } }`;

const S23 = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Christmas Card</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;600&display=swap" rel="stylesheet">
  <style>
${CSS_D13_BODY}
${CSS_D23_FULL}
  </style>
</head>
<body>
${BODY_D23}
  <script>
    let friendName = "Friend";
    let santaMessages = [
      "Ho ho ho! 🎅",
      "You're on the nice list! ✅",
      "The reindeer say hi 🦌",
      "Don't forget the cookies 🍪",
      "Have a wonderful Christmas! ✨"
    ];

    function showName() {
      document.getElementById("title").textContent = "Merry Christmas, " + friendName + "! 🎄";
    }

    function makeSnow() {
      for (let i = 0; i < 40; i++) {
        let flake = document.createElement("div");
        flake.className = "snow";
        flake.textContent = "❄";
        flake.style.left = Math.random() * 100 + "vw";
        flake.style.fontSize = 8 + Math.random() * 14 + "px";
        flake.style.animationDuration = 5 + Math.random() * 8 + "s";
        flake.style.animationDelay = -Math.random() * 10 + "s";
        document.body.appendChild(flake);
      }
    }

    document.getElementById("star").addEventListener("click", function () {
      document.getElementById("star").classList.toggle("on");
    });

    document.getElementById("santaButton").addEventListener("click", function () {
      let pick = Math.floor(Math.random() * santaMessages.length);
      document.getElementById("santaSays").textContent = santaMessages[pick];
    });

    document.getElementById("nameBox").addEventListener("input", function () {
      friendName = document.getElementById("nameBox").value || "Friend";
      showName();
    });

    document.getElementById("colorBox").addEventListener("input", function () {
      let color = document.getElementById("colorBox").value;
      let lights = document.querySelectorAll(".light");
      for (let i = 0; i < lights.length; i++) {
        lights[i].style.background = color;
        lights[i].style.boxShadow = "0 0 10px " + color;
      }
    });

    let hour = new Date().getHours();
    let greeting = document.getElementById("greeting");
    if (hour < 12) {
      greeting.textContent = "Good morning! ☀️";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! 🌤️";
    } else {
      greeting.textContent = "Good evening! 🌙";
    }

    showName();
    makeSnow();
  </script>
</body>
</html>`;

const SOLUTIONS = [S01,S02,S03,S04,S05,S06,S07,S08,S09,S10,S11,S12,S13,S14,S15,S16,S17,S18,S19,S20,S21,S22,S23,S23];

// ─── Check functions ───────────────────────────────────────────────────────

const CHECKS: Array<(doc: Document) => CheckResult> = [
  // Day 1
  (doc) => {
    const h1 = doc.querySelector('h1');
    if (!h1?.textContent?.trim()) return fail('Add an <h1> with your message.');
    if (!doc.querySelector('p')?.textContent?.trim()) return fail('Add a <p> with some text.');
    if (!doc.querySelector('p strong')) return fail('Put a word in <strong> inside a <p>.');
    if (doc.querySelectorAll('ul li').length < 3) return fail('Add at least 3 <li> items inside a <ul>.');
    return ok('Your card has a heading, message, bold word, and 3 wishes! 🎉');
  },
  // Day 2
  (doc) => {
    const card = doc.querySelector('.card');
    if (!card) return fail('Wrap everything in a <div class="card">.');
    if (!card.querySelector('h1')) return fail('The <h1> should be inside .card.');
    if (!card.querySelector('p')) return fail('The <p> should be inside .card.');
    if (!card.querySelector('ul')) return fail('The <ul> should be inside .card.');
    if (!card.querySelector('.tree')) return fail('Add a <div class="tree"> inside .card.');
    return ok('Your card has its structure! 🎉');
  },
  // Day 3
  (doc) => {
    const card = doc.querySelector('.card');
    if (!card) return fail('Wrap everything in a <div class="card">.');
    const nameBox = doc.getElementById('nameBox');
    if (!nameBox || nameBox.tagName !== 'INPUT') return fail('#nameBox should be an <input>.');
    const btn = doc.getElementById('santaButton');
    if (!btn || btn.tagName !== 'BUTTON') return fail('#santaButton should be a <button>.');
    if (!doc.getElementById('santaSays')) return fail('Add a <p id="santaSays"> to hold Santa\'s message.');
    if (!card.contains(nameBox) || !card.contains(btn)) return fail('The input and button should be inside .card.');
    return ok('HTML done! Your card is ready for CSS. 🎉');
  },
  // Day 4
  (doc) => {
    const style = cs(doc, doc.body);
    const bg = style.backgroundColor;
    const isWhite = bg === 'rgb(255, 255, 255)' || bg === 'rgba(0, 0, 0, 0)' || !bg;
    if (isWhite) return fail('Give body a background-color other than white.');
    if (style.color === 'rgb(0, 0, 0)' && style.color === bg) return fail('Make sure text is readable on your background.');
    const h1 = doc.querySelector('h1');
    if (!h1) return fail('The <h1> is missing.');
    const h1Rules = getRules(doc).filter(r => r.selectorText === 'h1' || r.selectorText?.includes('h1'));
    if (!h1Rules.some(r => r.style.color)) return fail('Set a color for your h1 in CSS.');
    return ok('Christmas colors! Your card looks festive. 🎄');
  },
  // Day 5
  (doc) => {
    const bodyStyle = cs(doc, doc.body);
    const ff = bodyStyle.fontFamily;
    if (!ff || ff.toLowerCase().includes('times') || ff === 'serif') {
      return fail('Set a custom font-family on body. Try a Google Font like Fredoka!');
    }
    const h1 = doc.querySelector('h1');
    const p = doc.querySelector('p');
    if (!h1 || !p) return fail('Make sure you have an <h1> and a <p>.');
    const h1Size = parseFloat(cs(doc, h1).fontSize);
    const pSize  = parseFloat(cs(doc, p).fontSize);
    if (h1Size <= pSize) return fail('Make the h1 font-size larger than the p font-size.');
    return ok('Great font choices! Your card has personality. 🎨');
  },
  // Day 6
  (doc) => {
    const card = doc.querySelector('.card') as HTMLElement | null;
    if (!card) return fail('The .card div is missing.');
    const rect     = card.getBoundingClientRect();
    const docWidth = doc.documentElement.clientWidth;
    const leftGap  = rect.left;
    const rightGap = docWidth - rect.right;
    if (Math.abs(leftGap - rightGap) > 20) {
      return fail('The card is not centered yet. Try display:flex + justify-content:center on body.');
    }
    return ok('Perfectly centered! That\'s a real web design skill. 🎉');
  },
  // Day 7
  (doc) => {
    const card = doc.querySelector('.card') as HTMLElement | null;
    if (!card) return fail('The .card div is missing.');
    const style = cs(doc, card);
    if (parseFloat(style.paddingTop) === 0 && parseFloat(style.paddingLeft) === 0)
      return fail('Add padding to .card.');
    if (parseFloat(style.borderRadius) === 0) return fail('Add border-radius to .card to round the corners.');
    if (style.borderTopWidth === '0px') return fail('Add a border to .card.');
    return ok('It looks like a real greeting card now! 🎉');
  },
  // Day 8
  (doc) => {
    const tree = doc.querySelector('.tree');
    if (!tree) return fail('The .tree div is missing.');
    const layers = tree.querySelectorAll('.layer');
    if (layers.length < 3) return fail('Add at least 3 divs with class "layer" inside .tree.');
    for (const layer of layers) {
      const cp = cs(doc, layer).clipPath;
      if (!cp || cp === 'none') return fail('Each .layer needs a clip-path (e.g. polygon(50% 0%, 100% 100%, 0% 100%)).');
    }
    return ok('You drew a tree with nothing but code! 🌲');
  },
  // Day 9
  (doc) => {
    const tree = doc.querySelector('.tree');
    if (!tree) return fail('The .tree div is missing.');
    if (!tree.querySelector('.trunk')) return fail('Add a div with class "trunk" inside .tree.');
    const star = doc.getElementById('star');
    if (!star || star.tagName !== 'BUTTON') return fail('#star should be a <button> inside .tree.');
    if (!tree.contains(star)) return fail('The #star button should be inside .tree.');
    return ok('Your tree is complete with a trunk and star! 🎉');
  },
  // Day 10
  (doc) => {
    const tree = doc.querySelector('.tree');
    if (!tree) return fail('The .tree div is missing.');
    const lights = tree.querySelectorAll('.light');
    if (lights.length < 6) return fail('Add at least 6 divs with class "light" inside .tree.');
    const firstLight = lights[0] as HTMLElement;
    const style = cs(doc, firstLight);
    if (style.borderRadius !== '50%') return fail('Give .light a border-radius of 50% to make circles.');
    const positions = new Set(Array.from(lights).map(l => (l as HTMLElement).style.top + (l as HTMLElement).style.left));
    if (positions.size < 6) return fail('Give each light a different top and left position.');
    return ok('Your tree is glowing! ✨');
  },
  // Day 11
  (doc) => {
    const light = doc.querySelector('.light');
    if (!light) return fail('No .light elements found.');
    const style = cs(doc, light);
    if (!style.animationName || style.animationName === 'none') {
      return fail('Add an animation to .light. Use the animation property.');
    }
    if (style.animationIterationCount !== 'infinite') {
      return fail('Make the animation repeat infinitely.');
    }
    return ok('Your lights are blinking! ✨');
  },
  // Day 12
  (doc) => {
    const btn = doc.getElementById('santaButton');
    if (!btn) return fail('#santaButton is missing.');
    const style = cs(doc, btn);
    if (style.backgroundColor === 'rgba(0, 0, 0, 0)' || !style.backgroundColor)
      return fail('Give #santaButton a background-color.');
    if (parseFloat(style.borderRadius) === 0) return fail('Add border-radius to the button.');
    const hasHover = getRules(doc).some(r => r.selectorText?.includes(':hover'));
    if (!hasHover) return fail('Add a :hover rule to change the button color on hover.');
    return ok('Your buttons look like real app buttons! 🎉');
  },
  // Day 13
  (doc) => {
    const bodyStyle = cs(doc, doc.body);
    const bg = bodyStyle.backgroundImage;
    if (!bg || !bg.includes('gradient')) {
      return fail('Change the body background to a gradient. Try linear-gradient(...).');
    }
    const h1 = doc.querySelector('h1');
    if (!h1) return fail('The <h1> is missing.');
    const textShadow = cs(doc, h1).textShadow;
    if (!textShadow || textShadow === 'none') return fail('Add a text-shadow to your h1 to make it glow.');
    return ok('Your card glows like Christmas night! 🌟');
  },
  // Day 14
  (doc) => {
    if (!hasMedia(doc)) return fail('Add a @media rule to handle small screens.');
    return ok('Your card looks great on phones too! 📱');
  },
  // Day 15
  (doc) => {
    const title = doc.getElementById('title');
    if (!title) return fail('Add id="title" to your h1.');
    const scripts = doc.querySelectorAll('script');
    if (!scripts.length) return fail('Add a <script> block with JavaScript.');
    const src = Array.from(scripts).map(s => s.textContent ?? '').join('');
    if (!src.includes('let ') && !src.includes('const ') && !src.includes('var '))
      return fail('Declare a variable with let (or const) in your script.');
    if (!title.textContent?.trim()) return fail('#title is empty. Set its textContent in JavaScript.');
    return ok('You wrote your first JavaScript and it changed the page! 🎉');
  },
  // Day 16
  (doc) => {
    const star = doc.getElementById('star') as HTMLButtonElement | null;
    if (!star) return fail('#star button is missing.');
    star.click();
    if (!star.classList.contains('on'))
      return fail('After clicking #star it should gain the class "on".');
    star.click();
    if (star.classList.contains('on'))
      return fail('After clicking again the class "on" should be removed.');
    const hasOnRule = getRules(doc).some(r => r.selectorText?.includes('.on'));
    if (!hasOnRule) return fail('Add a .star.on CSS rule to make the star glow.');
    return ok('The star lights up when clicked! ⭐');
  },
  // Day 17
  (doc) => {
    const greeting = doc.getElementById('greeting');
    if (!greeting) return fail('Add a <p id="greeting"> to the page.');
    if (!greeting.textContent?.trim()) return fail('#greeting is empty. Set its text with JavaScript.');
    const src = Array.from(doc.querySelectorAll('script')).map(s => s.textContent ?? '').join('');
    if (!src.includes('if') || !src.includes('else'))
      return fail('Use if / else in your script to pick the greeting.');
    return ok('Your card knows what time it is! ⏰');
  },
  // Day 18
  (doc) => {
    const snow = doc.querySelectorAll('.snow');
    if (snow.length < 20) return fail('Make at least 20 snowflakes with a for loop.');
    const src = Array.from(doc.querySelectorAll('script')).map(s => s.textContent ?? '').join('');
    if (!src.includes('for')) return fail('Use a for loop to create the snowflakes.');
    return ok(`${snow.length} snowflakes from just a few lines of code! ❄️`);
  },
  // Day 19
  (doc) => {
    const flakes = Array.from(doc.querySelectorAll('.snow')) as HTMLElement[];
    if (flakes.length < 20) return fail('Make at least 20 snowflakes first.');
    const lefts = new Set(flakes.map(f => f.style.left));
    if (lefts.size < 5) return fail('Give each snowflake a random left position using Math.random().');
    const style = cs(doc, flakes[0]);
    if (!style.animationName || style.animationName === 'none')
      return fail('Add a fall animation to .snow so the flakes move downward.');
    return ok('It\'s snowing on your card! ❄️');
  },
  // Day 20
  (doc) => {
    const btn    = doc.getElementById('santaButton');
    const output = doc.getElementById('santaSays');
    if (!btn || !output) return fail('Make sure #santaButton and #santaSays are on the page.');
    const texts = new Set<string>();
    for (let i = 0; i < 10; i++) {
      btn.click();
      const t = output.textContent?.trim() ?? '';
      if (!t) return fail(`After ${i + 1} click(s) #santaSays is still empty.`);
      texts.add(t);
    }
    if (texts.size < 2) return fail('Santa should say at least 2 different things in 10 clicks.');
    return ok(`Ho ho ho! Santa has ${texts.size} different messages! 🎅`);
  },
  // Day 21
  (doc) => {
    const src = Array.from(doc.querySelectorAll('script')).map(s => s.textContent ?? '').join('');
    if (!src.includes('function makeSnow')) return fail('Wrap your snow code in a function called makeSnow().');
    if (!src.includes('function showName')) return fail('Wrap your heading code in a function called showName().');
    // Re-run Day 15 and Day 18 checks
    const title = doc.getElementById('title');
    if (!title?.textContent?.trim()) return fail('showName() should still set the heading text.');
    if (doc.querySelectorAll('.snow').length < 20) return fail('makeSnow() should still create 20+ snowflakes.');
    return ok('Tidy, well-named functions — just like a real developer! 🎉');
  },
  // Day 22
  (doc) => {
    const nameBox = doc.getElementById('nameBox') as HTMLInputElement | null;
    const title   = doc.getElementById('title');
    if (!nameBox) return fail('#nameBox input is missing.');
    if (!title) return fail('h1#title is missing.');
    nameBox.value = 'Banana';
    nameBox.dispatchEvent(new doc.defaultView!.Event('input', { bubbles: true }));
    if (!title.textContent?.includes('Banana'))
      return fail('When "Banana" is typed the heading should update to include that name.');
    return ok('Anyone can make the card their own! 🍌');
  },
  // Day 23
  (doc) => {
    const colorBox = doc.getElementById('colorBox') as HTMLInputElement | null;
    if (!colorBox || colorBox.type !== 'color') return fail('Add <input id="colorBox" type="color"> to the page.');
    const lights = doc.querySelectorAll('.light');
    if (!lights.length) return fail('No .light elements found on the tree.');
    colorBox.value = '#ff0000';
    colorBox.dispatchEvent(new doc.defaultView!.Event('input', { bubbles: true }));
    for (const l of lights) {
      const bg = cs(doc, l as Element).backgroundColor;
      if (bg !== 'rgb(255, 0, 0)') return fail('The lights should turn red when #ff0000 is selected.');
    }
    return ok('The lights change color — JavaScript done! 🌈');
  },
  // Day 24 — handled in DayPage (always shows closing message)
  () => ok(''),
];

// ─── Day metadata ──────────────────────────────────────────────────────────

interface Meta {
  emoji: string;
  title: string;
  language: DayData['language'];
  learn: string;
  exampleCode?: string;
  yourTurn: string;
  learnMoreUrl?: string;
  learnMoreLabel?: string;
  tomorrow: string | null;
  tomorrowDay: number | null;
}

const META: Meta[] = [
  {
    emoji: '✍️', title: 'Write your Christmas card', language: 'HTML',
    learn: 'HTML tells the browser what\'s on the page. You write it with tags: a word inside < >. Most tags come in pairs and your text goes between them. Today you\'ll use 4: <h1> big heading, <p> paragraph, <ul> + <li> for a list, and <strong> for bold.',
    exampleCode: `<h1>Merry Christmas, Sam! 🎄</h1>\n<p>I <strong>made</strong> this card just for you.</p>\n<ul>\n  <li>Lots of snow 🌨️</li>\n  <li>Hot chocolate ☕</li>\n</ul>`,
    yourTurn: 'Pick a real person. Write a heading with their name, a short message with one word in bold, and a list of 3 things you wish for them. Use emojis anywhere.',
    learnMoreUrl: '/html/introduction', learnMoreLabel: 'HTML basics',
    tomorrow: 'Done? Tomorrow: put your card in boxes so we can style it.', tomorrowDay: 2,
  },
  {
    emoji: '📦', title: 'Put it in boxes', language: 'HTML',
    learn: 'A <div> is an invisible box that holds other things. Give it a name with class="…" so CSS can find it later. Nothing changes on screen yet, but your card is ready to become beautiful.',
    exampleCode: `<div class="card">\n  <h1>…</h1>\n  <p>…</p>\n  <div class="tree"></div>\n  <ul>…</ul>\n</div>`,
    yourTurn: 'Wrap everything in a div with class "card". Add an empty div with class "tree" under your message.',
    learnMoreUrl: '/html/divs-and-spans', learnMoreLabel: 'div and class',
    tomorrow: 'Done? Tomorrow: add a button and a box to type in.', tomorrowDay: 3,
  },
  {
    emoji: '🔘', title: 'Buttons and inputs', language: 'HTML',
    learn: '<button> makes a button. <input> makes a box you can type in. An id="…" is a unique name for one element so JavaScript can find it later. They won\'t do anything yet — you\'ll wire them up in the JavaScript days.',
    exampleCode: `<input id="nameBox" placeholder="Your friend's name">\n<button id="santaButton">Ask Santa 🎅</button>\n<p id="santaSays"></p>`,
    yourTurn: 'Add the name input and the Ask Santa button at the bottom of your card, and an empty paragraph with id "santaSays" under them.',
    learnMoreUrl: '/html/forms', learnMoreLabel: 'buttons, inputs and id',
    tomorrow: 'Done? Tomorrow: colors! Make it look like Christmas.', tomorrowDay: 4,
  },
  {
    emoji: '🎨', title: 'Christmas colors', language: 'CSS',
    learn: 'CSS changes how things look. You write it inside <style>. Pick what to change (body, h1, .card) then write rules like color: white;',
    exampleCode: `body {\n  background: #0b1230;\n  color: white;\n}\nh1 {\n  color: #ffd700;\n}`,
    yourTurn: 'Give the page a night-sky background, make the text easy to read on it, and give the h1 its own color.',
    learnMoreUrl: '/css/colors', learnMoreLabel: 'CSS colors and backgrounds',
    tomorrow: 'Done? Tomorrow: a fun font.', tomorrowDay: 5,
  },
  {
    emoji: '✒️', title: 'Fonts and sizes', language: 'CSS',
    learn: 'font-family changes the style of the letters, and font-size changes how big they are. Google Fonts has hundreds of free fonts you can add with one line in your <head>.',
    exampleCode: `<link href="https://fonts.googleapis.com/css2?family=Fredoka&display=swap" rel="stylesheet">\n\nbody { font-family: 'Fredoka', sans-serif; }\nh1 { font-size: 30px; }`,
    yourTurn: 'Pick a font you like and make the heading bigger than the rest.',
    learnMoreUrl: '/css/font-family', learnMoreLabel: 'CSS fonts',
    tomorrow: 'Done? Tomorrow: put the card in the middle of the screen.', tomorrowDay: 6,
  },
  {
    emoji: '📐', title: 'Center the card', language: 'CSS',
    learn: 'display: flex lets you line things up. justify-content centers left to right and align-items centers top to bottom. Even professional developers look this one up!',
    exampleCode: `body {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}`,
    yourTurn: 'Put your card right in the middle of the screen.',
    learnMoreUrl: '/css/flexbox', learnMoreLabel: 'Flexbox',
    tomorrow: 'Done? Tomorrow: make it look like a real card.', tomorrowDay: 7,
  },
  {
    emoji: '🃏', title: 'Make it a real card', language: 'CSS',
    learn: 'Every element is a box. padding is the space inside the box, border is its edge, and border-radius rounds the corners. width sets how wide it is.',
    exampleCode: `.card {\n  width: 340px;\n  padding: 24px;\n  border-radius: 24px;\n  border: 2px solid #ffffff33;\n  text-align: center;\n}`,
    yourTurn: 'Give your card a width, padding, rounded corners and a border in any color.',
    learnMoreUrl: '/css/box-model', learnMoreLabel: 'the CSS box model',
    tomorrow: 'Done? Tomorrow: draw a Christmas tree with code!', tomorrowDay: 8,
  },
  {
    emoji: '🌲', title: 'Draw the tree', language: 'CSS',
    learn: 'clip-path cuts a box into a shape. polygon() takes points, so 3 points make a triangle. position: absolute lets you place shapes on top of each other.',
    exampleCode: `.tree { position: relative; width: 200px; height: 230px; margin: 12px auto 0; }\n.layer {\n  position: absolute;\n  width: 200px;\n  background: #2f8f46;\n  clip-path: polygon(50% 0%, 100% 100%, 0% 100%);\n}`,
    yourTurn: 'Add 3 divs with class "layer" inside your tree. Move them with top and make the upper ones smaller so they stack into a tree.',
    learnMoreUrl: '/css/positioning', learnMoreLabel: 'CSS position and clip-path',
    tomorrow: 'Done? Tomorrow: a trunk and a star.', tomorrowDay: 9,
  },
  {
    emoji: '⭐', title: 'Trunk and star', language: 'CSS',
    learn: 'With position: absolute you use top, left and bottom to place things exactly. A star can just be an emoji, and a button can be an emoji too.',
    exampleCode: `.trunk { position: absolute; bottom: 0; left: 88px; width: 24px; height: 24px; background: #6b3f22; }\n.star  { position: absolute; top: 0; left: 76px; font-size: 40px; background: none; border: none; cursor: pointer; }\n\n<div class="trunk"></div>\n<button class="star" id="star">⭐</button>`,
    yourTurn: 'Add a brown trunk under the tree and a star button on top.',
    learnMoreUrl: '/css/positioning', learnMoreLabel: 'CSS position',
    tomorrow: 'Done? Tomorrow: lights!', tomorrowDay: 10,
  },
  {
    emoji: '💡', title: 'Tree lights', language: 'CSS',
    learn: 'border-radius: 50% turns a square into a circle. box-shadow adds a glow. Each light gets its own top and left so they spread over the tree.',
    exampleCode: `.light {\n  position: absolute;\n  width: 12px; height: 12px;\n  border-radius: 50%;\n  background: gold;\n  box-shadow: 0 0 10px gold;\n}\n<div class="light" style="top:95px; left:92px;"></div>`,
    yourTurn: 'Add at least 6 lights, each with a different top and left.',
    learnMoreUrl: '/css/border-radius', learnMoreLabel: 'border-radius and box-shadow',
    tomorrow: 'Done? Tomorrow: make the lights blink.', tomorrowDay: 11,
  },
  {
    emoji: '✨', title: 'Blinking lights', language: 'CSS',
    learn: '@keyframes describes an animation step by step. animation plays it: which animation, how long it takes, and how many times it repeats.',
    exampleCode: `.light { animation: blink 1.2s infinite; }\n@keyframes blink {\n  50% { opacity: 0.2; }\n}`,
    yourTurn: 'Make your lights blink. Change the speed until you like it. Bonus: make every second light blink at a different time with animation-delay.',
    learnMoreUrl: '/css/animations', learnMoreLabel: 'CSS animations',
    tomorrow: 'Done? Tomorrow: make the buttons look nice.', tomorrowDay: 12,
  },
  {
    emoji: '🎛️', title: 'Nice buttons', language: 'CSS',
    learn: 'Buttons and inputs look plain until you style them. :hover changes how something looks when the mouse is over it, and cursor: pointer shows the little hand.',
    exampleCode: `button {\n  background: #d6372f;\n  color: white;\n  border: none;\n  border-radius: 12px;\n  padding: 10px 14px;\n  cursor: pointer;\n}\nbutton:hover { background: #b82a23; }`,
    yourTurn: 'Style the Ask Santa button and the name box, and add a hover color to the button.',
    tomorrow: 'Done? Tomorrow: a glowing night sky.', tomorrowDay: 13,
  },
  {
    emoji: '🌌', title: 'A glowing night sky', language: 'CSS',
    learn: 'linear-gradient blends one color into another, like a sky getting lighter near the ground. text-shadow puts a soft glow behind letters.',
    exampleCode: `body { background: linear-gradient(#050a1f, #101a45); }\nh1 { text-shadow: 0 0 16px gold; }`,
    yourTurn: 'Turn your plain background into a night-sky gradient and give your heading a glow.',
    learnMoreUrl: '/css/gradients', learnMoreLabel: 'CSS gradients and text-shadow',
    tomorrow: 'Done? Tomorrow: make it work on phones.', tomorrowDay: 14,
  },
  {
    emoji: '📱', title: 'Works on phones', language: 'CSS',
    learn: 'A @media rule only applies when the screen is small. Inside it you write CSS just for phones, like a narrower card or smaller text.',
    exampleCode: `@media (max-width: 400px) {\n  .card { width: 90%; }\n  h1 { font-size: 24px; }\n}`,
    yourTurn: 'Make your card fit on a phone screen. Test it by making the browser window narrow.',
    learnMoreUrl: '/css/responsive', learnMoreLabel: 'media queries',
    tomorrow: 'CSS done! Tomorrow: your first JavaScript.', tomorrowDay: 15,
  },
  {
    emoji: '⚡', title: 'Your first JavaScript', language: 'JavaScript',
    learn: 'JavaScript makes the page do things. You write it inside <script>. A variable stores a value with let. document.getElementById("…") finds an element and .textContent changes its text.',
    exampleCode: `<script>\n  let friendName = "Sam";\n  document.getElementById("title").textContent =\n    "Merry Christmas, " + friendName + "! 🎄";\n</script>`,
    yourTurn: 'Give your h1 the id "title". Make a variable with your friend\'s name and use JavaScript to put it into the heading.',
    learnMoreUrl: '/javascript/variables', learnMoreLabel: 'JavaScript variables and the DOM',
    tomorrow: 'Done? Tomorrow: make the star clickable.', tomorrowDay: 16,
  },
  {
    emoji: '🌟', title: 'Click the star', language: 'JavaScript',
    learn: 'addEventListener("click", …) runs code when something is clicked. classList.toggle("on") adds a class — or takes it away if it\'s already there.',
    exampleCode: `let star = document.getElementById("star");\nstar.addEventListener("click", function () {\n  star.classList.toggle("on");\n});\n\n/* in <style>: */\n.star.on { text-shadow: 0 0 20px gold; }`,
    yourTurn: 'Make the star turn on and off when clicked, and write a .star.on rule that makes it glow.',
    learnMoreUrl: '/javascript/events', learnMoreLabel: 'click events',
    tomorrow: 'Done? Tomorrow: say good morning or good evening.', tomorrowDay: 17,
  },
  {
    emoji: '🕐', title: 'Morning or evening?', language: 'JavaScript',
    learn: 'if / else lets your code make choices: if something is true, do this; otherwise do that. new Date().getHours() gives the hour, from 0 to 23.',
    exampleCode: `let hour = new Date().getHours();\nlet greeting = document.getElementById("greeting");\nif (hour < 12) {\n  greeting.textContent = "Good morning! ☀️";\n} else {\n  greeting.textContent = "Good evening! 🌙";\n}`,
    yourTurn: 'Add a paragraph with id "greeting" and show a different greeting depending on the time. Bonus: add "Good afternoon" with else if.',
    learnMoreUrl: '/javascript/conditionals', learnMoreLabel: 'if / else',
    tomorrow: 'Done? Tomorrow: let it snow!', tomorrowDay: 18,
  },
  {
    emoji: '❄️', title: 'Let it snow', language: 'JavaScript',
    learn: 'A for loop repeats code many times. createElement makes a new element and appendChild puts it on the page. One loop can make 40 snowflakes!',
    exampleCode: `for (let i = 0; i < 40; i++) {\n  let flake = document.createElement("div");\n  flake.className = "snow";\n  flake.textContent = "❄";\n  document.body.appendChild(flake);\n}`,
    yourTurn: 'Make 40 snowflakes with a loop.',
    learnMoreUrl: '/javascript/loops', learnMoreLabel: 'for loops',
    tomorrow: 'Done? Tomorrow: make them fall.', tomorrowDay: 19,
  },
  {
    emoji: '🌨️', title: 'Make it fall', language: 'JavaScript',
    learn: 'Math.random() gives a random number between 0 and 1. Use it to give each snowflake its own position and speed so the snow looks real.',
    exampleCode: `flake.style.left = Math.random() * 100 + "vw";\nflake.style.animationDuration = 5 + Math.random() * 8 + "s";\n\n/* in <style>: */\n.snow { position: fixed; top: -20px; animation: fall linear infinite; }\n@keyframes fall { to { transform: translateY(110vh); } }`,
    yourTurn: 'Give every snowflake a random left position and speed, and add the fall animation.',
    tomorrow: 'Done? Tomorrow: teach Santa to talk.', tomorrowDay: 20,
  },
  {
    emoji: '🎅', title: 'Santa talks', language: 'JavaScript',
    learn: 'An array is a list of values inside [ ]. Each item has a number starting at 0. Pick a random number to pick a random item.',
    exampleCode: `let santaMessages = ["Ho ho ho! 🎅", "You're on the nice list! ✅"];\ndocument.getElementById("santaButton").addEventListener("click", function () {\n  let pick = Math.floor(Math.random() * santaMessages.length);\n  document.getElementById("santaSays").textContent = santaMessages[pick];\n});`,
    yourTurn: 'Write at least 4 Santa messages and show a random one each time Ask Santa is clicked.',
    learnMoreUrl: '/javascript/arrays', learnMoreLabel: 'arrays',
    tomorrow: 'Done? Tomorrow: tidy your code.', tomorrowDay: 21,
  },
  {
    emoji: '🧹', title: 'Tidy up with functions', language: 'JavaScript',
    learn: 'A function is a named piece of code you can run whenever you want. It keeps your code tidy, and you can reuse it instead of writing the same thing twice.',
    exampleCode: `function makeSnow() {\n  for (let i = 0; i < 40; i++) {\n    // ... your loop from Day 18\n  }\n}\nmakeSnow();`,
    yourTurn: 'Move your snow code into makeSnow() and your heading code into showName(). Make sure everything still works.',
    learnMoreUrl: '/javascript/functions', learnMoreLabel: 'functions',
    tomorrow: 'Done? Tomorrow: type a name and watch the card change.', tomorrowDay: 22,
  },
  {
    emoji: '⌨️', title: 'Type a name', language: 'JavaScript',
    learn: 'The "input" event runs every time someone types. .value gives you what\'s in the box. Your name box from Day 3 finally works!',
    exampleCode: `document.getElementById("nameBox").addEventListener("input", function () {\n  friendName = document.getElementById("nameBox").value || "Friend";\n  showName();\n});`,
    yourTurn: 'Make the heading update as you type a name. Bonus: show "Friend" when the box is empty.',
    learnMoreUrl: '/javascript/events', learnMoreLabel: 'input events',
    tomorrow: 'Done? Tomorrow: pick the light color.', tomorrowDay: 23,
  },
  {
    emoji: '🌈', title: 'Pick the light color', language: 'JavaScript',
    learn: '<input type="color"> gives you a color picker. querySelectorAll finds every element with a class, and a loop changes each one.',
    exampleCode: `<input id="colorBox" type="color" value="#ffd700">\n\ndocument.getElementById("colorBox").addEventListener("input", function () {\n  let color = document.getElementById("colorBox").value;\n  let lights = document.querySelectorAll(".light");\n  for (let i = 0; i < lights.length; i++) {\n    lights[i].style.background = color;\n  }\n});`,
    yourTurn: 'Add a color picker next to your button and make all the lights change to the color you pick.',
    learnMoreUrl: '/javascript/dom', learnMoreLabel: 'querySelectorAll',
    tomorrow: 'JavaScript done! Tomorrow: share it with the world.', tomorrowDay: 24,
  },
  {
    emoji: '🚀', title: 'Share your card', language: null,
    learn: 'Right now your card lives only in this editor. Publishing puts it online with a link anyone can open. It\'s free and takes about 2 minutes.',
    yourTurn: 'Copy your full code with the Copy button, publish it (for example with Netlify Drop, GitHub Pages or CodePen), and send the link to the person you made it for.',
    tomorrow: null, tomorrowDay: null,
  },
];

// ─── Assembled day data ────────────────────────────────────────────────────

export const ADVENT_DAYS: DayData[] = META.map((meta, i) => ({
  day:          i + 1,
  emoji:        meta.emoji,
  title:        meta.title,
  language:     meta.language,
  learn:        meta.learn,
  exampleCode:  meta.exampleCode,
  yourTurn:     meta.yourTurn,
  learnMoreUrl: meta.learnMoreUrl,
  learnMoreLabel: meta.learnMoreLabel,
  solutionCode: SOLUTIONS[i],
  startingCode: i === 0 ? '' : SOLUTIONS[i - 1],
  tomorrow:     meta.tomorrow,
  tomorrowDay:  meta.tomorrowDay,
  check:        CHECKS[i],
}));
