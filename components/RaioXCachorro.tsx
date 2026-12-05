import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { CARAMELO, CREME, PRETO, TEXTO } from "./estilo";
import { lim, rampa, titulo, useMola, useT } from "./util";

// Esqueleto ILUSTRATIVO desenhado sobre a foto (1080x1440). Nao e radiografia real.
const OSSO = "#E9F6FF";
export const QUADRIL: [number, number] = [392, 888];
export const COTOVELO: [number, number] = [657, 872];

const Osso = ({ p, w = 15, cor = OSSO }: { p: number[][]; w?: number; cor?: string }) => (
  <g fill={cor} stroke={cor}>
    <polyline points={p.map((q) => q.join(",")).join(" ")} fill="none" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    {[p[0], p[p.length - 1]].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={w * 0.82} stroke="none" />)}
  </g>
);
const Coluna = ({ p, r }: { p: number[][]; r: number }) => {
  const pts: { x: number; y: number; a: number }[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, ay] = p[i], [bx, by] = p[i + 1];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 30));
    for (let k = 0; k < n; k++) pts.push({ x: ax + ((bx - ax) * k) / n, y: ay + ((by - ay) * k) / n, a: (Math.atan2(by - ay, bx - ax) * 180) / Math.PI });
  }
  return <g fill={OSSO}>{pts.map((q, i) => (
    <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`}>
      <rect x={-11} y={-r} width={22} height={r * 2} rx={8} />
      <rect x={-4} y={-r - 16} width={8} height={18} rx={4} opacity={0.7} />
    </g>))}</g>;
};
const Pata = ({ de, dedos }: { de: number[]; dedos: number[][] }) => <g>{dedos.map((d, i) => <Osso key={i} p={[de, d]} w={6} />)}</g>;

export const Esqueleto = ({ destaquePata }: { destaquePata: number }) => (
  <g style={{ filter: "drop-shadow(0 0 7px rgba(150,215,255,.95))" }} opacity={0.9}>
    {/* cranio e mandibula */}
    <path d="M690 345 C700 305 765 292 815 318 C842 336 838 368 812 380 L806 428 C796 446 764 448 752 430 L748 386 C718 384 694 370 690 345Z" fill="none" stroke={OSSO} strokeWidth={11} />
    <circle cx={727} cy={362} r={15} fill="none" stroke={OSSO} strokeWidth={7} />
    <circle cx={808} cy={355} r={15} fill="none" stroke={OSSO} strokeWidth={7} />
    <Osso p={[[712, 395], [748, 462], [790, 476], [818, 440]]} w={9} />
    <Coluna p={[[722, 405], [690, 500], [692, 598]]} r={17} />
    <Coluna p={[[692, 600], [622, 668], [525, 742], [462, 815], [425, 850]]} r={14} />
    {/* cauda */}
    <Coluna p={[[385, 862], [345, 945], [265, 1012], [140, 1042]]} r={6} />
    {/* costelas */}
    <g fill="none" stroke={OSSO} strokeWidth={8} strokeLinecap="round" opacity={0.72}>
      {Array.from({ length: 9 }, (_, i) => {
        const k = i / 8, x = 700 - k * 190, y = 612 + k * 150;
        return <path key={i} d={`M${x} ${y} C ${x + 95 - k * 20} ${y + 40}, ${x + 130 - k * 10} ${y + 135 - k * 35}, ${795 - k * 190} ${828 + k * 78}`} />;
      })}
      <path d="M800 775 L760 852 L690 900 L606 906" />
    </g>
    {/* pelve */}
    <path d="M462 818 C430 822 398 845 396 872 L372 885 C352 895 340 915 352 928 C368 938 392 922 402 906 L418 888 C442 872 470 848 462 818Z" fill={OSSO} opacity={0.82} />
    {/* traseira proxima */}
    <Osso p={[QUADRIL, [462, 978]]} w={21} />
    <Osso p={[[462, 984], [382, 1044]]} w={15} />
    <Osso p={[[446, 994], [378, 1030]]} w={7} />
    <Osso p={[[382, 1048], [404, 1098]]} w={12} />
    <Pata de={[404, 1098]} dedos={[[392, 1128], [414, 1132], [434, 1122]]} />
    {/* traseira distante */}
    <g opacity={0.5}><Osso p={[[430, 905], [560, 1000], [486, 1050], [565, 1085]]} w={12} /><Pata de={[565, 1085]} dedos={[[598, 1098], [592, 1108]]} /></g>
    {/* dianteira distante */}
    <g opacity={0.55}><Osso p={[[825, 782], [812, 884]]} w={15} /><Osso p={[[812, 884], [812, 1050], [846, 1092]]} w={12} /><Pata de={[846, 1092]} dedos={[[866, 1108], [878, 1100]]} /></g>
    {/* escapula e dianteira proxima */}
    <path d="M664 622 C630 640 650 700 748 772 C770 782 784 764 774 748 C748 690 716 626 664 622Z" fill="none" stroke={OSSO} strokeWidth={10} />
    <Osso p={[[765, 770], COTOVELO]} w={20} />
    <Osso p={[[640, 862], [657, 884]]} w={13} />
    <g style={{ color: destaquePata > 0.5 ? CARAMELO : OSSO }}>
      <Osso p={[[662, 880], [684, 985], [706, 1100]]} w={15} cor={destaquePata > 0.5 ? CARAMELO : OSSO} />
      <Osso p={[[680, 884], [700, 985], [722, 1096]]} w={9} cor={destaquePata > 0.5 ? CARAMELO : OSSO} />
    </g>
    <Osso p={[[708, 1108], [732, 1160]]} w={13} />
    <Pata de={[732, 1160]} dedos={[[726, 1194], [752, 1196], [774, 1182]]} />
  </g>
);

const Alvo = ({ p, em, z }: { p: [number, number]; em: number; z: number }) => {
  const t = useT();
  const e = useMola(em, 9);
  if (t < em) return null;
  const onda = ((t - em) * 1.4) % 1;
  return (
    <g transform={`translate(${p[0]} ${p[1]}) scale(${1 / Math.sqrt(z)})`} fill="none" stroke={CARAMELO}>
      <circle r={62 * e} strokeWidth={9} />
      <circle r={62 + onda * 70} strokeWidth={5} opacity={1 - onda} />
      <circle r={18} fill={CARAMELO} stroke="none" opacity={0.75} />
    </g>
  );
};

type Cam = [number, number, number, number]; // tempo, focoX, focoY, zoom
export const CenaRaioX = ({ varre, cam, alvos, pataEm, extra, treme = 0 }: { varre: [number, number]; cam: Cam[]; alvos: { p: [number, number]; em: number }[]; pataEm?: number; extra?: React.ReactNode; treme?: number }) => {
  const t = useT();
  const k = (i: number) => (cam.length === 1 ? cam[0][i] : interpolate(t, cam.map((c) => c[0]), cam.map((c) => c[i]), { ...lim, easing: Easing.inOut(Easing.cubic) }));
  const [fx, fy, z] = [k(1), k(2), k(3)];
  const y = rampa(t, varre[0], varre[1], 220, 1300);
  const passando = t > varre[0] && t < varre[1];
  const pronto = rampa(t, varre[1], varre[1] + 0.25);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 52%, #12273c 0%, #07101a 62%, #04080d 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(150,215,255,.09) 2px, transparent 2px), linear-gradient(90deg, rgba(150,215,255,.09) 2px, transparent 2px)", backgroundSize: "90px 90px", backgroundPosition: `0 ${(t * 24) % 90}px` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1440, transformOrigin: "0 0", transform: `translate(${540 - fx * z + treme}px, ${1020 - fy * z}px) scale(${z})` }}>
        <Img src={staticFile("dog_foto.jpg")} style={{ position: "absolute", inset: 0, width: 1080, height: 1440, opacity: 1 - pronto, clipPath: `inset(${Math.max(0, y)}px 0 0 0)`,
          WebkitMaskImage: "linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%)" }} />
        <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${1440 - y}px 0)` }}>
          <Img src={staticFile("dog_xray.png")} style={{ position: "absolute", width: 1080, height: 1440, opacity: 0.78 }} />
          <Img src={staticFile("dog_borda.png")} style={{ position: "absolute", width: 1080, height: 1440 }} />
          <svg width={1080} height={1440} style={{ position: "absolute" }}>
            <Esqueleto destaquePata={pataEm && t >= pataEm ? 1 : 0} />
          </svg>
        </div>
        <svg width={1080} height={1440} style={{ position: "absolute", overflow: "visible" }}>
          {alvos.map((a, i) => <Alvo key={i} {...a} z={z} />)}
          {extra}
        </svg>
        {passando && <div style={{ position: "absolute", left: -200, right: -200, top: y - 3, height: 6, background: "#CFEBFF", boxShadow: "0 0 30px 12px rgba(130,205,255,.8), 0 -70px 90px 20px rgba(130,205,255,.18)" }} />}
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,13,.9) 0%, rgba(4,8,13,0) 28%, rgba(4,8,13,0) 72%, rgba(4,8,13,.9) 88%)" }} />
      <div style={{ position: "absolute", right: 40, top: 118, fontFamily: TEXTO, fontWeight: 600, fontSize: 24, letterSpacing: 3, color: "#BFE2FF", opacity: 0.75, border: "2px solid rgba(190,226,255,.4)", borderRadius: 8, padding: "5px 12px" }}>ILUSTRAÇÃO</div>
    </AbsoluteFill>
  );
};

// Lupa da articulacao do quadril: encaixe errado -> desgaste -> artrose
export const Articulacao = ({ ini }: { ini: number }) => {
  const t = useT();
  const e = useMola(ini, 13);
  const artrose = useMola(20.5, 9);
  if (t < ini) return null;
  const errado = rampa(t, ini + 0.15, ini + 0.55);
  const solto = rampa(t, 18.12, 18.55);
  const gasto = rampa(t, 19.3, 20.2);
  const treme = t > 18.4 && t < 20.5 ? Math.sin(t * 38) * 9 : 0;
  const cx = 352 + solto * 82 + treme, cy = 352 + solto * 66 + treme * 0.4;
  const r = 132;
  // soquete: profundo (normal) -> raso
  const d = 1 - errado;
  const soquete = `M ${170 - errado * 6} ${300 + 96 * d + 0} C ${170} ${150 - errado * -10}, ${300} ${135 + errado * 45}, ${455 + 70 * d - errado * 20} ${195 + 55 * d + errado * 25}`;
  const bumps = Array.from({ length: 13 }, (_, i) => ({ a: Math.PI * (1.02 + (i / 12) * 0.62), s: 9 + random("b" + i) * 13 }));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 160, top: 455, width: 760, height: 760, borderRadius: "50%", transform: `scale(${e})`, overflow: "hidden", background: "radial-gradient(circle, #173250 0%, #081420 75%)", border: `8px solid ${gasto > 0.4 ? CARAMELO : "#BFE2FF"}`, boxShadow: "0 30px 90px rgba(0,0,0,.65)" }}>
        <svg width={744} height={744} viewBox="0 0 744 744">
          <g transform="translate(20 40)" style={{ filter: "drop-shadow(0 0 9px rgba(150,215,255,.8))" }}>
            {/* pelve com soquete */}
            <path d={soquete} fill="none" stroke={OSSO} strokeWidth={46} strokeLinecap="round" />
            <path d="M 185 235 C 130 130, 235 60, 330 118" fill="none" stroke={OSSO} strokeWidth={34} strokeLinecap="round" opacity={0.55} />
            {/* femur */}
            <path d={`M ${cx + 40} ${cy + 55} C ${cx + 110} ${cy + 100}, ${cx + 150} ${cy + 130}, ${cx + 168} ${cy + 200} L ${cx + 178} ${cy + 520}`} fill="none" stroke={OSSO} strokeWidth={92} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={cx} cy={cy} r={r} fill={OSSO} />
            <circle cx={cx} cy={cy} r={r - 24} fill="none" stroke="#9CC6E4" strokeWidth={6} opacity={0.65} />
            {/* onde a cabeca do femur deveria estar */}
            <circle cx={352} cy={352} r={r} fill="none" stroke={CARAMELO} strokeWidth={7} strokeDasharray="18 16" opacity={solto} />
            {/* desgaste */}
            {bumps.map((b, i) => <circle key={i} cx={cx + Math.cos(b.a) * r} cy={cy + Math.sin(b.a) * r} r={b.s * rampa(gasto, i / 20, i / 20 + 0.35)} fill={CARAMELO} />)}
            {t > 19.3 && Array.from({ length: 16 }, (_, i) => {
              const v = ((t - 19.3) * 2.1 + random("v" + i)) % 1;
              const a = Math.PI * (1.05 + random("a" + i) * 0.55);
              return <circle key={i} cx={cx + Math.cos(a) * (r + 12 + v * 90)} cy={cy + Math.sin(a) * (r + 12 + v * 90)} r={6 * (1 - v)} fill="#FFC48A" />;
            })}
          </g>
        </svg>
      </div>
      <div style={{ position: "absolute", top: 262, width: "100%", ...titulo, fontSize: 88, opacity: t < 20.45 ? rampa(t, ini + 0.1, ini + 0.3) : 0, color: gasto > 0.4 ? CARAMELO : CREME }}>
        {t < 19.2 ? "NÃO ENCAIXA BEM" : "VAI DESGASTANDO"}
      </div>
      <div style={{ position: "absolute", top: 225, width: "100%", ...titulo, fontSize: 230, color: CARAMELO, opacity: t >= 20.5 ? 1 : 0, transform: `scale(${2 - artrose}) translateX(${t < 20.9 ? Math.sin(t * 90) * 8 : 0}px) rotate(-3deg)` }}>ARTROSE</div>
    </AbsoluteFill>
  );
};

export const Selo = ({ texto, em, ate, top, size = 120, cor = CREME, giro = 0, fundo }: { texto: string; em: number; ate: number; top: number; size?: number; cor?: string; giro?: number; fundo?: string }) => {
  const t = useT();
  const e = useMola(em, 10);
  if (t < em || t >= ate) return null;
  return (
    <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center" }}>
      <div style={{ ...titulo, fontSize: size, color: cor, background: fundo, textShadow: fundo ? "none" : titulo.textShadow, padding: fundo ? "14px 40px 8px" : 0, borderRadius: 18, transform: `scale(${1.5 - 0.5 * e}) rotate(${giro}deg)`, opacity: Math.min(1, e * 2) }}>{texto}</div>
    </div>
  );
};
export const _p = PRETO;
