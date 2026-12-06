/**
 * Main Entry Point
 * Requirement ID: TASK-001
 *
 * React application entry point with Grocery Template
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import GroceryTemplate from './templates/GroceryTemplate';

// Import styles
import './index.css';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <GroceryTemplate />
  </React.StrictMode>
);