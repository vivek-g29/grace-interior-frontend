// import { useState } from 'react';
// import { MEDIA_BASE } from '../config.js';

// /** Photo or video from the media folder; shows an emoji card if the file is missing. */
// export default function Media({ item }) {
//   const [failed, setFailed] = useState(false);
//   const src = MEDIA_BASE + item.fileName;

//   if (failed) {
//     return <span className="media-fallback" aria-hidden="true">{item.emoji}</span>;
//   }
//   if (item.mediaKind === 'VIDEO') {
//     return (
//       <video src={src} controls muted playsInline preload="metadata" onError={() => setFailed(true)} />
//     );
//   }
//   return <img src={src} alt={item.title} loading="lazy" onError={() => setFailed(true)} />;
// }



import { useState } from 'react';
import { MEDIA_BASE } from '../config.js';

/** Photo or video preview from the media folder; shows an emoji card if the file is missing. */
export default function Media({ item }) {
  const [failed, setFailed] = useState(false);
  const src = MEDIA_BASE + item.fileName;

  if (failed) {
    return <span className="media-fallback" aria-hidden="true">{item.emoji}</span>;
  }
  if (item.mediaKind === 'VIDEO') {
    // #t=0.1 makes browsers show a real frame as the preview picture
    return (
      <video src={`${src}#t=0.1`} muted playsInline preload="metadata" tabIndex={-1}
             onError={() => setFailed(true)} />
    );
  }
  return <img src={src} alt={item.title} loading="lazy" onError={() => setFailed(true)} />;
}