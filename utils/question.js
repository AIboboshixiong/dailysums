const randInt = (min, max) => Math.floor(Math.random()*(max-min+1))+min;
const shuffle = (arr) => arr.sort(()=>Math.random()-0.5);

function buildAdd(max, allowCarry=true) {
  const a = randInt(1, max-1);
  let b = randInt(1, max-a);
  if (!allowCarry) {
    const cap = Math.min(max - a, 9 - (a%10));
    b = Math.max(1, randInt(1, Math.max(1, cap)));
  }
  return { expr: `${a} + ${b} =`, ans: a + b };
}
function buildSub(max, allowBorrow=true) {
  const a = randInt(1, max);
  let b = randInt(1, a);
  if (!allowBorrow) {
    const aUnits = a%10;
    b = Math.min(aUnits, randInt(1, Math.max(1, aUnits)));
    if (b===0) b = 1;
  }
  return { expr: `${a} - ${b} =`, ans: a - b };
}

function buildMix3(max){
  const pattern = randInt(0,2); // 0: a+b+c, 1: a+b-c, 2: a-b+c
  if (pattern===0){
    const a = randInt(1, max-2);
    const b = randInt(1, Math.max(1, max - a - 1));
    const c = randInt(1, Math.max(1, max - a - b));
    return { expr: `${a} + ${b} + ${c} =`, ans: a + b + c };
  } else if (pattern===1){
    const a = randInt(1, max-1);
    const b = randInt(1, Math.max(1, max - a));
    const sum = a + b; // ensure final within [0,max]
    const c = randInt(1, Math.max(1, sum)); // ensure non-negative
    const ans = a + b - c;
    return { expr: `${a} + ${b} - ${c} =`, ans };
  } else {
    const a = randInt(1, max);
    const b = randInt(1, a); // ensure non-negative a-b
    const rem = max - (a - b);
    const c = randInt(1, Math.max(1, rem));
    return { expr: `${a} - ${b} + ${c} =`, ans: a - b + c };
  }
}

function buildMul(maxA, maxB) {
  const a = randInt(1, maxA);
  const b = randInt(1, maxB);
  return { expr: `${a} × ${b} =`, ans: a * b };
}

function buildDiv(maxQuotient, maxDivisor) {
  const b = randInt(1, maxDivisor); // divisor
  const q = randInt(1, maxQuotient); // quotient
  const a = b * q; // dividend
  return { expr: `${a} ÷ ${b} =`, ans: q };
}

function buildUnknown(max, op) {
  // op: 'add' or 'sub'
  if (op === 'add') {
    const a = randInt(1, max-1);
    const b = randInt(1, max-a);
    const c = a + b;
    // 50% chance: a + ( ) = c OR ( ) + b = c
    if (Math.random() < 0.5) {
      return { expr: `${a} + ( ) = ${c}`, ans: b };
    } else {
      return { expr: `( ) + ${b} = ${c}`, ans: a };
    }
  } else {
    // sub: a - b = c
    const a = randInt(1, max);
    const b = randInt(1, a);
    const c = a - b;
    // 50% chance: a - ( ) = c OR ( ) - b = c
    if (Math.random() < 0.5) {
      return { expr: `${a} - ( ) = ${c}`, ans: b };
    } else {
      return { expr: `( ) - ${b} = ${c}`, ans: a };
    }
  }
}

function topicFactory(topicKey) {
  // Map topicKey -> generator config
  
  // Multiplication
  if (topicKey.startsWith("mul")) {
    // mul9 (9x9), mul20 (20x20?) usually mulTable9 means 1-9
    if (topicKey.includes("Table")) {
      const max = parseInt(topicKey.match(/\d+/)[0], 10);
      return () => buildMul(max, max);
    }
    // mul2d1d (2 digit * 1 digit)
    if (topicKey === "mul2d1d") return () => buildMul(99, 9);
    // default
    return () => buildMul(9, 9);
  }

  // Division
  if (topicKey.startsWith("div")) {
    if (topicKey === "divTable9") return () => buildDiv(9, 9);
    if (topicKey === "div2d1d") return () => buildDiv(99, 9); // quotient up to 99? or dividend? usually dividend 2digit, divisor 1digit. 
    // Let's interpret div2d1d as dividend<=100, divisor<=9.
    // buildDiv(maxQuotient, maxDivisor) -> a = b*q. if b<=9, q can be up to 11. 
    return () => buildDiv(10, 9); 
  }

  // Unknown
  if (topicKey.startsWith("unknown")) {
    const max = parseInt(topicKey.match(/\d+/)[0], 10);
    const op = topicKey.includes("Add") ? "add" : "sub";
    return () => buildUnknown(max, op);
  }

  if (topicKey.startsWith("add")) {
    const max = parseInt(topicKey.match(/\d+/)[0], 10);
    const noCarry = /NoCarry/.test(topicKey);
    return () => buildAdd(max, !noCarry);
  }
  if (topicKey.startsWith("sub")) {
    const max = parseInt(topicKey.match(/\d+/)[0], 10);
    const noBorrow = /NoBorrow/.test(topicKey);
    return () => buildSub(max, !noBorrow);
  }
  if (topicKey.startsWith("mix")) {
    const max = parseInt(topicKey.match(/\d+/)[0], 10);
    return () => buildMix3(max);
  }
  // default 20以内加法
  return () => buildAdd(20, true);
}

function makePaper(topicKey, count) {
  const gen = topicFactory(topicKey);
  const qs = Array.from({length: count}).map(()=> gen());
  return qs;
}

module.exports = { makePaper, topicFactory, shuffle };
