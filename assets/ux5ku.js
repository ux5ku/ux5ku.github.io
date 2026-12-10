// UX5KU Unified Header + Footer Injection v2
// Professional navigation menu on ALL pages
(function() {
  function getPrefix() {
    var path = window.location.pathname;
    // Remove /index.html
    path = path.replace(/\/index\.html$/, '/');
    // For root
    if (path === '/' || path === '') return '';
    // Count depth
    var parts = path.split('/').filter(function(s) { return s.length > 0; });
    var depth = parts.length;
    // depth 1 (e.g. /anytone/) → prefix = '../'
    // depth 2 (e.g. /category/soft/) → prefix = '../../'
    return '../'.repeat(depth);
  }
  
  var prefix = getPrefix();
  
  // Build menu items
  var menuItems = [
    {href: prefix + 'index.html', label: 'Головна', match: ['/', '/index.html']},
    {href: prefix + 'anytone/index.html', label: 'AnyTone', match: ['/anytone']},
    {href: prefix + 'baofeng/index.html', label: 'Baofeng', match: ['/baofeng']},
    {href: prefix + 'zastone/index.html', label: 'Zastone', match: ['/zastone']},
    {href: prefix + 'tyt/index.html', label: 'TYT', match: ['/tyt']},
    {href: prefix + 'icom/index.html', label: 'Icom', match: ['/icom']},
    {href: prefix + 'dmr/index.html', label: 'DMR', match: ['/dmr']},
    {href: prefix + 'echolink/index.html', label: 'EchoLink', match: ['/echolink']},
    {href: prefix + 'software/index.html', label: 'Софт', match: ['/software', '/category']},
    {href: prefix + 'dovid_pos/index.html', label: 'Довідники', match: ['/dovid_pos']},
    {href: prefix + 'my-log-book/index.html', label: 'Log Book', match: ['/my-log-book']}
  ];
  
  var currentPath = window.location.pathname.replace(/\/index\.html$/, '/');
  
  var menuHtml = menuItems.map(function(item) {
    var isActive = false;
    for (var i = 0; i < item.match.length; i++) {
      if (currentPath === item.match[i] || 
          (item.match[i] !== '/' && currentPath.indexOf(item.match[i]) === 0)) {
        isActive = true;
        break;
      }
    }
    return '<li><a href="' + item.href + '"' + (isActive ? ' class="active"' : '') + '>' + item.label + '</a></li>';
  }).join('');
  
  // Header HTML
  var headerHtml = 
    '<header class="ux5ku-header">' +
      '<nav class="ux5ku-nav">' +
        '<a href="' + prefix + 'index.html" class="ux5ku-logo">' +
          '<span class="logo-icon">U5K</span>' +
          'UX5KU<span>.github.io</span>' +
        '</a>' +
        '<ul class="ux5ku-menu" id="ux5kuMenu">' + menuHtml + '</ul>' +
        '<button class="ux5ku-toggle" id="ux5kuToggle" aria-label="Меню">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</nav>' +
    '</header>';
  
  // Footer HTML
  var year = new Date().getFullYear();
  var footerHtml = 
    '<footer class="ux5ku-footer">' +
      '<p><strong>UX5KU</strong> — Сайт радіоаматора. Радіоаматорський зв\'язок, огляди, інструкції.</p>' +
      '<p>' +
        '<a href="' + prefix + 'index.html">Головна</a> · ' +
        '<a href="' + prefix + 'software/index.html">Софт</a> · ' +
        '<a href="' + prefix + 'dovid_pos/index.html">Довідники</a> · ' +
        '<a href="https://github.com/ux5ku" target="_blank" rel="noopener">GitHub</a> · ' +
        '<a href="' + prefix + 'korisni-veb-sayti-dlya-radioamatoriv/index.html">Корисні посилання</a>' +
      '</p>' +
      '<p style="opacity: 0.6; font-size: 0.8rem;">© 2024-' + year + ' UX5KU (Оржів, Рівненська область). Всі матеріали українською мовою.</p>' +
    '</footer>';
  
  // Inject on DOM ready
  function inject() {
    // Insert header at top of body
    document.body.insertAdjacentHTML('afterbegin', headerHtml);
    
    // Insert footer at end of body
    document.body.insertAdjacentHTML('beforeend', footerHtml);
    
    // Wrap body content in .ux5ku-content if not already wrapped
    // This ensures proper spacing
    var header = document.querySelector('.ux5ku-header');
    var footer = document.querySelector('.ux5ku-footer');
    
    // Get all direct children of body except our injected elements
    var bodyChildren = Array.prototype.slice.call(document.body.children);
    var contentElements = bodyChildren.filter(function(el) {
      return !el.classList.contains('ux5ku-header') && 
             !el.classList.contains('ux5ku-footer') &&
             el.tagName !== 'SCRIPT' && 
             el.tagName !== 'LINK' &&
             el.tagName !== 'STYLE';
    });
    
    // Create wrapper
    if (contentElements.length > 0 && !document.querySelector('.ux5ku-content')) {
      var wrapper = document.createElement('div');
      wrapper.className = 'ux5ku-content';
      // Insert wrapper after header
      if (header && header.nextSibling) {
        document.body.insertBefore(wrapper, header.nextSibling);
      } else {
        document.body.appendChild(wrapper);
      }
      // Move all content elements into wrapper
      contentElements.forEach(function(el) {
        wrapper.appendChild(el);
      });
    }
    
    // Mobile menu toggle
    var toggle = document.getElementById('ux5kuToggle');
    var menu = document.getElementById('ux5kuMenu');
    if (toggle && menu) {
      toggle.addEventListener('click', function() {
        menu.classList.toggle('active');
      });
    }
    
    // Load our CSS (in case it wasn't linked)
    if (!document.querySelector('link[href*="ux5ku.css"]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = prefix + 'assets/ux5ku.css';
      document.head.appendChild(link);
    }
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
