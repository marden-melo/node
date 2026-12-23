'use strict';
const common = require('../common.js');
const { EventEmitter } = require('events');

const bench = common.createBenchmark(main, {
  listeners: [33, 100, 1000],
  position: ['first', 'last'],
  n: [1e6],
});

function main({ listeners, position, n }) {
  const ee = new EventEmitter();
  ee.setMaxListeners(0);
  const list = Array.from({ length: listeners }, () => () => {});
  for (const f of list) ee.on('dummy', f);
  bench.start();
  for (let i = 0; i < n; i++) {
    const f = list[position === 'first' ? i % listeners : listeners - 1];
    ee.removeListener('dummy', f);
    ee.on('dummy', f);
  }
  bench.end(n);
}
