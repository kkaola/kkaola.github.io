/* global hexo */
'use strict';
hexo.extend.generator.register('aether_manifest', () => {
  const favicon = hexo.theme.config.favicon || {};
  const target = favicon.android_manifest;
  if (!target || /^https?:\/\//i.test(target)) return [];
  const root = hexo.config.root || '/';
  const asset = value => (/^https?:\/\//i.test(value) ? value : root + value.replace(/^\/+/, ''));
  const icons = [
    [favicon.icon_192, '192x192', 'any'],
    [favicon.icon_512, '512x512', 'any'],
    [favicon.maskable, '512x512', 'maskable']
  ].filter(([src]) => src).map(([src, sizes, purpose]) => ({ src: asset(src), sizes, type: 'image/png', purpose }));
  return { path: target.replace(/^\/+/, ''), data: JSON.stringify({
    id              : root, name            : hexo.config.title || 'Aether', short_name      : [...hexo.config.title || 'Aether'].slice(0, 20).join(''),
    start_url       : root, scope           : root, display         : 'standalone',
    background_color: '#f2f5f1', theme_color     : '#365448', icons
  }) };
});
