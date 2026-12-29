/* contact.js — validation + mailto delivery (works on any static host; no backend needed) */
(function (F) {
  F.pages.contact = {
    render: function () {
      var S = window.SITE;
      document.getElementById('cinfo').innerHTML =
        '<li><span class="mono dim">Email</span><a href="mailto:' + S.email + '">' + S.email + '</a></li>' +
        '<li><span class="mono dim">Phone / WhatsApp</span><a href="' + S.whatsapp + '" target="_blank" rel="noopener noreferrer">' + S.phone + '</a></li>' +
        '<li><span class="mono dim">Location</span><span class="v">' + S.location + '</span></li>';
      document.getElementById('csocial').innerHTML = S.social.map(function (s) { return '<a href="' + s.href + '" target="_blank" rel="noopener noreferrer">' + s.label + ' ↗</a>'; }).join('');
      var cp = document.getElementById('contact-photo'); cp.src = F.layout.photo('contact', 0); cp.onerror = function () { cp.onerror = null; cp.src = 'assets/images/ajmal-portrait.webp'; };
      var form = document.getElementById('contact-form'), status = document.getElementById('form-status');
      form.addEventListener('submit', function (e) {
        e.preventDefault(); var ok = true, d = {};
        form.querySelectorAll('.field').forEach(function (f) {
          var i = f.querySelector('input,select,textarea'), err = f.querySelector('.err'); d[i.name] = i.value.trim(); var bad = false, m = '';
          if (i.required && !d[i.name]) { bad = true; m = 'Required'; } else if (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(d[i.name])) { bad = true; m = 'Enter a valid email'; }
          f.classList.toggle('is-bad', bad); err.textContent = m; if (bad) ok = false;
        });
        if (!ok) { status.style.color = 'var(--accent)'; status.textContent = 'Please fix the highlighted fields.'; return; }
        var body = 'Name: ' + d.name + '\nEmail: ' + d.email + '\nService: ' + d.service + '\n\n' + d.message;
        status.style.color = '#7ee0a2'; status.textContent = 'Opening your email app with the message ready to send…';
        location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent('Project enquiry — ' + d.service) + '&body=' + encodeURIComponent(body);
      });
    },
    enter: function () {}
  };
})(window.Folio);
