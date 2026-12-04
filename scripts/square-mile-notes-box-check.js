const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { transformSync } = require("@babel/core");

const file = path.resolve(__dirname, "../src/features/forms/square-mile/alignPreviewNotesBox.js");
const { code } = transformSync(fs.readFileSync(file, "utf8"), {
  filename: file, babelrc: false, configFile: false, plugins: ["@babel/plugin-transform-modules-commonjs"],
});

function fixture({ boxY = 350, boxHeight = 64, keyboardTop = 300, contentHeight = 500, deferMeasure = false } = {}) {
  const frames = new Map();
  const deferred = [];
  let nextFrame = 0;
  let padding = 0;
  let height = boxHeight;
  let pendingLayout = null;
  const offset = { current: 100 };
  const position = boxY + offset.current;
  const calls = [];
  const state = { exports: {} };
  const context = {
    exports: state.exports,
    require: () => ({ Keyboard: { metrics: () => keyboardTop == null ? undefined : { screenY: keyboardTop } } }),
    requestAnimationFrame: (callback) => { frames.set(++nextFrame, callback); return nextFrame; },
    cancelAnimationFrame: (id) => frames.delete(id),
  };
  vm.runInNewContext(code, context);
  const scroll = { current: {
    measureInWindow(callback) { if (deferMeasure) deferred.push(() => callback(0, 100, 375, 300)); else callback(0, 100, 375, 300); },
    scrollTo({ y, animated }) {
      assert.equal(animated, false);
      // Model native clamping: requests cannot exceed actual scroll range.
      const actual = Math.max(0, Math.min(y, contentHeight + padding - 300));
      calls.push({ requested: y, actual });
      offset.current = actual;
    },
  } };
  const box = { current: { measureInWindow: (callback) => callback(24, position - offset.current, 327, height) } };
  const cancel = context.exports.alignPreviewNotesBox({ scroll, box, offset,
    onViewport: ({ height: visibleHeight, overlap }) => {
      pendingLayout = { padding: overlap + 16, height: Math.min(boxHeight, Math.max(64, visibleHeight - 20 - 10 - 24)) };
    },
  });
  function flush() {
    let count = 0;
    while (frames.size) {
      assert.ok(++count <= 4, "alignment must be bounded");
      const [id, callback] = frames.entries().next().value;
      frames.delete(id); callback();
      // React/native applies the new padding/height after this measurement.
      if (pendingLayout) { padding = pendingLayout.padding; height = pendingLayout.height; pendingLayout = null; }
    }
  }
  return { calls, flush, cancel, deferred, offset,
    bounds: () => ({ top: position - offset.current, bottom: position - offset.current + height, height }),
  };
}

// Caret near the top can be visible while the rounded box bottom is hidden.
const clipped = fixture({ boxY: 270 });
assert.ok(270 + 10 < 300, "caret can already be visible above keyboard");
clipped.flush();
assert.equal(clipped.bounds().bottom, 284, "entire box clears keyboard300 by16");
assert.ok(clipped.bounds().top >= 116);

// This placement needs more range than original native content permits.
const clamped = fixture(); clamped.flush();
assert.ok(clamped.calls[0].requested > 200, "fixture must exercise original native scroll limit");
assert.equal(clamped.calls[0].actual, 200, "first native request clamps before added range commits");
assert.equal(clamped.calls.at(-1).actual, clamped.calls.at(-1).requested, "measured occlusion supplies enough scroll range on recheck");
assert.equal(clamped.bounds().bottom, 284);

const clear = fixture({ boxY: 180 }); clear.flush();
assert.equal(clear.calls.length, 0, "already clear box must not jump");

const above = fixture({ boxY: 80 }); above.flush();
assert.equal(above.bounds().top, 116, "correct top clipping too");

const long = fixture({ boxY: 200, boxHeight: 600, contentHeight: 1000 }); long.flush();
assert.equal(long.bounds().height, 146, "long editor bounded to measured visible viewport");
assert.ok(long.bounds().top >= 116 && long.bounds().bottom <= 284, "whole bounded editor must fit, not just its caret");

const stale = fixture({ deferMeasure: true }); stale.flush(); stale.cancel(); stale.deferred[0]();
assert.equal(stale.calls.length, 0, "blur/unmount cancels late native measurement");

const noKeyboard = fixture({ keyboardTop: null }); noKeyboard.flush();
assert.equal(noKeyboard.calls.length, 0, "missing keyboard metrics must be a graceful no-op");

console.log("PASS: whole-box clipping, native scroll clamping, no-op/top bounds, bounded long notes, stale cancellation and unavailable keyboard metrics.");
