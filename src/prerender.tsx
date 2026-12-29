import React from 'react';
import { renderToString } from 'react-dom/server';
import { LaSaraOutletWebBoutique } from './LaSaraOutletWebBoutique';
export function render() { return renderToString(<LaSaraOutletWebBoutique />); }
