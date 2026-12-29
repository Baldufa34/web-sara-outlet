import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import { LaSaraOutletWebBoutique } from './LaSaraOutletWebBoutique';
import './base.css';
const root = document.getElementById('root');
if (root) hydrateRoot(root, <LaSaraOutletWebBoutique />);
