/*
 * skulpt-worker.js
 *
 * This Web Worker runs Python code in a background thread so the browser's
 * main thread (and therefore the UI) stays fully responsive — even during
 * an infinite loop.
 *
 * Message protocol
 * ────────────────
 * Main → Worker
 *   { type: 'run',            code: string   }   start executing Python
 *   { type: 'input-response', value: string  }   user answered input()
 *   { type: 'stop'                           }   terminate (not used yet —
 *                                                 the owner just terminates
 *                                                 the worker instead)
 *
 * Worker → Main
 *   { type: 'output',  text: string  }   a print() call produced text
 *   { type: 'input',   prompt: string}   Python called input("prompt")
 *   { type: 'done'                   }   code finished successfully
 *   { type: 'timeout'                }   exceeded 5-second exec limit
 *   { type: 'error',   message: string } Python raised an exception
 */

// Load the two Skulpt files. They are served from the same origin as static
// assets, so importScripts() works fine here.  The browser caches them after
// the first load, so subsequent runs start quickly.
importScripts('/js/skulpt/skulpt.min.js', '/js/skulpt/skulpt-stdlib.js');

// When input() is called, Skulpt hands us a resolver from a Promise.
// We store it here and call it once the main thread sends 'input-response'.
let inputResolve = null;

// Receive messages from the main thread
self.onmessage = function (event) {
  const msg = event.data;

  if (msg.type === 'run') {
    runPython(msg.code);
  } else if (msg.type === 'input-response') {
    // The user typed something and pressed Enter — resume Python
    if (inputResolve) {
      inputResolve(msg.value);
      inputResolve = null;
    }
  }
};

function runPython(code) {

  // Wire up Skulpt for this execution
  Sk.configure({

    // Called by every print() statement
    output: function (text) {
      self.postMessage({ type: 'output', text: text });
    },

    // Required by Skulpt's import machinery to load stdlib source files
    read: function (x) {
      if (!Sk.builtinFiles || !Sk.builtinFiles['files'][x]) {
        throw new Error("File not found: '" + x + "'");
      }
      return Sk.builtinFiles['files'][x];
    },

    // Called when Python calls input("prompt").
    // Returns a Promise that the main thread will resolve.
    inputfun: function (prompt) {
      return new Promise(function (resolve) {
        self.postMessage({ type: 'input', prompt: prompt });
        var waitStart = Date.now();
        // Wrap resolve so execStart is offset by the time spent waiting for
        // the user to type — the 5-second limit should only count compute time.
        inputResolve = function (value) {
          if (Sk.execStart !== undefined) {
            Sk.execStart += Date.now() - waitStart;
          }
          resolve(value);
        };
      });
    },

    // With this set, Skulpt passes the prompt string to inputfun directly
    // instead of printing it via output() first (which would duplicate it).
    inputfunTakesPrompt: true,
  });

  // Set the execution time limit to 5 seconds.
  // In Skulpt 1.2.0, execLimit is a *duration* in milliseconds.
  // At each VM step Skulpt checks:  Date.now() - Sk.execStart > Sk.execLimit
  // Skulpt auto-sets execStart on the first step if it's undefined, so we
  // just need to clear it here to guarantee a fresh start for every run.
  delete Sk.execStart;      // reset the start clock
  Sk.execLimit = 5000;      // 5 000 ms = 5 seconds

  // importMainWithBody(name, dumpSymbols, code, canSuspend)
  //   canSuspend = true  — required so input() / asyncToPromise can suspend
  Sk.misceval.asyncToPromise(function () {
    return Sk.importMainWithBody('<stdin>', false, code, true);
  }).then(function () {
    self.postMessage({ type: 'done' });
  }).catch(function (err) {
    var msg = err ? err.toString() : 'Unknown error';

    if (msg.indexOf('TimeLimitError') !== -1 || msg.indexOf('time limit') !== -1) {
      self.postMessage({ type: 'timeout' });
    } else {
      self.postMessage({ type: 'error', message: msg });
    }
  });
}
