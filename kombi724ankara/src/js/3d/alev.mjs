// Brülörü saran alev: eksen boyunca dizilmiş halkalar, her halkada gürültüyle uzayıp kısalan alev dilleri.
// Posterdeki alevle (scripts/3d/kombi.py alevler) aynı yerde, aynı renk geçişinde: dipte mavi, ortada turuncu, uçta kızıl.
import { BufferAttribute, DoubleSide, Group, Mesh, RingGeometry, ShaderMaterial } from 'three';

const HALKA = 6, IC = 0.392, DIS = 0.92;

export function alevKur() {
  const u = { zaman: { value: 0 }, guc: { value: 1 } };
  const mat = new ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, side: DoubleSide,
    vertexShader: 'attribute float tohum; varying vec2 p; varying float t; void main(){ p = position.xy; t = tohum; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float zaman, guc; varying vec2 p; varying float t;
float ras( float n ){ return fract( sin( n * 91.3458 ) * 47453.5453 ); }
float dalga( float n, float s ){ float i = floor( s ), f = s - i; f = f * f * ( 3.0 - 2.0 * f ); return mix( ras( n + i * 17.0 ), ras( n + i * 17.0 + 17.0 ), f ); }
// N dilli bir halka: x renk konumu (0 dip, 1 uç), y örtücülük
vec2 dil( float N, float kay, float hiz ){
  vec2 q = p; float r0 = length( q ); q.y -= ( r0 - ${IC} ) * 0.34;             // diller hafifçe yukarı kıvrılır
  float r = length( q ), a = atan( q.y, q.x ) / 6.2831853 * N + kay;
  float h = floor( a ), n = mod( h, N ) + t * 31.0 + kay * 7.0, f = a - h - 0.5;
  float uz = ( 0.17 + 0.17 * ras( n ) + 0.13 * dalga( n, zaman * hiz + ras( n + 3.0 ) * 9.0 ) ) * guc;
  float y = ( r - ${IC} ) / uz;
  f += ( dalga( n + 5.0, zaman * hiz * 0.8 ) - 0.5 ) * 0.42 * clamp( y, 0.0, 1.0 );                     // uç sallanır
  float en = ( 0.30 + 0.12 * ras( n + 9.0 ) ) * smoothstep( -0.10, 0.18, y ) * pow( max( 0.0, 1.0 - y ), 0.62 ) * 1.55;
  float o = ( 1.0 - smoothstep( en * 0.62, en + 0.012, abs( f ) ) ) * step( 0.0, y ) * step( y, 1.0 );
  return vec2( clamp( y, 0.0, 1.0 ), o * mix( 0.80, 0.0, smoothstep( 0.62, 1.0, y ) ) );
}
vec3 renk( float y ){
  vec3 c = mix( vec3( 0.03, 0.16, 1.0 ), vec3( 0.06, 0.20, 1.0 ), smoothstep( 0.0, 0.12, y ) );
  c = mix( c, vec3( 0.90, 0.24, 0.07 ), smoothstep( 0.12, 0.26, y ) );
  c = mix( c, vec3( 1.0, 0.40, 0.012 ), smoothstep( 0.26, 0.46, y ) );
  c = mix( c, vec3( 1.0, 0.20, 0.006 ), smoothstep( 0.46, 0.74, y ) );
  return mix( c, vec3( 0.9, 0.09, 0.004 ), smoothstep( 0.74, 1.0, y ) );
}
void main(){
  vec2 a = dil( 19.0, 0.0, 5.2 ), b = dil( 17.0, 0.37, 6.6 );
  float o = 1.0 - ( 1.0 - a.y ) * ( 1.0 - b.y );
  if ( o < 0.01 ) discard;
  vec3 c = mix( renk( a.x ), renk( b.x ), b.y / max( a.y + b.y, 0.001 ) ) * vec3( 1.75, 1.95, 1.2 );
  gl_FragColor = vec4( c, o * smoothstep( 0.0, 0.25, guc ) );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
  });
  const g = new Group();
  for (let i = HALKA - 1; i >= 0; i--) { // arkadan öne: saydam katmanlar doğru sırayla karışsın
    const geo = new RingGeometry(IC, DIS, 40, 1);
    geo.setAttribute('tohum', new BufferAttribute(new Float32Array(geo.attributes.position.count).fill(i + 1), 1));
    const m = new Mesh(geo, mat);
    m.position.z = -(0.14 + i * 0.18); m.renderOrder = 1 + (HALKA - i); m.frustumCulled = false;
    g.add(m);
  }
  return { g, u };
}
