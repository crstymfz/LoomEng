/* =========================================================================
   LoomEng · src/data/curriculum.js
   Ensambla el currículo completo a partir de los módulos por nivel.
   ========================================================================= */

(() => {
  'use strict';

  const levels = window.CURRICULUM_LEVELS || [];

  window.CURRICULUM = {
    meta: {
      title: 'LoomEng',
      version: 1,
      levels: levels.map((level) => level.id)
    },
    levels
  };
})();
