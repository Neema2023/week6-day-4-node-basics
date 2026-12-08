1. A program that runs JavaScript outside the browser: the V8 engine plus system APIs.
2. In Node: read files, read command-line arguments, read environment variables. Not in Node: use the DOM.
3. Only the arguments I typed after the script name.
4. It uses the correct separator for each operating system.
5. The program failed. Scripts, CI pipelines and other programs check it.
6. .env holds secrets. .env.example lists the variable names without real values.
7. npm installs and manages packages. npx runs a package's command.
