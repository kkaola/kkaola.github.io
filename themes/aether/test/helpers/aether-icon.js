'use strict';
const Hexo = require('hexo');
const { expect } = require('chai');
const hexo = new Hexo(__dirname, { silent: true });
let icon;
describe('aether_icon', () => {
  before(async () => {
    await hexo.loadPlugin(require.resolve('../../scripts/helpers/aether-icon'));
    icon = hexo.extend.helper.get('aether_icon');
  });
  it('renders accessible, font-independent search/theme controls', () => {
    for (const name of ['search', 'sun', 'moon']) {
      const svg = icon(name);
      expect(svg).to.include('<svg').and.include('aria-hidden="true"').and.include('focusable="false"');
      expect(svg).not.to.include('http://');
    }
  });
  it('rejects unknown names rather than interpolating arbitrary markup', () => {
    expect(icon('constructor')).to.equal('');
    expect(icon('<script>')).to.equal('');
  });
});
