import { describe, expect, it } from 'vitest';
import { isIconResource } from './iconResources';

describe('icon set resources', () => {
  it('takes the icon sets among the dashboard resources', () => {
    expect(isIconResource({ url: '/local/community/hass-hue-icons/hass-hue-icons.js?v=3844345221253', type: 'module' })).toBe(true);
    expect(isIconResource({ url: '/local/community/custom-brand-icons/custom-brand-icons.js?v=1', type: 'module' })).toBe(true);
    expect(isIconResource({ url: '/better_lighting_panel/better_lighting_icons.js?v=97a1', type: 'module' })).toBe(true);
    expect(isIconResource({ url: '/local/simple-icons.js', type: 'js' })).toBe(true);
  });

  it('leaves the cards and styles to the dashboards', () => {
    expect(isIconResource({ url: '/local/community/lovelace-mushroom/mushroom.js?v=4', type: 'module' })).toBe(false);
    expect(isIconResource({ url: '/better_lighting_panel/better_lighting_card.js?v=9', type: 'module' })).toBe(false);
    expect(isIconResource({ url: '/local/icon-card.js', type: 'module' })).toBe(false);
    expect(isIconResource({ url: '/local/icons.css', type: 'css' })).toBe(false);
  });
});
