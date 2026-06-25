/* ============================================================
   DESI HIGH SCHOOL — Main JavaScript
   dhs-scripts.js  |  Thimphu, Kingdom of Bhutan
   ============================================================ */

'use strict';

/* ─────────────────────────────────────────
   TOAST NOTIFICATION
───────────────────────────────────────── */
function toast(msg, duration) {
  duration = duration || 2800;
  var el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(function() { el.classList.remove('show'); }, duration);
}

/* ─────────────────────────────────────────
   PAGE NAVIGATION
───────────────────────────────────────── */
function showPage(id) {
  document.querySelectorAll('.page').forEach(function(p) {
    p.classList.remove('active');
  });
  var target = document.getElementById(id);
  if (target) target.classList.add('active');
  window.scrollTo(0, 0);
}

function scrollToId(id) {
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ─────────────────────────────────────────
   PORTAL PANEL SWITCHING
   prefix: 's' = student, 'a' = admin, 't' = teacher
───────────────────────────────────────── */
function showPanel(prefix, panelId, evt) {
  var map = { s: 'student', a: 'admin', t: 'teacher' };
  var dashName = map[prefix] || prefix;
  var dashboard = document.getElementById('page-' + dashName + '-dashboard');
  if (!dashboard) return;

  dashboard.querySelectorAll('.panel').forEach(function(p) {
    p.classList.remove('active');
  });
  dashboard.querySelectorAll('.sidebar-link').forEach(function(l) {
    l.classList.remove('active');
  });

  var panel = document.getElementById(panelId);
  if (panel) panel.classList.add('active');

  var link = evt && (evt.currentTarget || evt.target);
  if (link && link.classList.contains('sidebar-link')) {
    link.classList.add('active');
  }
}

/* ─────────────────────────────────────────
   TEACHER SUBJECT TABS
───────────────────────────────────────── */
function switchTeacherTab(el, panelId) {
  var parent = el.closest('.panel') || el.closest('.portal-main');
  if (!parent) return;
  parent.querySelectorAll('.teacher-tab').forEach(function(t) {
    t.classList.remove('active');
  });
  parent.querySelectorAll('.teacher-panel').forEach(function(p) {
    p.classList.remove('active');
  });
  el.classList.add('active');
  var target = document.getElementById(panelId);
  if (target) target.classList.add('active');
}

/* ─────────────────────────────────────────
   STUDENT LOGIN
───────────────────────────────────────── */
function loginStudent() {
  var sid = document.getElementById('s-id');
  var spw = document.getElementById('s-pw');
  if (!sid || !spw || !sid.value.trim() || !spw.value.trim()) {
    toast('⚠️ Please enter your Student ID and Password');
    return;
  }
  toast('✅ Login successful! Welcome back, Pema!');
  setTimeout(function() { showPage('page-student-dashboard'); }, 700);
}

/* ─────────────────────────────────────────
   STUDENT ASSIGNMENT SUBMISSION
───────────────────────────────────────── */
function submitAssignment(input, id) {
  if (!input.files || !input.files[0]) return;
  var fileName = input.files[0].name;
  toast('✅ "' + fileName + '" submitted! It cannot be edited or deleted.');

  var card = input.closest('.assignment-card');
  if (card) {
    var badge = card.querySelector('.badge');
    if (badge) {
      badge.textContent = '✓ Submitted';
      badge.className = 'badge badge-green';
    }
    var label = card.querySelector('label');
    if (label) {
      label.style.opacity = '0.45';
      label.style.pointerEvents = 'none';
      label.title = 'Already submitted — cannot re-upload';
    }
    input.disabled = true;
  }
}

/* ─────────────────────────────────────────
   TEACHER — RESOURCE UPLOAD
───────────────────────────────────────── */
function uploadResource(input) {
  if (!input.files || !input.files[0]) return;
  toast('📎 "' + input.files[0].name + '" ready. Click "Share with Students" to publish.');
}

function uploadResourceBtn() {
  var titleEl = document.getElementById('res-title');
  var title = titleEl && titleEl.value.trim();
  if (!title) {
    toast('⚠️ Please enter a resource title and select a file first.');
    return;
  }
  toast('✅ "' + title + '" shared with students successfully!');
  titleEl.value = '';
}

/* ─────────────────────────────────────────
   TEACHER — PUBLISH RESULTS
───────────────────────────────────────── */
function publishResults() {
  toast('✅ Results published! Students can now view their marks.');
}

/* ─────────────────────────────────────────
   TEACHER — CREATE ASSIGNMENT
───────────────────────────────────────── */
function createAssignment() {
  var titleEl = document.getElementById('asgn-title');
  var title = titleEl && titleEl.value.trim();
  if (!title) {
    toast('⚠️ Please enter an assignment title.');
    return;
  }
  toast('📝 Assignment "' + title + '" published to students!');
  titleEl.value = '';
}

/* ─────────────────────────────────────────
   ADMIN — POST NOTICE
───────────────────────────────────────── */
function postNotice() {
  var titleEl = document.getElementById('notice-title');
  var bodyEl  = document.getElementById('notice-body');
  var title = titleEl && titleEl.value.trim();
  if (!title) {
    toast('⚠️ Please enter a notice title and content.');
    return;
  }
  toast('📢 Notice "' + title + '" posted to all students!');
  if (titleEl) titleEl.value = '';
  if (bodyEl)  bodyEl.value  = '';
}

/* ─────────────────────────────────────────
   AUTO-CALCULATE GRADE WHEN MARKS CHANGE
───────────────────────────────────────── */
function calcGrade(pct) {
  if (pct >= 80) return { letter: 'A',  cls: 'grade-A' };
  if (pct >= 65) return { letter: 'B+', cls: 'grade-B' };
  if (pct >= 50) return { letter: 'B',  cls: 'grade-B' };
  if (pct >= 40) return { letter: 'C',  cls: 'grade-C' };
  return           { letter: 'D',  cls: 'grade-D' };
}

/* ─────────────────────────────────────────
   DOM-READY INITIALISATION
───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {

  /* Enter key on student login */
  ['s-id', 's-pw'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') loginStudent();
    });
  });

  /* Keyboard accessibility for sidebar links */
  document.querySelectorAll('.sidebar-link').forEach(function(link) {
    link.setAttribute('tabindex', '0');
    link.setAttribute('role', 'button');
    link.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        link.click();
      }
    });
  });

  /* Live grade recalculation in teacher results table */
  document.querySelectorAll('table input[type="number"][data-max]').forEach(function(input) {
    input.addEventListener('input', function() {
      var row = input.closest('tr');
      if (!row) return;
      var gradeCell = row.querySelector('.grade-A, .grade-B, .grade-C, .grade-D');
      if (!gradeCell) return;
      var val = parseInt(input.value, 10);
      var max = parseInt(input.dataset.max || '100', 10);
      var pct = isNaN(val) ? 0 : Math.min(100, Math.max(0, (val / max) * 100));
      var g = calcGrade(pct);
      gradeCell.textContent = g.letter;
      gradeCell.className   = g.cls;
    });
  });

  /* Drag-and-drop highlight on upload zones */
  document.querySelectorAll('.upload-zone').forEach(function(zone) {
    zone.addEventListener('dragover', function(e) {
      e.preventDefault();
      zone.style.borderColor = 'var(--gold)';
      zone.style.background  = '#EEF4FF';
    });
    ['dragleave', 'drop'].forEach(function(ev) {
      zone.addEventListener(ev, function(e) {
        e.preventDefault();
        zone.style.borderColor = '';
        zone.style.background  = '';
        if (ev === 'drop' && e.dataTransfer && e.dataTransfer.files[0]) {
          toast('📎 "' + e.dataTransfer.files[0].name + '" dropped. Click Share to publish.');
        }
      });
    });
  });

  /* Smooth active nav highlight on homepage scroll */
  var homePage = document.getElementById('page-home');
  if (homePage) {
    var anchors = ['about', 'programs', 'news'];
    window.addEventListener('scroll', function() {
      if (!homePage.classList.contains('active')) return;
      anchors.forEach(function(id) {
        var sec = document.getElementById(id);
        if (!sec) return;
        var links = homePage.querySelectorAll('.nav-links a[onclick*="' + id + '"]');
        links.forEach(function(a) {
          var inView = window.scrollY >= sec.offsetTop - 140;
          a.style.color = inView ? 'var(--gold)' : '';
        });
      });
    });
  }

});

/* ─────────────────────────────────────────
   SECTION NAVIGATION (inline pages within home)
   Called from nav dropdowns for Admissions,
   Staff Profile, Class Teacher, Subject Info, Links
───────────────────────────────────────── */
function showSection(id) {
  /* hide all dynamic content sections */
  document.querySelectorAll('.content-section').forEach(function(s) {
    s.classList.remove('active');
  });

  var target = document.getElementById(id);
  if (!target) return;

  /* show dynamic container, hide static homepage blocks */
  var dynWrap = document.getElementById('dynamic-sections');
  if (dynWrap) dynWrap.style.display = 'block';

  ['about', 'programs', 'news'].forEach(function(sid) {
    var el = document.getElementById(sid);
    if (el) el.style.display = 'none';
  });
  document.querySelectorAll('.gnh-strip, .cta-band, .programs-bg').forEach(function(el) {
    el.style.display = 'none';
  });

  target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
