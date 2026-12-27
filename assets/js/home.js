(() => {
  'use strict';
  // Seven cumulative readings, June to December. Interpolate without inventing peaks.
  const {periods, total} = CP.CONFIG.liveInsights;
  let count = 0;
  const series = periods.map(row => (count += row.reduce((sum, n) => sum + n, 0)));
  const base = series[0];
  const xStep = 190 / (series.length - 1);
  // The final month adds only 39 records. A square-root scale on the
  // remaining difference enlarges those increments in this labelled thumbnail.
  // The full analytics page uses a linear axis.
  const values = series.map(n => 9 + 48 * Math.sqrt((total - n) / Math.max(1, total - base)));
  const slopes = values.slice(1).map((y, i) => y - values[i]);
  const tangent = i => {
    const a = slopes[i-1] ?? slopes[0];
    const b = slopes[i] ?? slopes[slopes.length-1];
    return a * b > 0 ? 2 * a * b / (a + b) : 0;
  };
  const dots = document.getElementById('mini-nodes');
  let line = 'M19 ' + values[0];
  values.forEach((y, i) => {
    const x = 19 + xStep * i;
    if (i) {
      line += ' C' + [x - xStep * 2/3, values[i-1] + tangent(i-1)/3,
        x - xStep/3, y - tangent(i)/3, x, y].join(' ');
    }
    const last = i === values.length-1;
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', y);
    dot.setAttribute('r', last ? 5 : 2.6);
    dot.setAttribute('fill', last ? '#dda04b' : '#fff');
    dot.setAttribute('stroke', last ? '#fff4df' : i < 4 ? '#4a977c' : '#bd9c4c');
    dot.setAttribute('stroke-width', last ? 2.2 : 1.5);
    dots.append(dot);
  });
  document.getElementById('mini-line').setAttribute('d', line);
  document.getElementById('mini-area').setAttribute('d', line + 'V62H19Z');
})();
