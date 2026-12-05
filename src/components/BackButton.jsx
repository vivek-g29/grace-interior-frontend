// import { ChevronLeft } from 'lucide-react';

// /** Arrow in the top bar: goes back to the page the visitor came from (same scroll spot), else to `fallback`. */
// export default function BackButton({ fallback = '/' }) {
//   const onClick = (e) => {
//     let cameFromSite = false;
//     try {
//       cameFromSite = Boolean(document.referrer) && new URL(document.referrer).origin === window.location.origin;
//     } catch {
//       cameFromSite = false;
//     }
//     if (cameFromSite && window.history.length > 1) {
//       e.preventDefault();
//       window.history.back();
//     }
//     // otherwise the normal link to `fallback` runs
//   };

//   return (
//     <a className="amc-back" href={fallback} aria-label="Back" onClick={onClick}>
//       <ChevronLeft />
//     </a>
//   );
// }



// import { ChevronLeft } from 'lucide-react';

// /** Goes back to the page the visitor came from (same scroll spot), else to `fallback`.
//  *  With `label` it shows an arrow plus text; without it, just the arrow. */
// export default function BackButton({ fallback = '/', label, className = 'amc-back' }) {
//   const onClick = (e) => {
//     let cameFromSite = false;
//     try {
//       cameFromSite = Boolean(document.referrer) && new URL(document.referrer).origin === window.location.origin;
//     } catch {
//       cameFromSite = false;
//     }
//     if (cameFromSite && window.history.length > 1) {
//       e.preventDefault();
//       window.history.back();
//     }
//     // otherwise the normal link to `fallback` runs
//   };

//   return (
//     <a className={className} href={fallback} aria-label={label || 'Back'} onClick={onClick}>
//       <ChevronLeft />{label && <span>{label}</span>}
//     </a>
//   );
// }



import { ChevronLeft } from 'lucide-react';

/** Goes back one step (same scroll spot, no reload). With no history, opens `fallback`.
 *  With `label` it shows an arrow plus text; without it, just the arrow. */
export default function BackButton({ fallback = '/', label, className = 'amc-back' }) {
  const onClick = (e) => {
    if ((window.history.state?.idx || 0) > 0) {
      e.preventDefault();
      window.history.back();
    }
    // otherwise the link to `fallback` is followed
  };

  return (
    <a className={className} href={fallback} aria-label={label || 'Back'} onClick={onClick}>
      <ChevronLeft />{label && <span>{label}</span>}
    </a>
  );
}