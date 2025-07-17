This repo replicates an issue using mastra in next.js when deployed to cloudflare workers.

It was created by;

- Following opennext.js cloudflare docs: https://opennext.js.org/cloudflare/get-started
- Adding the files from integrating mastra with next.js doc: https://mastra.ai/en/docs/frameworks/web-frameworks/next-js
- Updating codebase to use a suitable serverless storage, in this case D1

While this runs locally as expected upon trying to deploy to cloudflare the wasm version of xxhash fails to resolve correctly;

```shell
Applying code patches: 1.921s
# copyPackageTemplateFiles
⚙️ Bundling the OpenNext server...

✘ [ERROR] Could not resolve "xxhash-wasm"

    .open-next/server-functions/default/node_modules/@mastra/memory/dist/index.js:6:19:
      6 │ import xxhash from 'xxhash-wasm';
        ╵                    ~~~~~~~~~~~~~

  The module "./workerd/xxhash-wasm.js" was not found on the file system:

    .open-next/server-functions/default/node_modules/xxhash-wasm/package.json:10:15:
      10 │     "workerd": "./workerd/xxhash-wasm.js",
         ╵                ~~~~~~~~~~~~~~~~~~~~~~~~~~

  You can mark the path "xxhash-wasm" as external to exclude it from the bundle, which will remove
  this error and leave the unresolved path in the bundle.

✘ [ERROR] Could not resolve "cloudflare/_shims/auto/runtime"

    .open-next/server-functions/default/node_modules/cloudflare/_shims/index.mjs:5:22:
      5 │ import * as auto from 'cloudflare/_shims/auto/runtime';
        ╵                       ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

  The module "./_shims/auto/runtime.mjs" was not found on the file system:

    .open-next/server-functions/default/node_modules/cloudflare/package.json:70:19:
      70 │         "default": "./_shims/auto/*.mjs"
         ╵                    ~~~~~~~~~~~~~~~~~~~~~

  You can mark the path "cloudflare/_shims/auto/runtime" as external to exclude it from the bundle,
  which will remove this error and leave the unresolved path in the bundle.

/Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:1463
  let error = new Error(text);
              ^

Error: Build failed with 2 errors:
.open-next/server-functions/default/node_modules/@mastra/memory/dist/index.js:6:19: ERROR: Could not resolve "xxhash-wasm"
.open-next/server-functions/default/node_modules/cloudflare/_shims/index.mjs:5:22: ERROR: Could not resolve "cloudflare/_shims/auto/runtime"
    at failureErrorWithLog (/Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:1463:15)
    at /Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:924:25
    at runOnEndCallbacks (/Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:1303:45)
    at buildResponseToResult (/Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:922:7)
    at /Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:949:16
    at responseCallbacks.<computed> (/Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:601:9)
    at handleIncomingPacket (/Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:656:12)
    at Socket.readFromStdout (/Users/tim/code/timreynolds/my-cf-mastra-next-app/node_modules/esbuild/lib/main.js:579:7)
    at Socket.emit (node:events:518:28)
    at Socket.emit (node:domain:489:12) {
  errors: [Getter/Setter],
  warnings: [Getter/Setter]
}

Node.js v22.15.0
```
