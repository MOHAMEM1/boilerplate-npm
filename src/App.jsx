import React, { useState } from 'react';
import { Package, Download, Trash2, Link, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import './App.css';

const AVAILABLE_PACKAGES = [
  { name: 'express', version: '^4.18.2', desc: 'Fast, unopinionated, minimalist web framework' },
  { name: 'mongoose', version: '^7.0.3', desc: 'MongoDB object modeling designed to work in an asynchronous environment' },
  { name: 'helmet', version: '^6.1.5', desc: 'Help secure Express apps with various HTTP headers' },
  { name: 'cors', version: '^2.8.5', desc: 'Node.js CORS middleware' },
  { name: 'dotenv', version: '^16.0.3', desc: 'Loads environment variables from .env file' }
];

function App() {
  const [dependencies, setDependencies] = useState({});

  const installPackage = (pkg) => {
    console.log('Installing:', pkg.name);
    setDependencies(prev => ({
      ...prev,
      [pkg.name]: pkg.version
    }));
  };

  const uninstallPackage = (pkgName) => {
    console.log('Uninstalling:', pkgName);
    setDependencies(prev => {
      const newDeps = { ...prev };
      delete newDeps[pkgName];
      return newDeps;
    });
  };

  const generatePackageJson = () => {
    const pkg = {
      "name": "fcc-learn-npm-package-json",
      "author": "Mohamed El Mahfoudi",
      "description": "A project that teaches how to manage npm packages.",
      "keywords": ["freecodecamp", "npm", "package.json"],
      "license": "MIT",
      "version": "1.2.0",
      "main": "server.js",
      "scripts": {
        "start": "node server.js"
      },
      "dependencies": dependencies
    };

    return JSON.stringify(pkg, null, 2);
  };

  // Syntax highlighting for the JSON
  const renderHighlightedJson = (jsonString) => {
    const lines = jsonString.split('\n');
    return lines.map((line, i) => {
      // Basic highlighting
      const highlightedLine = line
        .replace(/"([^"]+)":/g, '<span class="code-key">"$1"</span>:')
        .replace(/: "([^"]+)"/g, ': <span class="code-string">"$1"</span>')
        .replace(/([{}[\],])/g, '<span class="code-bracket">$1</span>');
      
      return (
        <div key={i} dangerouslySetInnerHTML={{ __html: highlightedLine }} />
      );
    });
  };

  return (
    <div className="app-container">
      <header className="header">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1><span className="gradient-text">boilerplate-npm</span></h1>
          <p>Interactive Package Manager Simulator for FreeCodeCamp Curriculum</p>
        </motion.div>
      </header>

      <main className="simulator-container">
        {/* Left Panel: Package Manager */}
        <motion.div 
          className="panel glass"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2><Package /> NPM Registry (Mock)</h2>
          <div className="package-list">
            {AVAILABLE_PACKAGES.map((pkg) => {
              const isInstalled = Boolean(dependencies[pkg.name]);
              return (
                <div key={pkg.name} className="package-item">
                  <div className="package-info">
                    <h3>{pkg.name} <span style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>{pkg.version}</span></h3>
                    <p>{pkg.desc}</p>
                  </div>
                  {isInstalled ? (
                    <button onClick={() => uninstallPackage(pkg.name)} className="btn btn-uninstall">
                      <Trash2 size={16} style={{ marginBottom: '-3px', marginRight: '5px' }}/> Remove
                    </button>
                  ) : (
                    <button onClick={() => installPackage(pkg)} className="btn btn-install">
                      <Download size={16} style={{ marginBottom: '-3px', marginRight: '5px' }}/> Install
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Panel: package.json */}
        <motion.div 
          className="panel glass"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2><Terminal /> package.json (Live)</h2>
          <div className="code-block">
            {renderHighlightedJson(generatePackageJson())}
          </div>
        </motion.div>
      </main>

      <footer style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '50px' }}>
        <p>Developed by <strong>Mohamed El Mahfoudi</strong></p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '15px' }}>
          <a href="https://github.com/MOHAMEM1/boilerplate-npm" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--accent-color)', textDecoration: 'none' }}>
            <Link size={18} /> Source Code
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
