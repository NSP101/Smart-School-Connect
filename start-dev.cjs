// Start Vite dev server bypassing native module issue
const Module = require('module');
const origLoad = Module._load;
Module._load = function(request, parent, isMain) {
  if (request && (request.includes('rollup-win32') || request.endsWith('.node'))) {
    // Skip native modules and let rollup use pure JS fallback
    return {};
  }
  return origLoad.apply(this, arguments);
};

require('./node_modules/vite/bin/vite.js');
