// Runs the whole project on this PC: website :3000, dashboard :3001, API :3002
require("./node-compat");
const fs = require("fs");
const net = require("net");
const path = require("path");
const crypto = require("crypto");
const { exec } = require("child_process");

process.chdir(__dirname);
if (!fs.existsSync(".env")) {
  fs.writeFileSync(
    ".env",
    `PORT=3002\nMONGO_URL=mongodb://127.0.0.1:27017/zerodha_clone\nsecret=${crypto.randomBytes(32).toString("hex")}\n`
  );
}
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const fail = (msg) => {
  console.error("\nERROR: " + msg + "\n");
  process.exit(1);
};

const checkPort = (port) =>
  new Promise((resolve) => {
    const s = net.connect(port, "127.0.0.1");
    s.once("connect", () => fail(`Port ${port} is already in use. Close the other app using it and try again.`));
    s.once("error", resolve);
  });

const serve = (dir, port) => {
  const build = path.join(__dirname, "..", dir, "build");
  const app = express();
  app.use(express.static(build));
  app.get("*", (req, res) => res.sendFile(path.join(build, "index.html")));
  return new Promise((resolve) => app.listen(port, "127.0.0.1", resolve));
};

(async () => {
  for (const port of [3000, 3001, 3002]) await checkPort(port);
  try {
    await mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 6000 });
  } catch (err) {
    fail("Could not connect to MongoDB: " + err.message + "\nOpen Services in Windows, start 'MongoDB Server', then try again.");
  }
  const { HoldingsModel } = require("./model/HoldingsModel");
  const { PositionsModel } = require("./model/PositionsModel");
  const { holdings, positions } = require("./seedData");
  if (!(await HoldingsModel.countDocuments())) await HoldingsModel.insertMany(holdings);
  if (!(await PositionsModel.countDocuments())) await PositionsModel.insertMany(positions);

  require("./index.js");
  await serve("frontend", 3000);
  await serve("dashboard", 3001);
  console.log("\nWebsite:   http://localhost:3000\nDashboard: http://localhost:3001\n\nKeep this window open. Press Ctrl+C to stop.\n");
  if (process.platform === "win32") exec('start "" http://localhost:3000');
})();
