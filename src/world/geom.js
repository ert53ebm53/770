// Small geometry builder: accumulates vertices with named float attributes and produces a BufferGeometry.
import { BufferGeometry, Float32BufferAttribute, Uint32BufferAttribute } from 'three';

export class GeoBuilder {
  constructor(attrs) {
    // attrs: { name: itemSize }
    this.attrs = attrs; this.data = {}; this.idx = []; this.n = 0;
    this.data.position = [];
    for (const k in attrs) this.data[k] = [];
  }
  // push one vertex: p = [x,y,z], values = { attrName: [..] | number }
  v(x, y, z, values) {
    this.data.position.push(x, y, z);
    for (const k in this.attrs) {
      const val = values[k];
      if (this.attrs[k] === 1) this.data[k].push(val); else for (let i = 0; i < this.attrs[k]; i++) this.data[k].push(val[i]);
    }
    return this.n++;
  }
  tri(a, b, c) { this.idx.push(a, b, c); }
  quad(a, b, c, d) { this.idx.push(a, b, c, a, c, d); }
  get empty() { return this.n === 0; }
  build() {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(this.data.position, 3));
    for (const k in this.attrs) g.setAttribute(k, new Float32BufferAttribute(this.data[k], this.attrs[k]));
    g.setIndex(this.n > 65535 ? new Uint32BufferAttribute(this.idx, 1) : this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

// oriented box with per-face UVs in world units (for edge glow shaders).
// c = centre, ax/ay/az = unit axes, hx/hy/hz = half sizes; vals = per-vertex constant attributes
export function addBox(gb, c, ax, ay, az, hx, hy, hz, vals) {
  const faces = [
    [ax, ay, az, hx, hy, hz], [[-ax[0], -ax[1], -ax[2]], ay, [-az[0], -az[1], -az[2]], hx, hy, hz],
    [az, ay, [-ax[0], -ax[1], -ax[2]], hz, hy, hx], [[-az[0], -az[1], -az[2]], ay, ax, hz, hy, hx],
    [ax, az, [-ay[0], -ay[1], -ay[2]], hx, hz, hy], [ax, [-az[0], -az[1], -az[2]], ay, hx, hz, hy],
  ];
  // each face: (u axis, v axis, normal axis, hu, hv, hn) -> face at c + n*hn spanning u/v
  for (const [u, v, n, hu, hv, hn] of faces) {
    const base = [c[0] + n[0] * hn, c[1] + n[1] * hn, c[2] + n[2] * hn];
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    const ids = [];
    for (const [su, sv] of corners) {
      const x = base[0] + u[0] * hu * su + v[0] * hv * sv;
      const y = base[1] + u[1] * hu * su + v[1] * hv * sv;
      const z = base[2] + u[2] * hu * su + v[2] * hv * sv;
      ids.push(gb.v(x, y, z, Object.assign({ aFUV: [(su + 1) * hu, (sv + 1) * hv], aFSize: [hu * 2, hv * 2] }, vals)));
    }
    gb.quad(ids[0], ids[1], ids[2], ids[3]);
  }
}
