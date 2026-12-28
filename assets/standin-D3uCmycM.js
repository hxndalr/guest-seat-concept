const e=`
uniform vec4 uScale; uniform float uRefl; uniform vec4 uPt; uniform vec3 uPtC; uniform float uEm;
varying vec2 vLm; varying vec3 vW; vec3 vN;
float lamp(vec3 p, float reach) { vec3 d = p - vW; float l = dot(d, d); return max(dot(vN, d * inversesqrt(l)) * 0.8 + 0.2, 0.0) / (1.0 + l * reach); }
float bar(vec3 p, float hw, float reach) { p.x = clamp(vW.x, p.x - hw, p.x + hw); return lamp(p, reach); }
vec3 bakedLight() {
  vec4 g = groupsAt(vW.x);
  float led = 0.0;
  for (int i = 0; i < 5; i++) { float y = 0.75 + float(i) * 0.5; led += bar(vec3(-0.8, y, -2.45), 0.8, 9.0) + bar(vec3(-5.4, y, -2.45), 0.7, 9.0) + bar(vec3(4.05, y, -2.45), 0.8, 9.0); }
  led += bar(vec3(4.05, 0.74, -0.2), 1.0, 12.0) * 0.8 + lamp(vec3(0.56, 1.75, -2.3), 5.0) * 0.8;
  float glass = lamp(vec3(-3.1, 2.1, -2.1), 0.9);
  float key = lamp(vec3(-3.0, 4.4, 2.2), 0.035) + lamp(vec3(0.0, 4.4, 2.2), 0.05) * 0.7 + lamp(vec3(3.6, 4.4, 2.2), 0.035);
  float house = lamp(vec3(-3.0, 5.2, 6.5), 0.08) + lamp(vec3(3.0, 5.2, 6.5), 0.08);
  return vec3(1.0, 0.66, 0.2) * led * 0.6 * (g.r + soloLight(vW)) + vec3(1.0, 0.24, 0.16) * glass * 0.7 * g.g
       + vec3(1.0, 0.84, 0.66) * key * 0.62 * g.b + vec3(1.0, 0.8, 0.6) * house * 0.55 * g.a;
}`;export{e as STANDIN_GLSL};
