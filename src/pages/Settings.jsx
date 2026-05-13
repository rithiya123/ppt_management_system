// src/pages/Settings.jsx
import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, User, Globe } from 'lucide-react';

const Settings = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Settings</h1>
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 text-center">
          <SettingsIcon size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500">Settings panel coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;