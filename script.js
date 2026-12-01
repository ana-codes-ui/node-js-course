import { parseArgs } from "node:util";

function parseOptions(args) {
  const { values } = parseArgs({
    args,
    options: {
      name: { type: "string", short: "n" },
      shout: { type: "boolean", short: "s", default: false },
    },
  });
  return values;
}

function buildGreeting(name, shout) {
  const text = `Hello, ${name || process.env.NAME || "unknown user"}!`;
  return shout ? text.toUpperCase() : text;
}

const options = parseOptions(process.argv.slice(2));
console.log(buildGreeting(options.name, options.shout));
