const fs = require("fs");
const axios = require("axios");

function cat(path) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading ${path}:\n  ${err.message}`);
      process.exit(1);
    }
    console.log(data);
  });
}

async function webCat(url) {
  try {
    const res = await axios.get(url);
    console.log(res.data);
  } catch (err) {
    console.error(`Error fetching${url}:\n  ${err.message}`);
    process.exit(1);
  }
}

const arg = process.argv[2];

if (arg.startsWith("http")) {
  webCat(arg);
} else {
  cat(arg);
}