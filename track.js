/* Lead tracking for PostHog.
   lead_form_submitted  - a visitor submits one of the site forms. Sent from the
                          /thanks page after Netlify accepts the form, because an
                          event sent at submit is lost when the page navigates away.
   phone_call_clicked   - a visitor taps or clicks a phone link

   Internal traffic: open any page with ?internal=1 once on each browser and
   device you use. That browser is then marked as internal and filtered out of
   PostHog reports. ?internal=0 undoes it. */
(function () {
  var LEAD_KEY = 'bh_lead_form';

  function send(name, props, beacon) {
    if (!window.posthog || !window.posthog.capture) return;
    props = props || {};
    props.page = location.pathname;
    try {
      window.posthog.capture(name, props, beacon ? { transport: 'sendBeacon' } : undefined);
    } catch (e) {}
  }

  // Mark or unmark this browser as internal.
  var flag = new URLSearchParams(location.search).get('internal');
  if ((flag === '1' || flag === '0') && window.posthog && window.posthog.setPersonProperties) {
    try {
      window.posthog.setPersonProperties({ $internal_or_test_user: flag === '1' });
    } catch (e) {}
  }

  // On submit, remember which form was sent.
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.matches || !f.matches('form[data-netlify]')) return;
    var trap = f.querySelector('[name="website"]');
    if (trap && trap.value) return; // honeypot filled: spam, not a lead
    try {
      sessionStorage.setItem(LEAD_KEY, JSON.stringify({
        form_name: f.getAttribute('name'),
        form_page: location.pathname
      }));
    } catch (e) {}
  }, true);

  // On the thanks page, count the lead once.
  if (location.pathname.replace(/\/$/, '') === '/thanks') {
    var lead = null;
    try {
      lead = JSON.parse(sessionStorage.getItem(LEAD_KEY) || 'null');
      sessionStorage.removeItem(LEAD_KEY);
    } catch (e) {}
    if (lead) send('lead_form_submitted', lead);
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (!a) return;
    var where = a.closest('header') ? 'header' : a.closest('footer') ? 'footer'
      : a.classList.contains('callbar') ? 'mobile call bar' : 'page body';
    send('phone_call_clicked', { placement: where }, true);
  }, true);
})();
