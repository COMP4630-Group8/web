const fs = require('fs');
const moment = require('moment');
const crypto = require('crypto');
const words = require('./words.json');

const isTokenExpired = exp_date => {
    const now = moment.utc();
    const expiryDate = moment.utc(exp_date);
    return expiryDate.isBefore(now);
}

const generateInviteCode = (length = 8) => {
    const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < length; i++) {
        code += ALPHABET[crypto.randomInt(0, ALPHABET.length)];
    }
    return code;
}

const isBetweenTimeWindow = (startDateIso, endDateIso) => {
  const now = moment();
  const start = moment(startDateIso);
  const end = moment(endDateIso);
  if (!start.isValid() || !end.isValid()) {
    throw new Error("Invalid start or end ISO 8601 date string");
  }
  return now.isBetween(start, end, undefined, "[]");
}

const secureRandomIndex = (max) => {
    let byteLength = 4;
    let maxUint32 = 0xffffffff;
    let limit = maxUint32 - (maxUint32 % max);
    let randomUint;
    while (true) {
      let buf = crypto.randomBytes(byteLength);
      randomUint = buf.readUInt32BE(0);
      if (randomUint < limit) {
        return randomUint % max;
      }
    }
}

const generateKeyphrase = () => {
    let count = 12; // word length
    let picked = [];
    for (let i = 0; i < count; i++) {
        let idx = secureRandomIndex(words.length);
        picked.push(words[idx]);
    }
    return picked.join(' ');
}

module.exports = {
    isTokenExpired,
    generateInviteCode,
    isBetweenTimeWindow,
    generateKeyphrase
}