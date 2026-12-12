// npm i @actions/core  (then commit node_modules or bundle with @vercel/ncc)
const core = require('@actions/core');
core.info(`Hello, ${core.getInput('who')}`);
core.setOutput('time', new Date().toISOString());
