const guitarStrings = [150, 153, 156, 159, 162, 165];
const bassStrings = [151, 155, 160, 164];
const fretPositions = [268, 289, 310, 330, 349, 367, 384, 400, 415, 429, 442];

function GuitarNeck({ strings }) {
  return (
    <>
      <rect className="instrument-diagram__body" x="239" y="141" width="221" height="35" rx="5" />
      <rect className="instrument-diagram__accent" x="247" y="144" width="207" height="29" rx="2" />
      <path className="instrument-diagram__body" d="M454 143 512 133Q535 133 533 149L513 175 454 174Z" />
      {strings.map((_, index) => {
        const x = 472 + Math.floor(index / 2) * 22;
        const y = index % 2 === 0 ? 126 : 182;

        return (
          <g key={index}>
            <path className="instrument-diagram__detail" d={`M${x} ${y}V${index % 2 === 0 ? 141 : 172}`} />
            <ellipse className="instrument-diagram__body" cx={x} cy={y} rx="7" ry="4" />
          </g>
        );
      })}
      {fretPositions.map((x) => <path className="instrument-diagram__detail" key={x} d={`M${x} 145V172`} />)}
      {[280, 323, 359, 393, 422].map((x) => <circle className="instrument-diagram__black-key" key={x} cx={x} cy="158" r="2" />)}
      <rect className="instrument-diagram__key" x="451" y="143" width="5" height="31" rx="1" />
    </>
  );
}

function Strings({ positions }) {
  return positions.map((y) => <path className="instrument-diagram__string" key={y} d={`M141 ${y}H502`} />);
}

function ElectricGuitarDrawing() {
  return (
    <>
      <path className="instrument-diagram__body" d="
        M239 141
        C226 141 218 139 216 132
        C217 121 241 108 259 88
        C270 78 272 70 261 72
        C242 74 224 88 207 102
        C193 114 181 116 170 111
        C157 105 151 90 130 91
        C100 92 76 110 70 140
        C64 168 71 202 93 225
        C114 247 145 256 174 251
        C191 249 200 235 214 232
        C226 229 240 237 251 230
        C261 224 264 214 256 209
        C245 201 227 187 239 175Z
      " />
      <path className="instrument-diagram__accent" d="M153 120C177 133 205 143 236 144L240 175C220 186 224 206 210 224C190 228 174 218 157 209L130 185Z" />
      <GuitarNeck strings={guitarStrings} />
      <rect className="instrument-diagram__black-key" x="183" y="141" width="12" height="35" rx="3" />
      <rect className="instrument-diagram__black-key" x="212" y="141" width="12" height="35" rx="3" />
      <rect className="instrument-diagram__key" x="135" y="140" width="15" height="37" rx="3" />
      <Strings positions={guitarStrings} />
      <path className="instrument-diagram__detail" d="M218 127 229 116M144 177 169 195" />
      <circle className="instrument-diagram__black-key" cx="229" cy="116" r="3" />
      <circle className="instrument-diagram__key" cx="216" cy="198" r="7" />
      <circle className="instrument-diagram__key" cx="202" cy="218" r="7" />
      <ellipse className="instrument-diagram__black-key" cx="186" cy="244" rx="7" ry="3" />
    </>
  );
}

function AcousticGuitarDrawing() {
  const bodyPath = `
    M247 141L247 123
    C247 107 238 96 222 93L212 91
    C198 89 189 102 180 110
    C173 117 165 119 156 113
    C145 105 139 84 122 81
    C104 77 88 91 81 104
    C73 120 70 138 70 158
    C70 178 73 196 81 212
    C88 225 104 239 122 235
    C139 232 145 211 156 203
    C165 197 173 199 180 206
    C189 214 198 227 212 225L222 223
    C238 220 247 209 247 193L247 175Z
  `;

  return (
    <>
      <path className="instrument-diagram__body" d={bodyPath} />
      <path className="instrument-diagram__detail" d={bodyPath} transform="translate(160 158) scale(0.9) translate(-160 -158)" />
      <circle className="instrument-diagram__accent" cx="202" cy="158" r="27" />
      <circle className="instrument-diagram__black-key" cx="202" cy="158" r="22" />
      <GuitarNeck strings={guitarStrings} />
      <rect className="instrument-diagram__black-key" x="133" y="133" width="18" height="51" rx="4" />
      <rect className="instrument-diagram__key" x="138" y="144" width="5" height="29" rx="1" />
      <Strings positions={guitarStrings} />
    </>
  );
}

function BassGuitarDrawing() {
  return (
    <>
      <path className="instrument-diagram__body" d="M239 143C267 118 264 80 246 84 231 87 230 115 210 112 180 102 183 71 163 85 146 101 151 113 131 123 96 142 86 184 108 219 134 252 180 252 211 225 237 207 257 179 239 174Z" />
      <path className="instrument-diagram__accent" d="M172 112 239 139 242 174 177 206 149 179Z" />
      <GuitarNeck strings={bassStrings} />
      <rect className="instrument-diagram__black-key" x="183" y="143" width="12" height="31" rx="3" />
      <rect className="instrument-diagram__black-key" x="210" y="143" width="12" height="31" rx="3" />
      <rect className="instrument-diagram__key" x="136" y="140" width="15" height="37" rx="3" />
      <Strings positions={bassStrings} />
      <circle className="instrument-diagram__key" cx="218" cy="198" r="7" />
      <circle className="instrument-diagram__key" cx="203" cy="220" r="7" />
      <ellipse className="instrument-diagram__black-key" cx="181" cy="243" rx="7" ry="3" />
    </>
  );
}

function KeyboardDrawing() {
  const whiteKeys = Array.from({ length: 28 }, (_, index) => index);
  const blackKeys = whiteKeys.filter((index) => [0, 1, 3, 4, 5].includes(index % 7) && index < 27);

  return (
    <>
      <path className="instrument-diagram__detail" d="M206 215 384 313M394 215 216 313" />
      <rect className="instrument-diagram__body" x="73" y="112" width="454" height="118" rx="12" />
      <rect className="instrument-diagram__accent" x="83" y="122" width="434" height="30" rx="6" />
      {[100, 107, 114, 121, 128, 462, 469, 476, 483, 490].map((x) => <path className="instrument-diagram__detail" key={x} d={`M${x} 129V144`} />)}
      <rect className="instrument-diagram__black-key" x="269" y="128" width="40" height="18" rx="3" />
      <circle className="instrument-diagram__key" cx="328" cy="137" r="5" />
      {whiteKeys.map((index) => <rect className="instrument-diagram__key" key={index} x={90 + index * 15} y="160" width="15" height="58" rx="1" />)}
      {blackKeys.map((index) => <rect className="instrument-diagram__black-key" key={index} x={100 + index * 15} y="160" width="9" height="34" rx="1" />)}
      <path className="instrument-diagram__detail" d="M196 157V151H297V157" />
      <circle className="instrument-diagram__black-key" cx="350" cy="137" r="3" />
      <path className="instrument-diagram__detail" d="M378 229V267Q378 280 351 282" />
      <rect className="instrument-diagram__body" x="281" y="282" width="73" height="14" rx="5" />
      <rect className="instrument-diagram__accent" x="320" y="273" width="19" height="23" rx="4" />
    </>
  );
}

function DrumDrawing() {
  return (
    <>
      <ellipse className="instrument-diagram__body" cx="382" cy="69" rx="29" ry="11" />
      <path className="instrument-diagram__detail" d="M382 80V150M382 135 363 157M382 135 402 157" />
      <path className="instrument-diagram__detail" d="M133 99V271M133 253 103 281M133 253 163 281M464 109V267M464 249 440 280M464 249 490 280M149 175V286M149 272 123 297M149 272 174 297" />
      <ellipse className="instrument-diagram__accent" cx="133" cy="102" rx="58" ry="10" />
      <ellipse className="instrument-diagram__accent" cx="464" cy="108" rx="60" ry="11" />
      <ellipse className="instrument-diagram__accent" cx="149" cy="174" rx="43" ry="7" />
      <ellipse className="instrument-diagram__accent" cx="149" cy="181" rx="43" ry="7" />
      <path className="instrument-diagram__detail" d="M252 125 269 205M352 124 332 207" />
      <rect className="instrument-diagram__body" x="215" y="123" width="70" height="45" rx="10" />
      <ellipse className="instrument-diagram__key" cx="250" cy="123" rx="35" ry="13" />
      <rect className="instrument-diagram__body" x="316" y="124" width="78" height="48" rx="10" />
      <ellipse className="instrument-diagram__key" cx="355" cy="124" rx="39" ry="14" />
      <rect className="instrument-diagram__body" x="412" y="191" width="71" height="67" rx="10" />
      <ellipse className="instrument-diagram__key" cx="447" cy="191" rx="36" ry="14" />
      <path className="instrument-diagram__detail" d="M419 252V286M473 252V286" />
      <rect className="instrument-diagram__body" x="160" y="208" width="70" height="31" rx="8" />
      <ellipse className="instrument-diagram__key" cx="195" cy="208" rx="35" ry="12" />
      <path className="instrument-diagram__detail" d="M195 239V270M195 260 175 281M195 260 215 281" />
      <circle className="instrument-diagram__body" cx="300" cy="229" r="71" />
      <circle className="instrument-diagram__key" cx="300" cy="229" r="60" />
      <circle className="instrument-diagram__accent" cx="300" cy="229" r="22" />
      <path className="instrument-diagram__detail" d="M239 275 231 295M361 275 369 295M300 284V308" />
      <rect className="instrument-diagram__accent" x="286" y="301" width="28" height="19" rx="4" />
      <rect className="instrument-diagram__body" x="131" y="286" width="34" height="12" rx="4" />
      <path className="instrument-diagram__detail" d="M269 42 321 70M279 74 320 40" />
    </>
  );
}

function ViolinDrawing() {
  return (
    <>
      <path className="instrument-diagram__body" d="M218 126C204 120 184 126 181 145C177 163 188 174 197 180L190 187C201 192 202 203 193 209L185 216C168 228 169 250 181 267C194 285 215 292 230 292C245 292 266 285 279 267C291 250 292 228 275 216L267 209C258 203 259 192 270 187L263 180C272 174 283 163 279 145C276 126 256 120 242 126Z" />
      <path className="instrument-diagram__detail" d="M218 133C203 127 190 133 187 147C184 163 198 172 204 181M242 133C257 127 270 133 273 147C276 163 262 172 256 181M190 221C175 235 178 253 188 266C201 281 218 285 230 285C242 285 259 281 272 266C282 253 285 235 270 221" />
      <rect className="instrument-diagram__body" x="220" y="74" width="20" height="83" rx="4" />
      <path className="instrument-diagram__accent" d="M221 89H239L244 199H216Z" />
      <path className="instrument-diagram__body" d="M220 48H240L238 84H222Z" />
      <path className="instrument-diagram__body" d="M223 49C215 39 217 25 229 24C242 23 246 38 237 44L235 49Z" />
      <path className="instrument-diagram__detail" d="M231 31C223 29 222 39 230 39C235 39 237 33 231 31M226 52V80M234 52V80" />
      {[57, 73].map((y) => (
        <g key={y}>
          <path className="instrument-diagram__detail" d={`M208 ${y}H252`} />
          <ellipse className="instrument-diagram__hardware" cx="207" cy={y} rx="7" ry="4" />
          <ellipse className="instrument-diagram__hardware" cx="253" cy={y} rx="7" ry="4" />
        </g>
      ))}
      <path className="instrument-diagram__black-key" d="M223 237H237L243 265Q230 277 217 265Z" />
      <path className="instrument-diagram__key" d="M220 215Q230 210 240 215L244 224H216Z" />
      <path className="instrument-diagram__detail" d="M224 222Q230 215 236 222" />
      {[226, 229, 232, 235].map((x) => (
        <g key={x}>
          <path className="instrument-diagram__string" d={`M${x} 55V246`} />
          <circle className="instrument-diagram__hardware" cx={x} cy="245" r="2" />
        </g>
      ))}
      <path className="instrument-diagram__detail" d="M202 195C193 197 203 207 198 215C191 224 193 231 200 232M258 195C267 197 257 207 262 215C269 224 267 231 260 232" />
      <circle className="instrument-diagram__black-key" cx="202" cy="195" r="2" />
      <circle className="instrument-diagram__black-key" cx="258" cy="195" r="2" />
      <ellipse className="instrument-diagram__hardware" cx="204" cy="277" rx="24" ry="11" transform="rotate(12 204 277)" />
      {/* The bow is a separate accessory, shown beside the instrument. */}
      <path className="instrument-diagram__body" d="M375 42Q384 35 385 47Q380 153 381 280H377Q377 153 375 42Z" />
      <path className="instrument-diagram__string" d="M375 46 371 274M373 46 369 274" />
      <rect className="instrument-diagram__hardware" x="367" y="271" width="16" height="14" rx="2" />
      <path className="instrument-diagram__detail" d="M377 285V294M373 294H382" />
    </>
  );
}

function SaxophoneDrawing() {
  return (
    <>
      {/* A support accessory connects to the body; it is not part of the tubing. */}
      <path className="instrument-diagram__detail" d="M92 90C63 25 153 25 134 90L116 127 151 174 251 184M92 90 116 127" />
      <path className="instrument-diagram__hardware" d="M246 180H255V189H246Z" />
      <path className="instrument-diagram__accent" d="M211 57C240 44 270 58 267 80C266 95 255 102 248 116L236 110C243 95 257 85 253 76C249 65 231 63 211 70Z" />
      <path className="instrument-diagram__body" d="M236 109 254 112 278 244C282 264 301 277 318 263C332 252 335 233 333 220L354 215C363 249 350 279 326 292C302 307 276 292 266 274C257 260 256 244 252 226Z" />
      <path className="instrument-diagram__accent" d="M333 222 340 182 330 163Q350 148 381 159L370 185 355 226Z" />
      <ellipse className="instrument-diagram__surface" cx="355" cy="164" rx="26" ry="10" transform="rotate(-7 355 164)" />
      <ellipse className="instrument-diagram__hardware" cx="355" cy="164" rx="18" ry="5" transform="rotate(-7 355 164)" />
      <path className="instrument-diagram__black-key" d="M180 47 215 54 211 69 179 58Z" />
      <path className="instrument-diagram__key" d="M180 58 210 64 208 68 180 61Z" />
      <path className="instrument-diagram__hardware" d="M197 51 204 52 201 66 194 65Z" />
      <path className="instrument-diagram__detail" d="M196 55 204 57M196 61 202 62M255 121 275 237M242 113 255 94 261 92M252 120 248 110" />
      {[132, 153, 174, 197, 218].map((y, index) => {
        const x = 247 + index * 4;
        return (
          <g key={y}>
            <path className="instrument-diagram__detail" d={`M${x} ${y}H${x + 15}`} />
            <circle className="instrument-diagram__key" cx={x} cy={y} r="7" />
            <circle className="instrument-diagram__hardware" cx={x} cy={y} r="3" />
          </g>
        );
      })}
      <path className="instrument-diagram__hardware" d="M267 183 278 188 276 193 267 190Z" />
      <path className="instrument-diagram__detail" d="M274 241Q288 232 298 245L294 268Q278 273 273 258ZM306 266Q319 260 326 270L321 281Q309 288 302 280ZM274 252 295 252M308 274 324 274" />
      <path className="instrument-diagram__detail" d="M282 276Q301 294 320 282M263 117 279 210" />
    </>
  );
}

function UkuleleDrawing() {
  const strings = [160, 164, 168, 172];

  return (
    <>
      <path className="instrument-diagram__body" d="M277 149V134C277 112 261 100 240 103C221 106 218 120 203 121C190 122 184 103 169 99C145 91 117 102 106 124C94 149 94 182 106 207C117 229 145 240 169 232C184 228 190 209 203 210C218 211 221 225 240 228C261 231 277 219 277 197V183Z" />
      <circle className="instrument-diagram__accent" cx="234" cy="166" r="23" />
      <circle className="instrument-diagram__black-key" cx="234" cy="166" r="18" />
      <path className="instrument-diagram__body" d="M259 149 445 153V179L259 183Z" />
      <path className="instrument-diagram__accent" d="M259 152 440 155V177L259 180Z" />
      <path className="instrument-diagram__body" d="M445 153 498 146Q510 146 510 158V174Q510 186 498 186L445 179Z" />
      <rect className="instrument-diagram__black-key" x="147" y="148" width="22" height="36" rx="4" />
      <path className="instrument-diagram__detail" d="M438 155V177" />
      {[276, 296, 316, 339, 362, 386, 412].map((x) => (
        <path className="instrument-diagram__detail" key={x} d={`M${x} 155V177`} />
      ))}
      {strings.map((y, index) => {
        const x = index < 2 ? 472 : 492;
        const tunerY = index % 2 === 0 ? 140 : 192;

        return (
          <g key={y}>
            <path className="instrument-diagram__detail" d={`M${x} ${tunerY}V${y}`} />
            <ellipse className="instrument-diagram__hardware" cx={x} cy={tunerY} rx="6" ry="4" />
            <path className="instrument-diagram__string" d={`M157 ${y}H${x}`} />
          </g>
        );
      })}
    </>
  );
}

function FluteDrawing() {
  return (
    <>
      <rect className="instrument-diagram__body" x="71" y="156" width="458" height="32" rx="7" />
      <rect className="instrument-diagram__hardware" x="71" y="157" width="13" height="30" rx="4" />
      <rect className="instrument-diagram__hardware" x="188" y="154" width="12" height="36" rx="2" />
      <rect className="instrument-diagram__hardware" x="427" y="154" width="12" height="36" rx="2" />
      <ellipse className="instrument-diagram__accent" cx="119" cy="161" rx="25" ry="14" />
      <ellipse className="instrument-diagram__black-key" cx="119" cy="161" rx="11" ry="7" />
      <path className="instrument-diagram__detail" d="M209 144H417M445 144H513M208 144V156M417 144V156M445 144V156M513 144V156" />
      {[219, 244, 269, 294, 319, 344, 369, 394, 453, 478, 503].map((x) => (
        <g key={x}>
          <path className="instrument-diagram__detail" d={`M${x} 144V163`} />
          <circle className="instrument-diagram__key" cx={x} cy="172" r="10" />
        </g>
      ))}
      <path className="instrument-diagram__detail" d="M265 183V198H283M322 183V197H342M476 183V198H493" />
      <ellipse className="instrument-diagram__surface" cx="526" cy="172" rx="5" ry="15" />
    </>
  );
}

function ClarinetDrawing() {
  return (
    <>
      <path className="instrument-diagram__body" d="M93 166 126 151 160 153V183L124 183 93 174Z" />
      <path className="instrument-diagram__key" d="M95 174 122 178 144 178V184H122L95 177Z" />
      <rect className="instrument-diagram__accent" x="130" y="151" width="16" height="35" rx="3" />
      <path className="instrument-diagram__body" d="M157 153Q176 146 194 153V183Q176 190 157 183Z" />
      <rect className="instrument-diagram__body" x="192" y="151" width="116" height="34" rx="5" />
      <rect className="instrument-diagram__body" x="306" y="151" width="129" height="34" rx="5" />
      <path className="instrument-diagram__body" d="M433 151C461 150 481 146 504 135V201C481 190 461 186 433 185Z" />
      <ellipse className="instrument-diagram__accent" cx="505" cy="168" rx="8" ry="33" />
      <path className="instrument-diagram__detail" d="M205 142H295M314 142H419M204 142V153M295 142V153M314 142V153M419 142V153" />
      {[215, 238, 261, 285, 325, 349, 373, 397, 419].map((x) => (
        <g key={x}>
          <path className="instrument-diagram__detail" d={`M${x} 142V160`} />
          <circle className="instrument-diagram__key" cx={x} cy="166" r="7" />
          <circle className="instrument-diagram__black-key" cx={x} cy="166" r="3" />
        </g>
      ))}
      <path className="instrument-diagram__detail" d="M270 183V194H298M359 183V199H383M385 183V193H406" />
    </>
  );
}

function TrumpetDrawing() {
  return (
    <>
      <path className="instrument-diagram__body" d="M77 121H89L109 131H131V142H110L89 152H77Z" />
      <ellipse className="instrument-diagram__surface" cx="77" cy="136" rx="5" ry="15" />
      <path className="instrument-diagram__body" d="M126 128H377V144H126Z" />
      <path className="instrument-diagram__accent" d="M371 128H398C429 128 437 181 398 181H338V165H398C415 165 415 144 398 144H371Z" />
      <path className="instrument-diagram__body" d="M251 171H217C186 171 185 211 217 211H407C448 211 476 224 520 237V169C480 186 450 195 407 195H217C207 195 207 187 217 187H251Z" />
      <ellipse className="instrument-diagram__accent" cx="520" cy="203" rx="11" ry="34" />
      <path className="instrument-diagram__hardware" d="M260 198V222H291V198H305V222Q305 236 290 236H261Q246 236 246 222V198Z" />
      <path className="instrument-diagram__hardware" d="M312 200V238H339V200H352V240Q352 252 338 252H312Q299 252 299 240V200Z" />
      {[251, 287, 323].map((x) => (
        <g key={x}>
          <rect className="instrument-diagram__body" x={x} y="122" width="27" height="95" rx="4" />
          <path className="instrument-diagram__detail" d={`M${x + 13.5} 122V103`} />
          <rect className="instrument-diagram__surface" x={x + 2} y="99" width="23" height="8" rx="4" />
          <path className="instrument-diagram__detail" d={`M${x + 2} 130H${x + 25}M${x + 2} 210H${x + 25}`} />
        </g>
      ))}
      <path className="instrument-diagram__detail" d="M387 181v11h18" />
      <circle className="instrument-diagram__hardware" cx="405" cy="192" r="4" />
    </>
  );
}

// Callouts are keyed by the same physical-part IDs as the orientation content.
// Each entry is [label x, label y, part x, part y].
const diagrams = {
  'electric-guitar': {
    Drawing: ElectricGuitarDrawing,
    markers: {
      body: [61, 253, 105, 226],
      neck: [371, 79, 371, 142],
      fretboard: [340, 226, 340, 168],
      frets: [305, 83, 310, 144],
      headstock: [510, 85, 501, 143],
      tuners: [558, 183, 516, 182],
      strings: [435, 236, 422, 158],
      pickups: [174, 63, 188, 141],
      'pickup-selector': [262, 56, 229, 116],
      'volume-control': [268, 215, 216, 198],
      'tone-control': [240, 280, 202, 218],
      bridge: [108, 78, 142, 143],
      'output-jack': [147, 293, 186, 244],
    },
  },
  'acoustic-guitar': {
    Drawing: AcousticGuitarDrawing,
    markers: {
      body: [61, 253, 105, 226],
      soundboard: [77, 94, 110, 133],
      'sound-hole': [199, 66, 202, 136],
      neck: [371, 79, 371, 142],
      fretboard: [340, 226, 340, 168],
      frets: [305, 83, 310, 144],
      headstock: [510, 85, 501, 143],
      tuners: [558, 183, 516, 182],
      strings: [402, 282, 404, 158],
      bridge: [110, 284, 136, 183],
      saddle: [183, 291, 141, 174],
      nut: [455, 228, 453, 172],
    },
  },
  keyboard: {
    Drawing: KeyboardDrawing,
    markers: {
      keyboard: [61, 270, 87, 228],
      'white-keys': [192, 270, 192, 216],
      'black-keys': [356, 80, 359, 168],
      'key-groups': [245, 61, 245, 151],
      pedals: [266, 324, 291, 294],
      'sustain-pedal': [377, 324, 330, 292],
      speakers: [105, 68, 114, 128],
      'headphone-output': [414, 53, 350, 137],
    },
  },
  'bass-guitar': {
    Drawing: BassGuitarDrawing,
    markers: {
      body: [62, 249, 114, 221],
      neck: [371, 79, 371, 142],
      fretboard: [340, 226, 340, 168],
      frets: [305, 83, 310, 144],
      headstock: [510, 85, 501, 143],
      tuners: [552, 191, 494, 182],
      strings: [435, 236, 422, 158],
      pickups: [195, 65, 189, 143],
      bridge: [109, 82, 142, 143],
      controls: [261, 261, 209, 210],
      'output-jack': [148, 294, 181, 243],
    },
  },
  drums: {
    Drawing: DrumDrawing,
    markers: {
      kick: [360, 332, 321, 288],
      snare: [100, 244, 169, 217],
      'rack-toms': [306, 91, 250, 123],
      'floor-tom': [526, 243, 468, 210],
      'hi-hat': [64, 177, 115, 177],
      crash: [81, 58, 133, 102],
      ride: [530, 65, 474, 108],
      throne: [418, 31, 382, 68],
      pedals: [220, 330, 295, 311],
      sticks: [246, 28, 293, 56],
    },
  },
  violin: {
    Drawing: ViolinDrawing,
    markers: {
      body: [127, 253, 183, 256],
      neck: [302, 107, 240, 105],
      fingerboard: [137, 153, 221, 160],
      scroll: [178, 25, 229, 32],
      pegbox: [286, 34, 239, 61],
      'tuning-pegs': [302, 73, 253, 73],
      strings: [312, 184, 234, 189],
      bridge: [321, 218, 239, 219],
      tailpiece: [312, 291, 237, 265],
      'fine-tuners': [312, 253, 236, 245],
      'chin-rest': [161, 317, 203, 280],
      'f-holes': [126, 204, 198, 215],
      bow: [433, 154, 380, 154],
    },
  },
  saxophone: {
    Drawing: SaxophoneDrawing,
    markers: {
      mouthpiece: [164, 22, 184, 51],
      reed: [156, 93, 184, 61],
      ligature: [239, 23, 200, 57],
      neck: [308, 57, 256, 71],
      body: [205, 257, 260, 240],
      keys: [190, 143, 251, 153],
      'key-guards': [290, 328, 286, 253],
      bell: [420, 145, 369, 162],
      'octave-key': [324, 105, 254, 96],
      'thumb-rest': [335, 196, 273, 189],
      'neck-strap': [75, 140, 104, 109],
    },
  },
  ukulele: {
    Drawing: UkuleleDrawing,
    markers: {
      body: [77, 233, 115, 204],
      'sound-hole': [223, 70, 234, 147],
      neck: [329, 88, 329, 151],
      fretboard: [395, 247, 395, 175],
      frets: [279, 247, 296, 177],
      strings: [364, 289, 360, 164],
      bridge: [140, 74, 152, 150],
      tuners: [524, 89, 492, 140],
    },
  },
  flute: {
    Drawing: FluteDrawing,
    markers: {
      headjoint: [149, 241, 156, 185],
      'lip-plate': [65, 97, 100, 155],
      'embouchure-hole': [148, 81, 119, 161],
      body: [292, 238, 292, 186],
      keys: [344, 91, 344, 168],
      footjoint: [503, 237, 486, 186],
    },
  },
  clarinet: {
    Drawing: ClarinetDrawing,
    markers: {
      mouthpiece: [75, 111, 105, 166],
      reed: [87, 231, 115, 180],
      ligature: [136, 93, 138, 153],
      barrel: [179, 238, 175, 183],
      'upper-joint': [245, 242, 245, 184],
      'lower-joint': [362, 241, 362, 184],
      keys: [343, 91, 349, 166],
      bell: [534, 103, 489, 146],
    },
  },
  trumpet: {
    Drawing: TrumpetDrawing,
    markers: {
      mouthpiece: [66, 78, 86, 127],
      leadpipe: [176, 76, 174, 132],
      valves: [291, 51, 300, 103],
      'valve-slides': [316, 295, 319, 245],
      'tuning-slide': [423, 89, 420, 152],
      bell: [541, 271, 515, 224],
      'water-key': [426, 264, 405, 192],
    },
  },
};

function InstrumentDiagram({ type, instrumentName, parts = [], activePartId }) {
  const diagram = diagrams[type];
  if (!diagram) return null;

  const { Drawing, markers } = diagram;
  const description = `Simplified ${instrumentName} parts diagram. Numbered markers correspond to the parts list.`;

  return (
    <svg className="instrument-diagram" viewBox="0 0 600 360" role="img" aria-label={description}>
      <title>{description}</title>
      <g aria-hidden="true">
        <Drawing />
        {parts.map((part, index) => {
          const marker = markers[part.id];
          if (!marker) return null;
          const [x, y, partX, partY] = marker;

          return (
            <g className={`instrument-diagram__marker${activePartId === part.id ? ' is-active' : ''}`} key={part.id}>
              <path className="instrument-diagram__marker-line" d={`M${x} ${y}L${partX} ${partY}`} />
              <circle className="instrument-diagram__marker-dot" cx={x} cy={y} r="13" />
              <text className="instrument-diagram__marker-label" x={x} y={y} textAnchor="middle" dominantBaseline="central">{index + 1}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export default InstrumentDiagram;
