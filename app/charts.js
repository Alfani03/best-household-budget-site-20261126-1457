// Drawing for the site's charts. No library: a donut is painted on a
// <canvas> and the category bars are plain HTML whose widths come from the
// same numbers, so the picture and the figures always agree.

export function drawDonut(canvas, slices) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const centre = size / 2;
  const radius = centre - 8;
  const hole = radius * 0.58;
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  ctx.clearRect(0, 0, size, size);
  if (!total) {
    ctx.beginPath();
    ctx.arc(centre, centre, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#e7e0d2';
    ctx.fill();
    return;
  }
  let start = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(centre, centre);
    ctx.arc(centre, centre, radius, start, start + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    start += sweep;
  }
  ctx.beginPath();
  ctx.arc(centre, centre, hole, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf8';
  ctx.fill();
}

export function barRow(label, value, max, color, note) {
  const width = max > 0 ? Math.max(2, Math.round((value / max) * 100)) : 0;
  return `<div class="bar-row">
    <span class="bar-label">${label}</span>
    <span class="bar-track"><span class="bar-fill" style="width:${width}%;background:${color}"></span></span>
    <span class="bar-value">${value}</span>
    ${note ? `<span class="bar-note">${note}</span>` : ''}
  </div>`;
}

export function donutLegend(slices) {
  return `<ul class="legend">${slices
    .map(
      (slice) => `<li><span class="swatch" style="background:${slice.color}"></span>${slice.label}<strong>${slice.value}</strong></li>`,
    )
    .join('')}</ul>`;
}
