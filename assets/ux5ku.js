// UX5KU Unified Header + Footer Injection
(function() {
  // Compute relative path to root
  var path = window.location.pathname;
  // Remove trailing /index.html
  path = path.replace(/\/index\.html$/, '/');
  // Count directory depth
  var depth = path.split('/').filter(function(s){return s.length > 0;}).length;
  // For section pages (/anytone/, /dmr/), depth is 1
  // For subsections (/category/soft_for_amator/svxlink/), depth is 3
  // Compute prefix
  var prefix = '';
  // If we're at a file like /software/index.html, depth from URL
  if (path === '/' || path === '/index.html') {
    prefix = '';
  } else {
    prefix = '../'.repeat(depth);
    if (prefix === '') prefix = './';
  }
  // Ensure prefix ends with /
  if (prefix && !prefix.endsWith('/')) prefix += '/';
  
  // Build menu items - relative URLs
  var menuItems = [
    {href: prefix + 'index.html', label: 'Головна'},
    {href: prefix + 'anytone/index.html', label: 'AnyTone'},
    {href: prefix + 'baofeng/index.html', label: 'Baofeng'},
    {href: prefix + 'zastone/index.html', label: 'Zastone'},
    {href: prefix + 'tyt/index.html', label: 'TYT'},
    {href: prefix + 'icom/index.html', label: 'Icom'},
    {href: prefix + 'dmr/index.html', label: 'DMR'},
    {href: prefix + 'echolink/index.html', label: 'EchoLink'},
    {href: prefix + 'software/index.html', label: 'Софт'},
    {href: prefix + 'dovid_pos/index.html', label: 'Довідник'},
    {href: prefix + 'my-log-book/index.html', label: 'Log Book'}
  ];
  
  // Determine active menu
  var currentPath = window.location.pathname.replace(/\/index\.html$/, '/');
  
  var menuHtml = menuItems.map(function(item) {
    // Compute absolute path for comparison
    var abs = item.href.replace(/^\.\.\//g, '/').replace(/\.\.\/?/g, '');
    if (abs.startsWith('/')) abs = abs;
    else abs = '/' + abs;
    // Simpler: just check label
    var isActive = false;
    if (currentPath === '/' && item.label === 'Головна') isActive = true;
    else if (currentPath.startsWith('/anytone') && item.label === 'AnyTone') isActive = true;
    else if (currentPath.startsWith('/baofeng') && item.label === 'Baofeng') isActive = true;
    else if (currentPath.startsWith('/zastone') && item.label === 'Zastone') isActive = true;
    else if (currentPath.startsWith('/tyt') && item.label === 'TYT') isActive = true;
    else if (currentPath.startsWith('/icom') && item.label === 'Icom') isActive = true;
    else if (currentPath.startsWith('/dmr') && item.label === 'DMR') isActive = true;
    else if (currentPath.startsWith('/echolink') && item.label === 'EchoLink') isActive = true;
    else if (currentPath.startsWith('/software') && item.label === 'Софт') isActive = true;
    else if (currentPath.startsWith('/category') && item.label === 'Софт') isActive = true;
    else if (currentPath.startsWith('/dovid_pos') && item.label === 'Довідник') isActive = true;
    else if (currentPath.startsWith('/my-log-book') && item.label === 'Log Book') isActive = true;
    return '<li><a href="' + item.href + '"' + (isActive ? ' class="active"' : '') + '>' + item.label + '</a></li>';
  }).join('');
  
  // Build header HTML
  var headerHtml = 
    '<header class="ux5ku-header">' +
      '<nav class="ux5ku-nav">' +
        '<a href="' + prefix + 'index.html" class="ux5ku-logo">UX5KU<span>.github.io</span></a>' +
        '<ul class="ux5ku-menu" id="ux5kuMenu">' + menuHtml + '</ul>' +
        '<button class="ux5ku-toggle" onclick="document.getElementById(\'ux5kuMenu\').classList.toggle(\'active\')">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</nav>' +
    '</header>';
  
  // Build footer HTML
  var footerHtml = 
    '<footer class="ux5ku-footer">' +
      '<p>© 2024-2026 UX5KU — Сайт радіоаматора. Радіоаматорський зв\'язок, огляди, інструкції.</p>' +
      '<p><a href="' + prefix + 'index.html">Головна</a> | ' +
      '<a href="https://github.com/ux5ku" target="_blank">GitHub</a> | ' +
      '<a href="' + prefix + 'korisni-veb-sayti-dlya-radioamatoriv/index.html">Корисні посилання</a></p>' +
    '</footer>';
  
  // Insert header at start of body
  document.addEventListener('DOMContentLoaded', function() {
    document.body.insertAdjacentHTML('afterbegin', headerHtml);
    document.body.insertAdjacentHTML('beforeend', footerHtml);
    
    // Force our CSS to override WordPress
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = prefix + 'assets/ux5ku.css';
    document.head.appendChild(link);
  });
})();
