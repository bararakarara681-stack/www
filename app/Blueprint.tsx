import type { View } from "./Cutaway";

/** Interior boards projected onto the front elevation of the wardrobe. */
function Shelf({ left, right, top, bottom }: {
  left: number;
  right: number;
  top: number;
  bottom: number;
}) {
  const depth = Math.min(49, bottom - top);
  const x = right - depth * 61 / 49;
  return (
    <g strokeWidth=".85">
      <path d={`M${left} ${bottom} H${right} L${x} ${bottom - depth} H${left} Z`} fillOpacity=".095" />
      <path d={`M${right} ${top} V${bottom} L${x} ${bottom - depth} V${top} Z`} fillOpacity=".035" />
    </g>
  );
}

function Hanger({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 82)`} fill="none" strokeWidth="1.55">
      <path d="M-5 0a5 5 0 1 1 8 4Q0 7 0 10v3" />
      <path d="M-2 13h4l22 10q5 3 0 4h-48q-5-1 0-4Z" />
    </g>
  );
}

export default function Blueprint({view}: {view: View}) {
  return (
    <svg
      aria-hidden="true"
      width="100%"
      viewBox="0 0 500 510"
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g transform="matrix(1 -.354 0 1 157 155)">
        <g data-layer="case">
        <path d="M-61-49 0 0v293l-61-49Z" fillOpacity=".03" />
        <path d="M-61-49h257L257 0H0Z M-49-44 0-5h245l-49-39Z" fillRule="evenodd" fillOpacity=".25" />
        <path d="M196-44v16H-29M196-28l29 23M-61-44 0 5M-61 239 0 288" fill="none" strokeWidth=".8" />
        <path d="M0 0h257v293H0ZM5 5v283h88V5ZM98 5v283h154V5Z" fillRule="evenodd" fillOpacity=".18" />
        </g>
        {/* Upper doors */}
        <g fillOpacity=".07">
          <rect x="7" y="7" width="40.5" height="43" />
          <rect x="50.5" y="7" width="40.5" height="43" />
          <rect x="100" y="7" width="73.5" height="43" />
          <rect x="176.5" y="7" width="73.5" height="43" />
        </g>
        <path d="M41 19v19m16-19v19m110-19v19m16-19v19" strokeWidth="2.5" />
        <path d="M5 52h88v5H5ZM98 52h154v5H98Z" fillOpacity=".15" />
        {view === "front" ? <g fill="#291f18">
          {[5, 98, 175].map((x,i) => <rect key={x} x={x} y="57" width={i ? 77 : 92} height="231"/>)}
          <path d="M86 147v44m23-44v44m77-44v44" strokeWidth="3"/>
          <path d={Array.from({length: 17},(_,i)=>`M${9+i*4} 60v225`).join("")} opacity=".42"/>
        </g> : <g data-cutaway={view} key={view}>
          {/* Shelves, storage boxes and drawers */}
          <Shelf left={5} right={93} top={57} bottom={94} />
          <Shelf left={5} right={93} top={99} bottom={132} />
          <Shelf left={5} right={93} top={137} bottom={171} />
          <Shelf left={5} right={93} top={176} bottom={215} />
          <path d="M5 94h88v5H5ZM5 132h88v5H5ZM5 171h88v5H5ZM5 215h88v5H5Z" fillOpacity=".18" />
          {[9, 49].map(x => (
            <g key={x} transform={`translate(${x} 147)`}>
              <rect width="35" height="21" fill="#171611" strokeWidth=".95" />
              <path d="M0 4h35M12 8h11v3H12Z" strokeWidth=".85" fillOpacity=".15" />
            </g>
          ))}
          {[222, 244, 266].map(y => (
            <g key={y} transform={`translate(7 ${y})`}>
              <rect width="84" height="20" fillOpacity=".08" />
              <path d="M30 7h24" strokeWidth="2.5" />
            </g>
          ))}
          {/* Hanging rail and shoe shelf */}
          {view === "shelves" ? <>
            {[57,105,153,201].map(y => <g key={y}>
              <Shelf left={98} right={252} top={y} bottom={y+44}/>
              <rect x={98} y={y+44} width="154" height="4" fillOpacity=".25"/>
              {[110,177].map(x => <g key={x} fill="#32251c">
                {[0,1,2].map(n=><rect key={n} x={x+n} y={y+32-n*10} width={54-2*n} height="10" rx="5"/>)}
              </g>)}
            </g>)}
          </> : <>
          <Shelf left={98} right={252} top={57} bottom={249} />
          <path d="M98 249h154v5H98Z" fillOpacity=".18" />
          <path d="M98 80h127a2 2 0 0 1 0 4H98Z" fillOpacity=".24" />
          <Hanger x={134} />
          <Hanger x={197} />
          {[134,197].map(x => <path key={x} transform={`translate(${x} 94)`} fill="#38291e"
            d="M-9 5 0 16 9 5 25 12 30 88 20 89 15 50 21 143H-21L-15 50-20 89-30 88-25 12ZM0 16v127M-12 64h24"/>)}
          </>}
          <Shelf left={98} right={252} top={254} bottom={288} />
        </g>}
        <g fill="none" strokeWidth=".85">
          <path d="M-13 218h36M2.5 193v53" />
          <circle cx="2.5" cy="218" r="6.5" />
        </g>
      </g>
      {/* Dimension lines */}
      <g data-layer="dimensions" fill="none" strokeWidth=".85">
        <path d="M96 115V94M353 24V3M96 104l257-91" />
        <path d="M83 128H58M83 421H58M69 128v293" />
        <path d="M96 432v24m61 3v24m95-58v24m162-81v24M96 445l61 27 257-91" />
      </g>
      <g stroke="none">
        <path d="m96 104 8-6-1 3 3 1Zm257-91-8 6 1-3-3-1Z" />
        <path d="m69 128 3 10-3-2-3 2Zm0 293 3-10-3 2-3-2Z" />
        <path d="m96 445 10 1-3 2 1 3Zm61 27-10-1 3-2-1-3Z" />
        <path d="m157 472 8-6-1 3 3 1Zm95-34-8 6 1-3-3-1Zm0 0 8-6-1 3 3 1Zm162-57-8 6 1-3-3-1Z" />
        <g fontSize="13" letterSpacing="1.4" textAnchor="middle">
          <text transform="translate(222 50) rotate(-19.5)">2200</text>
          <text transform="translate(60 274) rotate(-90)">2400</text>
          <text transform="translate(120 475) rotate(24)">600</text>
          <text transform="translate(210 472) rotate(-19.5)">800</text>
          <text transform="translate(339 427) rotate(-19.5)">1400</text>
        </g>
      </g>
    </svg>
  );
}
