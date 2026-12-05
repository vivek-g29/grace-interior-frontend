import { useState } from 'react';
import { MEDIA_BASE } from '../config.js';

/**
 * Photo with a fallback chain: tries each file in `srcs` in order (paths are relative to /media/).
 * If none exists it renders `children` (a placeholder) or nothing.
 * Example: <Img srcs={['design/hero-interior.jpg', 'hero-dubai.jpg']} />
 */
export default function Img({ srcs, alt = '', className, children, ...rest }) {
  const list = (Array.isArray(srcs) ? srcs : [srcs]).map((s) =>
    /^(https?:)?\/\//.test(s) || s.startsWith('/') ? s : MEDIA_BASE + s);
  const [i, setI] = useState(0);
  if (i >= list.length) return children ?? null;
  return <img src={list[i]} alt={alt} className={className} onError={() => setI(i + 1)} {...rest} />;
}
