// Le robot et son tunnel, en SVG : le même dessin que dans le film (video/src/contenu/Robot.tsx), immobile.
const C = { light: '#F4F8FA', mist: '#9DBBC9', bar: '#5C7C8E', ink: '#0B1420', shade: '#22343F' }
const r = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const wheel = (x, y, size) => `<g transform="translate(${x} ${y})"><circle r="${size}" fill="${C.bar}"/><circle r="${size * 0.62}" fill="${C.ink}"/>${[10, 70, 130].map((d) => `<rect x="${-size * 0.62}" y="${-size * 0.1}" width="${size * 1.24}" height="${size * 0.2}" fill="${C.light}" transform="rotate(${d})"/>`).join('')}</g>`

/** x : milieu du robot. ground : hauteur du sol. k : échelle. */
export const robot = (x, ground, k) => `<g transform="translate(${x} ${ground}) scale(${k})">
  <circle cx="-92" cy="-50" r="46" fill="${C.shade}"/><circle cx="158" cy="-50" r="46" fill="${C.shade}"/>
  <g transform="translate(-96 -150) rotate(-34)">${r(-17, -128, 34, 136, C.mist)}
    <g transform="translate(0 -122) rotate(80)">${r(-13, -124, 26, 132, C.light)}${r(-22, -22, 44, 44, C.bar)}
      <g transform="translate(0 -122) rotate(24)">${r(-21, -16, 42, 18, C.mist)}${r(-25, -52, 11, 40, C.light)}${r(14, -52, 11, 40, C.light)}</g></g>${r(-27, -12, 54, 40, C.bar)}</g>
  <path d="M-206 -74 V-150 H132 L206 -112 V-74 Z" fill="${C.light}"/>${r(-206, -88, 412, 14, C.mist)}
  ${[0, 1, 2, 3].map((i) => r(-184 + i * 26, -134, 12, 32, C.ink)).join('')}
  ${r(70, -226, 16, 80, C.mist)}${r(34, -270, 104, 56, C.light)}${r(110, -260, 28, 36, C.ink)}${r(138, -254, 12, 24, C.mist)}${r(178, -112, 28, 22, '#fff')}
  ${wheel(-128, -52, 52)}${wheel(122, -52, 52)}</g>`

/** Un tunnel vu de côté : des anneaux, des câbles, le sol, et la lumière du phare. */
export const tunnel = ({ w, h }) => {
  const ground = h > 700 ? 690 : 470
  const k = h > 700 ? 1.42 : 1.12
  const x = h > 700 ? 380 : 350
  const lamp = { x: x + 206 * k, y: ground - 101 * k }
  return `<rect width="${w}" height="${h}" fill="${C.ink}"/>
    ${Array.from({ length: 5 }, (_, i) => r(i * 240 - 60, ground - 372 * k, 14, 372 * k, C.shade)).join('')}
    ${r(0, ground - 390 * k, w, 18, C.shade)}${r(0, ground - 340 * k, w, 7, '#36505F')}${r(0, ground - 322 * k, w, 7, '#36505F')}
    <polygon points="${lamp.x},${lamp.y - 12} ${w},${lamp.y - 190 * k} ${w},${ground} ${lamp.x},${lamp.y + 14}" fill="#1D3140"/>
    ${r(0, ground, w, 10, C.bar)}${r(0, ground + 10, w, h, '#101C29')}`
}
