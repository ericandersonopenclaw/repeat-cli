#!/usr/bin/env bun
const s = process.argv.slice(2).join(' ');
const n = parseInt(process.argv[process.argv.length-1]);
if (isNaN(n)) { console.log(s); process.exit(0); }
const str = process.argv.slice(2, -1).join(' ');
console.log(str.repeat(n));
