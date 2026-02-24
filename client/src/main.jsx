import React from "react";
import ReactDom from "react-dom/client";
import { Toaster } from 'react-hot-toast';
import './index.css';
import App from "./App";

ReactDom.createRoot(document.getElementById("root")).render(
  <>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: 'rgba(15, 10, 30, 0.95)',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.12)',
          backdropFilter: 'blur(12px)',
          borderRadius: '12px',
          fontSize: '14px',
        },
        success: {
          iconTheme: { primary: '#a78bfa', secondary: '#0f0a1e' },
        },
        error: {
          iconTheme: { primary: '#f87171', secondary: '#0f0a1e' },
        },
      }}
    />
  </>
);