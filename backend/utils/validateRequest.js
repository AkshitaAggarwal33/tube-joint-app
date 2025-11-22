// small helper if you later want validation
function requireFields(obj, fields = []) {
  const missing = fields.filter(f => obj[f] === undefined);
  if (missing.length) {
    throw new Error('Missing fields: ' + missing.join(', '));
  }
}

module.exports = { requireFields };
