import { build, context } from "esbuild";
const options = {
  entryPoints: ["task1", "task2", "task3"].map(task => ({
    in: task + "/src/main.jsx", out: task + "/assets/app",
  })),
  outdir: ".",
  bundle: true,
  minify: true,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
};
if (process.argv.includes("--serve")) {
  const ctx = await context(options);
  await ctx.watch();
  const server = await ctx.serve({ servedir: "." });
  console.log("http://localhost:" + server.port);
} else {
  await build(options);
}
