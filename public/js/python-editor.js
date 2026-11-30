(function () {
  'use strict';

  function dedent(str) {
    var lines = str.replace(/\r\n/g, '\n').split('\n');
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    var min = Infinity;
    for (var i = 0; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      var indent = lines[i].match(/^(\s*)/)[1].length;
      if (indent < min) min = indent;
    }
    if (min === Infinity) min = 0;
    return lines.map(function (l) { return l.slice(min); }).join('\n');
  }

  function escH(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ── Python syntax highlighter ───────────────────────────────────────────────
  function highlightPython(code) {
    var keywords = ['False','None','True','and','as','assert','async','await',
      'break','class','continue','def','del','elif','else','except','finally',
      'for','from','global','if','import','in','is','lambda','nonlocal','not',
      'or','pass','raise','return','try','while','with','yield'];
    var builtins = ['print','input','len','range','int','float','str','list',
      'dict','set','tuple','bool','type','isinstance','enumerate','zip','map',
      'filter','sorted','reversed','sum','min','max','abs','round','open'];

    var lines = code.split('\n');
    var result = '';
    for (var li = 0; li < lines.length; li++) {
      var line = lines[li];
      var out = '';
      var i = 0;
      while (i < line.length) {
        if (line[i] === '#') {
          out += '<span style="color:#546e7a;font-style:italic">' + escH(line.slice(i)) + '</span>';
          i = line.length;
          continue;
        }
        if (line[i] === '"' || line[i] === "'") {
          var q = line[i];
          var end = i + 1;
          while (end < line.length && line[end] !== q) {
            if (line[end] === '\\') end++;
            end++;
          }
          end++;
          out += '<span style="color:#c3e88d">' + escH(line.slice(i, end)) + '</span>';
          i = end;
          continue;
        }
        if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z_]/.test(line[i - 1]))) {
          var ns = i;
          while (i < line.length && /[0-9.]/.test(line[i])) i++;
          out += '<span style="color:#f78c6c">' + escH(line.slice(ns, i)) + '</span>';
          continue;
        }
        if (/[a-zA-Z_]/.test(line[i])) {
          var ws = i;
          while (i < line.length && /[a-zA-Z0-9_]/.test(line[i])) i++;
          var word = line.slice(ws, i);
          if (keywords.indexOf(word) !== -1) {
            out += '<span style="color:#c792ea;font-weight:700">' + escH(word) + '</span>';
          } else if (builtins.indexOf(word) !== -1) {
            out += '<span style="color:#82aaff">' + escH(word) + '</span>';
          } else {
            out += escH(word);
          }
          continue;
        }
        out += escH(line[i]);
        i++;
      }
      result += out + (li < lines.length - 1 ? '\n' : '');
    }
    return result;
  }

  // ── Inject shared CSS once ──────────────────────────────────────────────────
  var cssInjected = false;
  function ensureCSS() {
    if (cssInjected) return;
    cssInjected = true;
    var s = document.createElement('style');
    s.textContent =
      '@keyframes py-btn-glow{0%,100%{box-shadow:0 0 0 0 rgba(99,103,255,0.5)}50%{box-shadow:0 0 0 6px rgba(99,103,255,0)}}' +
      '.py-inner-pre{margin:0!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;}';
    document.head.appendChild(s);
  }

  // ── Build the unified widget ────────────────────────────────────────────────
  // outputPreview: external <pre> to update on Run (or null → use internal output)
  function buildWidget(container, code, outputPreview) {
    ensureCSS();

    var hasExternal = !!outputPreview;
    var originalOutputHTML = hasExternal ? outputPreview.innerHTML : '';

    // ── Outer wrap ─────────────────────────────────────────────────────────────
    var wrap = document.createElement('div');
    wrap.style.cssText = 'border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.12);margin:1.5rem 0;font-family:var(--font-jetbrains-mono,monospace);';

    // ── Header ─────────────────────────────────────────────────────────────────
    var header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;background:#0f172a;padding:0 14px;border-bottom:1px solid rgba(255,255,255,0.07);min-height:42px;';

    var label = document.createElement('div');
    label.style.cssText = 'display:flex;align-items:center;gap:8px;';
    label.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' +
      '<span style="color:#e2e8f0;font-size:12px;font-weight:700;letter-spacing:0.04em;">Python</span>';

    var actions = document.createElement('div');
    actions.style.cssText = 'display:flex;gap:6px;align-items:center;';

    var copyBtn = document.createElement('button');
    copyBtn.style.cssText = 'display:flex;align-items:center;gap:5px;background:rgba(255,255,255,0.08);color:#cbd5e1;border:none;border-radius:4px;padding:5px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;line-height:1;';
    copyBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg><span>Copy</span>';

    var tryBtn = document.createElement('button');
    tryBtn.textContent = 'Try It Yourself';
    tryBtn.style.cssText = 'background:#6367ff;color:white;border:none;border-radius:4px;padding:5px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;line-height:1;animation:py-btn-glow 1.8s ease-in-out infinite;';

    var runBtn = document.createElement('button');
    runBtn.style.cssText = 'display:none;align-items:center;gap:5px;background:#22c55e;color:white;border:none;border-radius:4px;padding:5px 12px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;line-height:1;';
    runBtn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>Run';

    var closeBtn = document.createElement('button');
    closeBtn.textContent = 'Close Editor';
    closeBtn.style.cssText = 'display:none;background:rgba(255,255,255,0.08);color:#cbd5e1;border:none;border-radius:4px;padding:5px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;line-height:1;';

    actions.appendChild(copyBtn);
    actions.appendChild(tryBtn);
    actions.appendChild(runBtn);
    actions.appendChild(closeBtn);
    header.appendChild(label);
    header.appendChild(actions);

    // ── Code area ──────────────────────────────────────────────────────────────
    var codeArea = document.createElement('div');
    codeArea.style.cssText = 'position:relative;background:#1e293b;';

    var hlLayer = document.createElement('pre');
    hlLayer.setAttribute('aria-hidden', 'true');
    hlLayer.className = 'py-inner-pre';
    hlLayer.style.cssText = 'margin:0;padding:16px;font-size:13.5px;line-height:1.6;color:#e2e8f0;white-space:pre;overflow-x:auto;box-sizing:border-box;tab-size:4;';
    hlLayer.innerHTML = highlightPython(code);

    var ta = document.createElement('textarea');
    ta.value = code;
    ta.spellcheck = false;
    ta.style.cssText = 'display:none;position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;margin:0;padding:16px;font-size:13.5px;line-height:1.6;color:transparent;caret-color:#e2e8f0;background:transparent;border:none;resize:none;outline:none;font-family:inherit;white-space:pre;overflow:auto;box-sizing:border-box;tab-size:4;';

    codeArea.appendChild(hlLayer);
    codeArea.appendChild(ta);

    // ── Internal output area (only for .try-python sections with no external output) ──
    var internalOutput = null;
    var outputLines = null;
    var inputRow = null;
    var inputPromptLabel = null;
    var inputField = null;
    var inputSend = null;

    if (!hasExternal) {
      internalOutput = document.createElement('div');
      internalOutput.style.cssText = 'background:#0f172a;border-top:1px solid rgba(255,255,255,0.07);display:none;';

      outputLines = document.createElement('pre');
      outputLines.className = 'py-inner-pre';
      outputLines.style.cssText = 'margin:0;padding:14px 16px;font-size:13px;line-height:1.6;color:#e2e8f0;white-space:pre-wrap;word-break:break-all;min-height:48px;';

      inputRow = document.createElement('div');
      inputRow.style.cssText = 'display:none;padding:8px 16px;border-top:1px solid rgba(255,255,255,0.05);align-items:center;gap:8px;';
      inputPromptLabel = document.createElement('span');
      inputPromptLabel.style.cssText = 'color:#94a3b8;font-size:13px;white-space:pre;';
      inputField = document.createElement('input');
      inputField.type = 'text';
      inputField.style.cssText = 'flex:1;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);border-radius:4px;padding:4px 10px;color:#e2e8f0;font-size:13px;font-family:inherit;outline:none;';
      inputSend = document.createElement('button');
      inputSend.style.cssText = 'background:#6367ff;color:white;border:none;border-radius:4px;padding:4px 12px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;';
      inputSend.textContent = 'Enter';
      inputRow.appendChild(inputPromptLabel);
      inputRow.appendChild(inputField);
      inputRow.appendChild(inputSend);

      internalOutput.appendChild(outputLines);
      internalOutput.appendChild(inputRow);
    }

    // ── Assemble ───────────────────────────────────────────────────────────────
    wrap.appendChild(header);
    wrap.appendChild(codeArea);
    if (internalOutput) wrap.appendChild(internalOutput);

    // ── Textarea sync ──────────────────────────────────────────────────────────
    function syncHighlight() { hlLayer.innerHTML = highlightPython(ta.value); }
    ta.addEventListener('input', syncHighlight);
    ta.addEventListener('scroll', function () { hlLayer.scrollLeft = ta.scrollLeft; });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        var s = ta.selectionStart, end = ta.selectionEnd;
        ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(end);
        ta.selectionStart = ta.selectionEnd = s + 4;
        syncHighlight();
      }
    });

    // ── Copy ───────────────────────────────────────────────────────────────────
    copyBtn.addEventListener('click', function () {
      var text = ta.style.display !== 'none' ? ta.value : code;
      navigator.clipboard.writeText(text).then(function () {
        copyBtn.querySelector('span').textContent = 'Copied!';
        setTimeout(function () { copyBtn.querySelector('span').textContent = 'Copy'; }, 2000);
      });
    });

    // ── Skulpt execution ───────────────────────────────────────────────────────
    var currentWorker = null;
    var accumulatedOutput = '';

    function appendOutput(text, isError) {
      if (hasExternal) {
        accumulatedOutput += text;
        var codeEl = outputPreview.querySelector('code') || outputPreview;
        if (isError) {
          codeEl.innerHTML = '<span style="color:#f87171">' + escH(accumulatedOutput) + '</span>';
        } else {
          codeEl.textContent = accumulatedOutput;
        }
      } else {
        internalOutput.style.display = '';
        var span = document.createElement('span');
        span.style.color = isError ? '#f87171' : '#e2e8f0';
        span.textContent = text;
        outputLines.appendChild(span);
      }
    }

    function runCode() {
      if (currentWorker) { currentWorker.terminate(); currentWorker = null; }
      accumulatedOutput = '';

      if (hasExternal) {
        var codeEl = outputPreview.querySelector('code') || outputPreview;
        codeEl.textContent = '';
        codeEl.style.color = '';
      } else {
        outputLines.innerHTML = '';
        if (inputRow) inputRow.style.display = 'none';
      }

      runBtn.disabled = true;
      runBtn.style.opacity = '0.6';

      var worker = new Worker('/js/skulpt/skulpt-worker.js');
      currentWorker = worker;

      worker.onmessage = function (e) {
        var msg = e.data;
        if (msg.type === 'output') {
          appendOutput(msg.text, false);
        } else if (msg.type === 'input') {
          if (!hasExternal && inputRow) {
            inputRow.style.display = 'flex';
            inputPromptLabel.textContent = msg.prompt || '> ';
            inputField.value = '';
            inputField.focus();
          }
        } else if (msg.type === 'done') {
          runBtn.disabled = false;
          runBtn.style.opacity = '1';
          currentWorker = null;
        } else if (msg.type === 'timeout') {
          appendOutput('\n[Timed out after 5 seconds]', true);
          runBtn.disabled = false;
          runBtn.style.opacity = '1';
          currentWorker = null;
        } else if (msg.type === 'error') {
          appendOutput(msg.message, true);
          runBtn.disabled = false;
          runBtn.style.opacity = '1';
          currentWorker = null;
        }
      };

      worker.postMessage({ type: 'run', code: ta.value });
    }

    runBtn.addEventListener('click', runCode);

    if (!hasExternal && inputSend) {
      function sendInput() {
        var val = inputField.value;
        appendOutput((inputPromptLabel.textContent || '') + val + '\n', false);
        inputRow.style.display = 'none';
        if (currentWorker) currentWorker.postMessage({ type: 'input-response', value: val });
      }
      inputSend.addEventListener('click', sendInput);
      inputField.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendInput(); });
    }

    // ── Enter edit mode ────────────────────────────────────────────────────────
    tryBtn.addEventListener('click', function () {
      tryBtn.style.display = 'none';
      runBtn.style.display = 'flex';
      closeBtn.style.display = '';
      ta.style.display = 'block';
      ta.focus();
    });

    // ── Exit edit mode ─────────────────────────────────────────────────────────
    closeBtn.addEventListener('click', function () {
      if (currentWorker) { currentWorker.terminate(); currentWorker = null; }

      ta.style.display = 'none';
      ta.value = code;
      hlLayer.innerHTML = highlightPython(code);

      if (hasExternal) {
        outputPreview.innerHTML = originalOutputHTML;
      } else {
        if (outputLines) outputLines.innerHTML = '';
        if (inputRow) inputRow.style.display = 'none';
        if (internalOutput) internalOutput.style.display = 'none';
      }

      tryBtn.style.display = '';
      runBtn.style.display = 'none';
      closeBtn.style.display = 'none';
    });

    container.innerHTML = '';
    container.appendChild(wrap);
  }

  // ── Init a <section class="try-python"> ────────────────────────────────────
  function initSection(section) {
    if (section.dataset.pyEditorInit) return;
    section.dataset.pyEditorInit = 'true';
    var tpl = section.querySelector('template.try-default-python');
    var code = tpl ? dedent(tpl.innerHTML) : (section.dataset.python || '');
    buildWidget(section, code, null);
  }

  // ── Init a <pre><code class="language-python"> static block ────────────────
  function initCodeBlock(pre) {
    if (pre.dataset.pyBlockInit) return;
    pre.dataset.pyBlockInit = 'true';

    var codeEl = pre.querySelector('code.language-python');
    if (!codeEl) return;

    var code = dedent(codeEl.textContent || '');
    if (!code.trim()) return;

    // Find adjacent output <pre>, skipping whitespace nodes and "Output:" paragraphs
    var outputPreview = null;
    var sib = pre.nextSibling;
    while (sib) {
      if (sib.nodeType === 3 && !sib.textContent.trim()) {
        sib = sib.nextSibling;
      } else if (sib.nodeName === 'P' && /^output:?\s*$/i.test(sib.textContent.trim())) {
        sib = sib.nextSibling;
      } else {
        break;
      }
    }
    if (sib && sib.nodeName === 'PRE') {
      var sibCode = sib.querySelector('code');
      if (sibCode && !sibCode.className) outputPreview = sib;
    }

    var container = document.createElement('div');
    pre.parentNode.insertBefore(container, pre);
    container.appendChild(pre);

    buildWidget(container, code, outputPreview);
  }

  // ── Scan ────────────────────────────────────────────────────────────────────
  function scan() {
    document.querySelectorAll('.try-python').forEach(initSection);
    document.querySelectorAll('pre code.language-python').forEach(function (codeEl) {
      initCodeBlock(codeEl.parentElement);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scan);
  } else {
    scan();
  }

  var observer = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var added = mutations[i].addedNodes;
      for (var j = 0; j < added.length; j++) {
        var node = added[j];
        if (node.nodeType !== 1) continue;
        if (node.classList && node.classList.contains('try-python')) initSection(node);
        if (node.querySelectorAll) {
          node.querySelectorAll('.try-python').forEach(initSection);
          node.querySelectorAll('pre code.language-python').forEach(function (codeEl) {
            initCodeBlock(codeEl.parentElement);
          });
        }
      }
    }
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
})();
