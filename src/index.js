import React from 'react';
import ReactDOM from 'react-dom/client';
// Self-hosted Rubik (only the weights the site uses); avoids a render-blocking request to Google Fonts.
import '@fontsource/rubik/400';
import '@fontsource/rubik/500';
import '@fontsource/rubik/700';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
