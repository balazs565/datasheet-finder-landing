/**
 * heroPrint — draws the crumple sheet's texture as a facsimile of the REAL
 * hero: it measures the live (hidden but laid-out) hero DOM inside the intro
 * card and redraws each element at its exact position, font and color on a
 * dark paper stock. Because the print and the page share geometry, the
 * canvas → DOM handoff needs no wash or scribble disguise — the sheet
 * flattens into a page that already *is* the page.
 *
 * Wrapped text is handled per rendered line (Range#getClientRects), never by
 * the union box, so multi-line headlines land exactly where the DOM puts
 * them. Stock is deliberately a few steps lighter than the page background
 * (#161b26 vs #04060d) so the paper reads as a material while crumpled.
 */

export const PAPER_STOCK = '#161b26';

export function drawHeroPrint(canvas: HTMLCanvasElement, cardInner: HTMLElement): boolean {
  const hero = cardInner.querySelector('section');
  if (!hero) return false;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // The card may currently be scaled (0.82) — convert measured rects back
  // into unscaled layout coordinates so they match the full-bleed end state.
  const cardRect = cardInner.getBoundingClientRect();
  if (cardRect.width === 0) return false;
  const k = cardRect.width / vw;
  const local = (r: DOMRect) => ({
    x: (r.left - cardRect.left) / k,
    y: (r.top - cardRect.top) / k,
    w: r.width / k,
    h: r.height / k,
  });

  // NOTE: computed styles report LAYOUT pixels (transforms don't affect
  // them), so fonts are used as-is; only rects need un-scaling by k.
  const fontOf = (cs: CSSStyleDeclaration) =>
    `${cs.fontWeight} ${parseFloat(cs.fontSize)}px ${cs.fontFamily}`;

  const setSpacing = (cs: CSSStyleDeclaration) => {
    try {
      (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
        cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    } catch {
      /* older canvas impls — width drift is acceptable */
    }
  };

  /** Metrics-true vertical centring of a line of text inside a line box. */
  const baselineIn = (text: string, y: number, h: number) => {
    const m = ctx.measureText(text);
    return y + (h + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  };

  /**
   * Draws a text node line-by-line: one fillText per rendered line rect,
   * with words assigned to lines by measured width. Handles wrapping
   * headlines/paragraphs exactly where the DOM wrapped them.
   */
  const drawNodeText = (node: Node | null, styleSource: Element, color?: string) => {
    if (!node) return;
    const cs = getComputedStyle(styleSource);
    ctx.font = fontOf(cs);
    setSpacing(cs);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = color ?? cs.color;

    let text = (node.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (cs.textTransform === 'uppercase') text = text.toUpperCase();
    const words = text.split(' ');

    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = Array.from(range.getClientRects()).filter((r) => r.width > 2 && r.height > 2);
    if (!rects.length) return;

    let wi = 0;
    for (let li = 0; li < rects.length && wi < words.length; li++) {
      const r = local(rects[li]);
      let line = words[wi++];
      if (li === rects.length - 1) {
        while (wi < words.length) line += ` ${words[wi++]}`;
      } else {
        const maxW = r.w * 1.03 + 4;
        while (wi < words.length && ctx.measureText(`${line} ${words[wi]}`).width <= maxW) {
          line += ` ${words[wi++]}`;
        }
      }
      ctx.fillText(line, r.x, baselineIn(line, r.y, r.h));
    }
  };

  /** Single-line element shorthand (labels, values, captions). */
  const drawText = (el: Element | null, opts?: { color?: string; align?: 'left' | 'right' }) => {
    if (!el) return;
    const r = local(el.getBoundingClientRect());
    const cs = getComputedStyle(el);
    let text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (cs.textTransform === 'uppercase') text = text.toUpperCase();
    ctx.font = fontOf(cs);
    setSpacing(cs);
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = opts?.color ?? cs.color;
    const y = baselineIn(text, r.y, r.h);
    if (opts?.align === 'right') {
      ctx.textAlign = 'right';
      ctx.fillText(text, r.x + r.w, y);
      ctx.textAlign = 'left';
    } else {
      ctx.fillText(text, r.x, y);
    }
  };

  const rectOf = (el: Element | null) => (el ? local(el.getBoundingClientRect()) : null);

  // ---- paper stock ----------------------------------------------------------
  ctx.clearRect(0, 0, vw, vh);
  ctx.fillStyle = PAPER_STOCK;
  ctx.fillRect(0, 0, vw, vh);

  // ---- eyebrow + headline ---------------------------------------------------
  drawText(hero.querySelector('p.font-mono'));

  const h1 = hero.querySelector('h1');
  if (h1) {
    const line1 = Array.from(h1.childNodes).find(
      (n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim(),
    );
    drawNodeText(line1 ?? null, h1);

    const accent = h1.querySelector('span');
    if (accent) {
      const accentColor = getComputedStyle(accent).color;
      drawNodeText(accent.childNodes[0] ?? null, h1, accentColor);
      const underline = accent.querySelector('span');
      if (underline) {
        const ur = local(underline.getBoundingClientRect());
        const grad = ctx.createLinearGradient(ur.x, 0, ur.x + ur.w, 0);
        grad.addColorStop(0, 'rgba(103,232,249,0.7)');
        grad.addColorStop(1, 'rgba(103,232,249,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(ur.x, ur.y, ur.w, Math.max(ur.h, 1));
      }
    }
  }

  const body = hero.querySelector('p.text-lg');
  if (body) drawNodeText(body.firstChild, body);

  // ---- CTA buttons ------------------------------------------------------------
  hero.querySelectorAll('a').forEach((a, i) => {
    if (i > 1) return;
    const r = local(a.getBoundingClientRect());
    const cs = getComputedStyle(a);
    if (i === 0) {
      ctx.fillStyle = cs.backgroundColor;
      ctx.fillRect(r.x, r.y, r.w, r.h);
    } else {
      ctx.strokeStyle = cs.borderColor;
      ctx.lineWidth = 1;
      ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
    }
    const label = (a.textContent ?? '').trim().toUpperCase();
    ctx.font = fontOf(cs);
    setSpacing(cs);
    ctx.fillStyle = i === 0 ? '#04060d' : cs.color;
    ctx.textAlign = 'center';
    ctx.fillText(label, r.x + r.w / 2 + 8, baselineIn(label, r.y, r.h));
    ctx.textAlign = 'left';
  });

  // ---- readout strip ------------------------------------------------------------
  const dl = hero.querySelector('dl');
  if (dl) {
    const r = local(dl.getBoundingClientRect());
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(r.x, r.y);
    ctx.lineTo(r.x + r.w, r.y);
    ctx.moveTo(r.x, r.y + r.h);
    ctx.lineTo(r.x + r.w, r.y + r.h);
    ctx.stroke();
    Array.from(dl.children).forEach((cell, i) => {
      // Each cell: sr-only <dt>, then <dd> value and <dd> label.
      const dds = cell.querySelectorAll('dd');
      drawText(dds[0] ?? null);
      drawText(dds[1] ?? null);
      if (i > 0) {
        const cr = local(cell.getBoundingClientRect());
        ctx.beginPath();
        ctx.moveTo(cr.x, cr.y + 4);
        ctx.lineTo(cr.x, cr.y + cr.h - 4);
        ctx.stroke();
      }
    });
  }

  // ---- search console ------------------------------------------------------------
  const panel = hero.querySelector('[role="img"]');
  if (panel) {
    const pr = rectOf(panel)!;
    ctx.fillStyle = 'rgba(7,11,22,0.82)';
    ctx.fillRect(pr.x, pr.y, pr.w, pr.h);
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.strokeRect(pr.x + 0.5, pr.y + 0.5, pr.w - 1, pr.h - 1);

    const header = panel.children[0] as HTMLElement | undefined;
    if (header) {
      const hr = rectOf(header)!;
      ctx.beginPath();
      ctx.moveTo(hr.x, hr.y + hr.h);
      ctx.lineTo(hr.x + hr.w, hr.y + hr.h);
      ctx.stroke();
      const labels = header.querySelectorAll('span');
      drawText(labels[0] ?? null);
      drawText(labels[labels.length - 1] ?? null);
    }

    const bodyWrap = panel.children[1] as HTMLElement | undefined;
    const queryBar = bodyWrap?.children[0] as HTMLElement | undefined;
    if (queryBar) {
      const qr = rectOf(queryBar)!;
      ctx.strokeStyle = 'rgba(103,232,249,0.35)';
      ctx.strokeRect(qr.x + 0.5, qr.y + 0.5, qr.w - 1, qr.h - 1);
      const cy = qr.y + qr.h / 2;
      ctx.beginPath();
      ctx.arc(qr.x + 24, cy - 2, 6, 0, Math.PI * 2);
      ctx.moveTo(qr.x + 29, cy + 3);
      ctx.lineTo(qr.x + 34, cy + 8);
      ctx.stroke();
      ctx.font = '500 14px "IBM Plex Mono", Consolas, monospace';
      ctx.fillStyle = 'rgba(226,232,240,0.92)';
      ctx.textBaseline = 'middle';
      ctx.fillText('Dell PowerEdge R760', qr.x + 46, cy);
      ctx.textBaseline = 'alphabetic';
    }
    const results = bodyWrap?.children[1] as HTMLElement | undefined;
    if (results) {
      const rr = rectOf(results)!;
      const titles = ['PowerEdge R760 Spec Sheet', 'R760 Technical Guide', 'R760 Installation Manual'];
      for (let i = 0; i < 3; i++) {
        const ry = rr.y + 30 + i * 62;
        if (ry + 54 > rr.y + rr.h) break;
        ctx.fillStyle = 'rgba(255,255,255,0.04)';
        ctx.fillRect(rr.x + 4, ry, rr.w - 8, 54);
        ctx.fillStyle = 'rgba(34,211,238,0.14)';
        ctx.fillRect(rr.x + 16, ry + 11, 32, 32);
        ctx.font = '600 13px "Space Grotesk", "Segoe UI", sans-serif';
        ctx.fillStyle = 'rgba(241,245,249,0.92)';
        ctx.fillText(titles[i], rr.x + 62, ry + 25);
        ctx.font = '500 10px "IBM Plex Mono", Consolas, monospace';
        ctx.fillStyle = 'rgba(148,163,184,0.7)';
        ctx.fillText('✓ dell.com', rr.x + 62, ry + 44);
      }
    }
  }

  // ---- fig caption ------------------------------------------------------------
  drawText(hero.querySelector('p.text-right'), { align: 'right' });

  return true;
}
