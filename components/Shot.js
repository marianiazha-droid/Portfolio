'use client';
import { useState } from 'react';

// Shows a coloured placeholder; the image appears on top once the file exists.
export function Shot({ color, title, src, alt, style }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`shot ${color}`} style={style}>
      {title}
      {ok && <img src={src} alt={alt} onError={() => setOk(false)} />}
    </div>
  );
}

export function Portrait() {
  const [ok, setOk] = useState(true);
  return (
    <div className="portrait">
      <span>SM</span>
      {ok && (
        <img
          src="/images/portrait.jpg"
          alt="Portrait of Siti Mariani binti Azha"
          onError={() => setOk(false)}
        />
      )}
    </div>
  );
}
