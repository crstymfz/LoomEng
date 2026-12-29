/* =========================================================================
   LoomEng · src/data/helpers.js
   Helpers de contenido compartidos por los módulos de cada nivel MCER.
   ========================================================================= */

(() => {
  'use strict';

  const ex = (en, es) => ({ en, es });
  const v = (en, ipa, say, es, example, exampleEs) => ({ en, ipa, say, es, example, exampleEs });
  const p = (title, body) => ({ title, body });
  const shadow = (en, es, focus) => ({ en, es, focus });
  const table = (headers, rows) => ({ headers, rows });
  const choice = (prompt, options, answer, explanation) => ({
    type: "choice", prompt, options, answer, explanation
  });
  const fill = (prompt, answers, explanation, hint = "") => ({
    type: "fill", prompt, answers: Array.isArray(answers) ? answers : [answers], explanation, hint
  });
  const build = (prompt, answer, explanation, extras = []) => ({
    type: "build", prompt, tokens: [...answer, ...extras], answer, explanation
  });
  const lesson = (config) => Object.assign({ duration: "12 min" }, config);

  window.LFData = { ex, v, p, shadow, table, choice, fill, build, lesson };
})();
