const fs = require("fs");
const axios = require("axios");

function cat(path, outputFile) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading ${path}:\n  ${err.message}`);
      process.exit(1);
    }
    handleOutput(data, outputFile);
  });
}

async function webCat(url, outputFile) {
  try {
    const res = await axios.get(url);
    handleOutput(res.data, outputFile);
  } catch (err) {
    console.error(`Error fetching${url}:\n  ${err.message}`);
    process.exit(1);
  }
}

function handleOutput(data, outputFile) {
  if (outputFile) {
    fs.writeFile(outputFile, data, "utf8", function (err) {
      if (err) {
        console.error(`Couldn't write ${outputFile}:\n  ${err.message}`);
        process.exit(1);
      }
    });
  } else {
    console.log(data);
  }
}

let outputFile = null;
let arg;

if (process.argv[2] === "--out") {
  outputFile = process.argv[3];
  arg = process.argv[4];
} else {
  arg = process.argv[2];
}

if (arg.startsWith("http")) {
  webCat(arg, outputFile);
} else {
  cat(arg, outputFile);
}