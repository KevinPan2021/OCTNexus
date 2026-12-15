// Talks to the OCTNexus Apps Script with JSON POSTs (text/plain, so no CORS preflight; no cookies are sent).
var OCTNEXUS_SERVER = 'https://script.google.com/macros/s/AKfycbzzxHsWQQ5liiECFxbX4nUsCAix-M44_p1_PGh-ao6yeHBpzF7bjEHPrwV9irS9sODWkg/exec';

function octnexusCall(request) {
  return fetch(OCTNEXUS_SERVER, {method: 'POST', body: JSON.stringify(request), credentials: 'omit'})
    .then(function (response) { return response.json(); })
    .catch(function () { throw new Error('The server could not be reached. Check your connection and try again.'); })
    .then(function (reply) {
      if (!reply.ok) throw new Error(reply.error || 'Something went wrong');
      return reply;
    });
}

function octnexusParam(name) { return new URLSearchParams(location.search).get(name) || ''; }
