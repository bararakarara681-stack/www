import type { ReactNode } from "react";

export type View = "front" | "inside" | "shelves";

// Openings use the local coordinates of the elevation in FurniturePlans.
function Bay({ x, y, w, h, levels, children }: {
  x: number; y: number; w: number; h: number; levels: number[]; children: ReactNode;
}) {
  return <g transform={`translate(${x} ${y})`} strokeWidth="1.25" fill="#241b13">
    <rect width={w} height={h}/>
    <path d={`M${w} 0l-10 8v${h-16}l10 8M0 8h${w-10}`} fill="#493522" opacity=".8"/>
    {[...levels,h].map(level => <g key={level} transform={`translate(0 ${level})`}>
      <path d={`M0 0v-8h${w-10}l10 8Z`} fill="#62472f"/>
      <path d={`M0 0h${w}`} strokeWidth="3"/>
    </g>)}
    <g fill="#382a1d" stroke="#ffe0a6">{children}</g>
  </g>;
}

function Linen({x, y}: {x:number; y:number}) {
  return <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map(n => <rect key={n} x={n} y={-6*(n+1)} width={34-n*2} height="6" rx="3"/>)}
  </g>;
}

function Vessels({x, y}: {x:number; y:number}) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 0v-16h12V0Zm1-16v-4h10v4m-11 5h12M18 0v-22h13V0Zm1-22v-4h11v4m-12 6h13"/>
  </g>;
}

function Interior({service}: {service:number}) {
  switch (service) {
    case 0: return <>
      <Bay x={68} y={-10} w={154} h={72} levels={[35]}>
        <Vessels x={9} y={31}/><Vessels x={48} y={31}/>
        {[12,46,80,114].map(x=><path key={x} transform={`translate(${x} 68)`}
          d="M0-19h20v12q0 7-6 7H6Q0 0 0-7ZM20-16h4q9 5-4 10"/>)}
        {[0,1,2,3].map(n=><path key={n} d={`M99 ${12+n*5}h45l-7 5h-31Z`}/>)}
      </Bay>
      <Bay x={201} y={151} w={125} h={69} levels={[31]}>
        {[0,1].map(n=><path key={n} transform={`translate(${12+n*58} 65)`}
          d="M0-20h40v15l-5 5H5L0-5ZM-4-20h48l-8-4H4ZM16-24v-4h8v4M0-15h-7m47 0h7"/>)}
        <path d="M10 15h64l-10 11H20Zm64 2 38-8v4l-41 9"/>
      </Bay>
    </>;
    case 2: return <>
      <Bay x={3} y={3} w={58} h={120} levels={[42,82]}>
        <Vessels x={9} y={38}/><Linen x={9} y={78}/><Linen x={9} y={116}/>
      </Bay>
      <Bay x={103} y={166} w={144} h={47} levels={[]}>
        <path d="M53 0v17a12 12 0 0 0 24 0v-6h14v8h-6a20 20 0 0 1-40 0V0Z"/>
        <Vessels x={100} y={43}/>
      </Bay>
    </>;
    case 3: return <Bay x={12} y={185} w={195} h={33} levels={[]}>
      <rect x="10" y="12" width="79" height="17"/><circle cx="78" cy="20" r="4"/>
      <path d="M15 19h41M100 29V3h8v26h-8m8 0h8V4h-8m8 25h9V6h-9m9 0 8-2 9 22-8 3Z"/>
      <Linen x={151} y={29}/>
    </Bay>;
    case 4: return <Bay x={151} y={167} w={154} h={27} levels={[]}>
      {[9,54,99].map(x=><Linen key={x} x={x} y={23}/>)}
    </Bay>;
    case 5: return <Bay x={204} y={6} w={125} h={61} levels={[]}>
      {[8,24,40,56,86,102].map(x=><g key={x} transform={`translate(${x} 56)`}>
        <rect y="-46" width="14" height="46"/><circle cx="7" cy="-9" r="3"/>
        <path d="M3-40h8v19H3Z"/>
      </g>)}
    </Bay>;
    case 6: return <>
      <Bay x={4} y={59} w={116} h={158} levels={[]}>
        <path d="M2 19h108M46 19q5-9 10 0l-4 9-27 12h54L52 28"/>
        <path d="M39 34l13 9 13-9 19 9 9 58-13 3-10-37 6 65H28l7-65-11 37-13-3 9-58ZM52 43v89"/>
      </Bay>
      <Bay x={128} y={183} w={138} h={35} levels={[]}>
        {[9,71].map(x=><path key={x} transform={`translate(${x} 30)`} d="M0 0v-22h15l14 11 19 5v6ZM0-4h48"/>)}
      </Bay>
    </>;
  }
}

export default function Cutaway({service}: {service:number}) {
  return <g data-cutaway="inside"><Interior service={service}/></g>;
}
