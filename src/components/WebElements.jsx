export function WebSVG({ style }) {
  return (
    <svg viewBox="0 0 400 400" style={style} xmlns="http://www.w3.org/2000/svg">
      <g stroke="#cc0000" strokeWidth="1.2" fill="none" opacity="0.18">
        {[30, 60, 90, 120, 150, 180].map(r => <circle key={r} cx="200" cy="200" r={r} />)}
        <line x1="200" y1="20"  x2="200" y2="380" />
        <line x1="20"  y1="200" x2="380" y2="200" />
        <line x1="73"  y1="73"  x2="327" y2="327" />
        <line x1="327" y1="73"  x2="73"  y2="327" />
        <line x1="20"  y1="110" x2="380" y2="290" />
        <line x1="380" y1="110" x2="20"  y2="290" />
        <line x1="110" y1="20"  x2="290" y2="380" />
        <line x1="290" y1="20"  x2="110" y2="380" />
      </g>
    </svg>
  );
}

export function WebCorner({ pos }) {
  const P = {
    topLeft:     { top: 0,    left: 0,  transform: "rotate(0deg)"   },
    topRight:    { top: 0,    right: 0, transform: "rotate(90deg)"  },
    bottomLeft:  { bottom: 0, left: 0,  transform: "rotate(270deg)" },
    bottomRight: { bottom: 0, right: 0, transform: "rotate(180deg)" },
  };
  return (
    <svg
      width="220" height="220" viewBox="0 0 220 220"
      style={{ position: "absolute", ...P[pos], opacity: 0.13, pointerEvents: "none" }}
    >
      <g stroke="#cc0000" strokeWidth="1.5" fill="none">
        {[30, 60, 90, 120, 150, 180].map(r => (
          <path key={r} d={`M 0 0 A ${r} ${r} 0 0 1 ${r} 0`} />
        ))}
        {[0, 15, 30, 45, 60, 75, 90].map(a => {
          const rad = (a * Math.PI) / 180;
          return <line key={a} x1="0" y1="0" x2={Math.cos(rad) * 200} y2={Math.sin(rad) * 200} />;
        })}
      </g>
    </svg>
  );
}

export function WebShot({ x, y }) {
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      width: 100, height: 100,
      pointerEvents: "none",
      transform: "translate(-50%,-50%)",
      animation: "webExpand 0.8s ease forwards",
      zIndex: 50,
    }}>
      <WebSVG style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
