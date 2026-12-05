// import React from 'react';
// import { createRoot } from 'react-dom/client';
// import App from './App.jsx';
// // import './styles.css';
// import './styles/index.css';

// // createRoot(document.getElementById('root')).render(
// //   <React.StrictMode>
// //     <App />
// //   </React.StrictMode>
// // );


// createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <div className="page">
//       <App />
//     </div>
//   </React.StrictMode>
// );



import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { installRouter } from './router.js';
import './styles/index.css';

installRouter();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="page">
      <App />
    </div>
  </React.StrictMode>
);
