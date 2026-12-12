# Changelog

## 0.1.2 (2026-11-15)

- Publish the current liquid-glass lifecycle, configurable author-site links and contextual exits previously available in source only.
- Include patched runtime CSS/YAML parsers and preserve independent npm consumer installation without Git-hook side effects.
- Document migration from a local/submodule theme to a locked npm dependency without overwriting personal configuration.
- Upgrade development test/coverage tools and patched glob/minimatch ranges; remove the obsolete stylelint-stylus dependency chain that can rewrite valid mixins incorrectly.
- Validate actual Hexo Stylus compilation, stylesheet existence and CSS parsing, rather than relying on a successful process exit alone. Retain JavaScript lint and unit/consumer coverage.
- Add adaptive SVG/multi-resolution favicon and app icons, root-aware manifest metadata and font-independent SVG search/theme controls.
- Preserve the existing theme CSS. No automatic style formatter changes are included.

Hexo/hexo-util currently retain the upstream low-severity deepmerge advisory; no incompatible forced downgrade is applied.
