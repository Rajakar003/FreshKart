/**
 * App Component
 * Requirement ID: TASK-001
 *
 * Main application wrapper with global providers
 */

import React from 'react';
import GroceryTemplate from './templates/GroceryTemplate';

const App: React.FC = () => {
  return <GroceryTemplate />;
};

export default App;