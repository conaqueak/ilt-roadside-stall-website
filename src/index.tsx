import * as React from 'react';
import * as ReactDOM from 'react-dom';

import App from './app';

import './scss/index.scss';

const root = document.getElementById('root');
if (process.env.NODE_ENV === 'development') {
	ReactDOM.render(
		<React.StrictMode>
			<App />
		</React.StrictMode>,
		root
	);
} else {
	ReactDOM.render(<App />, root);
}