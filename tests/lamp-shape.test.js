import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

// 點亮的燈有一圈外擴的光（box-shadow 的第四個數字）。圓角 50% 但寬高不一樣時，
// Safari（WebKit）會把這圈光畫成方的，Chrome 看不出來（2026-12-26 發現；當時是 34×32）
describe('燈的形狀', () => {
  const css = readFileSync('css/style.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const rule = (selector) => {
    const found = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(([, s]) => s.trim() === selector);
    if (!found) throw new Error(`css/style.css 沒有 ${selector}`);
    return found[2];
  };
  const px = (body, name) => Number(new RegExp(`(?:^|[\\s;])${name}:\\s*(\\d+)px`).exec(body)?.[1]);

  it('燈是正圓：寬和高一樣', () => {
    const lamp = rule('.lamp');
    expect(lamp).toContain('border-radius: 50%');
    expect(px(lamp, 'width')).toBeGreaterThan(0);
    expect(px(lamp, 'height')).toBe(px(lamp, 'width'));
  });

  it('點亮的燈只有一種顏色，和頂列的燈一樣是暖黃色；過失的清單沒有另外的顏色', () => {
    expect(rule('.lamp.lit')).toContain('background: var(--lamp-gold)');
    expect(rule('.tb-lamps::before')).toContain('background: var(--lamp-gold)');
    expect(css).not.toMatch(/\.tone-evil[^{]*\.lamp/);
  });
});
