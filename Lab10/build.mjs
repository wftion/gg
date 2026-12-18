import { build } from "esbuild";
await build({
  entryPoints: ["SRC/index.jsx"],
  outfile: "public/assets/js/app.js",
  bundle: true,
  minify: true,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
