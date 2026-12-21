import { render } from 'preact';
// Self-hosted font: no request to Google Fonts, so nothing about the visitor leaves the device.
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import './styles.css';
import { App } from './app';

render(<App />, document.getElementById('app')!);
