/* Lead tracking for PostHog.
   lead_form_submitted  - a visitor submits one of the site forms
   phone_call_clicked   - a visitor taps or clicks a phone link */
(function () {
  function send(name, props) {
    if (!window.posthog || !window.posthog.capture) return;
    props = props || {};
    props.page = location.pathname;
    try {
      window.posthog.capture(name, props, { transport: 'sendBeacon' });
    } catch (e) {}
  }

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.matches || !f.matches('form[data-netlify]')) return;
    var trap = f.querySelector('[name="website"]');
    if (trap && trap.value) return; // honeypot filled: spam, not a lead
    send('lead_form_submitted', { form_name: f.getAttribute('name') });
  }, true);

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (!a) return;
    var where = a.closest('header') ? 'header' : a.closest('footer') ? 'footer'
      : a.classList.contains('callbar') ? 'mobile call bar' : 'page body';
    send('phone_call_clicked', { placement: where });
  }, true);
})();
