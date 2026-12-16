# Type Script 

    -   Statically typed programming language on top of JavaScript, it a superset to JavaScript.
    -   JS is not compiled, it is intrepretted and dynamically typed. 
    -   TS compiler is called as tsc.
    -   tsc to be installed along with node
    -   

    number = 1
    number = "one"

    compiletime vs runtime

# install 
-   Go to node.js website install node on the machine
-   Why do we need node?
    - node vm is there that is running, created uisng c++. runtime, gc, memory allocation, deallocation, manymore things it does.
    - node runs a runtime that contains v8 execution engine.

    ts -> tsc(node) -> compiles(no errors) -> transpiles -> js -> javascript runtime (v8)

```bash
node --version
npm  --version
npm install -g typescript # official typescript compiler
tsc --version

npx tsx 1-demo/main.ts
node 1-demo/main.ts 
tsc 1-demo/main.ts && node main.js

# if more files are there like example 4 run the below command
npx tsx main.ts

# otherwise need to compile the module as --commonjs and then run node main.js
tsc main.ts --module commonjs 
tsc main.ts --module es2020

```

node 
npm  --> Node package manager
npx  -> Node package execution 
nvm  -> node version manager
tsc  -> typescript compailer
