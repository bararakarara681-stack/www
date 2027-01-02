import Cutaway, { type View } from "./Cutaway";
import type { ReactNode } from "react";
import Wardrobe from "./Blueprint";

// Project each elevation through the same oblique plane as the studio's wardrobe.
// The dimensions are illustrative (one drawing unit represents ten millimetres).
function Cabinet({ x, y, w, h, depth = 46, children }: {
  x: number; y: number; w: number; h: number; depth?: number; children?: ReactNode;
}) {
  const d = depth;
  const r = d * .8;
  return <g transform={`translate(${x} ${y})`}>
    <g data-layer="case">
    <path d={`M0 0l-${d} -${r}v${h}L0 ${h}Z`} fill="#201e19"/>
    <path d={`M0 0l-${d} -${r}h${w}L${w} 0Z`} fill="#302920"/>
    <rect width={w} height={h} fill="#191713"/>
    </g>
    {children}
  </g>;
}

function Books({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} strokeWidth=".95" fill="#241f17">
    <path d="M0 0v-24h5V0ZM5 0v-28h6V0ZM11 0v-23h4V0ZM15-23l5-2 8 23-5 2Z"/>
    <path d="M1-5h3m2-18h4m-4 3h4"/>
  </g>;
}

function Flutes({ w, h }: { w: number; h: number }) {
  return <path strokeWidth=".7" opacity=".8"
    d={Array.from({ length: Math.floor((w - 1) / 4) }, (_, n) => `M${(n + 1) * 4} 0v${h}`).join("")}/>;
}

function Kitchen() {
  return <>
    <Cabinet x={65} y={0} w={265} h={232}>
      <path d="M0 78h265M0 142h265M0 148h265M0 223h265M133 148v75M66 148v75M200 148v75"/>
      <path d="M0 142l-32-26h262l35 26" fill="#28231c"/>
      <path d="M116 126h43l12 10h-43ZM134 126v-23a9 9 0 0 1 18 0v6" strokeWidth="2"/>
      <path d="M199 134h43l-12-10h-43Z" fill="#453b2c"/>
      <path d="M133 174h132m-132 24h132m-255-46h109m21 0h114" strokeWidth="1.5"/>
      <g transform="translate(66 148)"><Flutes w={66} h={75}/></g>
    </Cabinet>
    <Cabinet x={65} y={-13} w={265} h={79} depth={30}>
      <path d="M52 0v79M105 0v79M158 0v79M211 0v79M0 74h265"/>
      <path d="M211 41h54m-50 0V6h44v30" opacity=".8"/>
      <Books x={221} y={73}/>
    </Cabinet>
    <Cabinet x={0} y={0} w={65} h={232}>
      <path d="M0 78h65M0 142h65M0 148h65M0 223h65M0 184h65M57 37v28"/>
      <rect x="6" y="95" width="53" height="40" rx="1" fill="#302920"/>
      <path d="M9 99h47m-44 55h41m-41 37h41" strokeWidth="2"/>
      <circle cx="11" cy="86" r="3"/><circle cx="54" cy="86" r="3"/>
      <rect x="24" y="83" width="17" height="6"/>
    </Cabinet>
  </>;
}

function Vanity() {
  return <>
    <Cabinet x={82} y={4} w={134} h={116} depth={6}>
      <rect x="5" y="5" width="124" height="106" rx="2"/>
      <path d="M19 54l30-30m-25 43 26-26m65 30L91 95" opacity=".55"/>
    </Cabinet>
    <Cabinet x={100} y={159} w={150} h={57} depth={42}>
      <path d="M0 5h150M0 31h150M0 35h150M14 9h122M14 39h122"/>
      <path d="M14-23q4 18 12 18h42q7 0 10-18Z" fill="#28231c"/>
      <ellipse cx="46" cy="-23" rx="32" ry="6" fill="#191713"/>
      <path d="M33-29v-23h18v9" strokeWidth="2.5"/>
    </Cabinet>
    <Cabinet x={0} y={0} w={64} h={216} depth={38}>
      <path d="M0 86h64M0 127h64M56 45v28m0 66v28M9 122h44m-44-6h44m-44-6h44"/>
      <g transform="translate(0 127)"><Flutes w={49} h={89}/></g>
    </Cabinet>
  </>;
}

function Shelves({ desk = false }: { desk?: boolean }) {
  return <>
    <Cabinet x={0} y={0} w={336} h={218} depth={33}>
      <path d="M0 5h336M0 70h336M0 74h336M0 36h336M0 40h336M64 5v207M268 5v207M162 5v65M0 113h64m204 0h68M0 151h64m204 0h68M0 212h336"/>
      <Books x={14} y={35}/><Books x={93} y={69}/><Books x={178} y={35}/><Books x={277} y={112}/><Books x={221} y={69}/>
      <path d="M15 145h36v6H15zM20 139h24v6H20zM282 25h36v5h-36zm4 5h36v6h-36z"/>
      <path d="M299 149c-20-10-9-17-7-21v-6h13v6c2 4 14 11-6 21Z" fill="#392f23"/>
      {desk ? <>
        <rect x="123" y="92" width="82" height="43" rx="2"/>
        <path d="M128 130h72M164 135v8m-16 0h32M73 144l21-29-12-20m-6 4 12-8 9 6-16 11Z"/>
      </> : <>
        <rect x="95" y="84" width="140" height="75"/>
        <path d="M99 88h132v67H99ZM159 159v8h14v-8m-34 8h55M205 102l-32 32m40-24-17 17"/>
      </>}
    </Cabinet>
    {desk ? <>
      <Cabinet x={81} y={167} w={205} h={6} depth={25}/>
      <Cabinet x={81} y={173} w={54} h={60} depth={22}>
        <path d="M0 19h54M0 39h54M14 5h26m-26 20h26m-26 20h26"/>
      </Cabinet>
      <path d="M279 173v60h7v-60"/>
    </> : <Cabinet x={8} y={176} w={336} h={49} depth={11}>
      <path d="M0 6h336M67 6v43M134 6v43M201 6v43M268 6v43"/>
      <g transform="translate(0 6)"><Flutes w={67} h={43}/></g>
      <g transform="translate(268 6)"><Flutes w={67} h={43}/></g>
    </Cabinet>}
  </>;
}

function Bedroom() {
  return <>
    <Cabinet x={0} y={0} w={270} h={128} depth={9}>
      <Flutes w={269} h={127}/>
    </Cabinet>
    <Cabinet x={4} y={79} w={46} h={38} depth={19}><path d="M0 19h46M15 7h16m-16 19h16"/></Cabinet>
    <Cabinet x={232} y={79} w={46} h={38} depth={19}><path d="M0 19h46M15 7h16m-16 19h16"/></Cabinet>
    <Cabinet x={145} y={164} w={166} h={33} depth={104}>
      <path d="M-104-95-91-110h61l21 32h-71ZM-24-95l13-15h61l21 32H0Z" fill="#342e25"/>
      <path d="M-72-60H94l72 58v10H0l-72-58ZM-51-43h166" fill="#29241c"/>
      <path d="M0 25h166M6 33v5h17v-5m120 0v5h17v-5"/>
    </Cabinet>
  </>;
}

function Hall() {
  return <>
    <Cabinet x={0} y={0} w={270} h={230}>
      <path d="M0 55h270M0 221h270M62 0v221M124 0v221M197 0v55M55 108v44m14-44v44" />
      <path d="M124 55h146v124H124Z" fill="#262018"/>
      <g transform="translate(124 55)"><Flutes w={145} h={124}/></g>
      <path d="M124 80h146v5H124Z" fill="#3c3020"/>
      {[145,179,213,247].map(x=><path key={x} d={`M${x} 83v9q6 4 6-2`} strokeWidth="2.5"/>)}
      <rect x="124" y="168" width="146" height="11" rx="5" fill="#3c3020"/>
      <path d="M124 182h146M124 200h146M197 182v39M134 188h52m21 0h52"/>
    </Cabinet>
  </>;
}

const plans = [
  { width: 330, height: 232, drawing: Kitchen },
  null,
  { width: 250, height: 216, drawing: Vanity },
  { width: 344, height: 225, drawing: Shelves },
  { width: 311, height: 202, drawing: Bedroom },
  { width: 336, height: 233, drawing: () => <Shelves desk/> },
  { width: 270, height: 230, drawing: Hall },
];

export default function FurniturePlan({ service, view }: { service: number | null; view: View }) {
  const plan = service === null ? null : plans[service];
  if (!plan) return <Wardrobe view={view}/>;
  const { width: w, height: h, drawing: Elevation } = plan;
  const slope = .315;
  return <svg viewBox="0 0 500 510" width="100%" aria-hidden="true" fill="none" stroke="currentColor"
    strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
    <g transform={`matrix(1 -${slope} 0 1 ${(540 - w) / 2} ${(542 - h + slope * w) / 2})`}>
      <Elevation/>
      {service !== null && view === "inside" && <Cutaway service={service}/>}
      <g data-layer="dimensions" strokeWidth=".9">
        <path d={`M0 ${h+12}v36m${w} 0v-36M0 ${h+36}h${w}m-6-4 6 4-6 4M6 ${h+32}l-6 4 6 4`}/>
        <path d={`M-57 -37h-30M-57 ${h-37}h-30M-78 -37v${h}m-4-7 4 7 4-7M-82-30l4-7 4 7`}/>
      </g>
      <g fill="currentColor" stroke="none" textAnchor="middle" fontSize="14" letterSpacing="1.8">
        <text x={w/2} y={h+56}>{w * 10}</text>
        <text transform={`translate(-88 ${h/2-37}) skewY(17.48) rotate(-90)`}>{h * 10}</text>
      </g>
    </g>
  </svg>;
}
