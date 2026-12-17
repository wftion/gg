const path = require("path");

module.exports = {
  entry: "./SRC/index.jsx",
  output: {
    path: path.resolve(__dirname, "public/assets/js"),
    filename: "bundle.js",
    clean: true,
  },
  resolve: { extensions: [".js", ".jsx"] },
  module: {
    rules: [{
      test: /\.jsx?$/,
      exclude: /node_modules/,
      use: {
        loader: "babel-loader",
        options: { presets: [["@babel/preset-react", { runtime: "automatic" }]] },
      },
    }],
  },
};
