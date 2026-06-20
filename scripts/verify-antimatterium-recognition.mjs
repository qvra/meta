import fs from "node:fs";

const recognition = JSON.parse(fs.readFileSync("recognitions/antimatterium/ANTIMATTERIUM_QVRA_RECOGNITION.json", "utf8"));
const readme = fs.readFileSync("recognitions/antimatterium/README.md", "utf8");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(recognition.recognition === "QVRA_META_ANTIMATTERIUM_RECOGNITION", "recognition mismatch");
assert(recognition.version === "v0.1.0", "version mismatch");
assert(recognition.recognized_object.owner === "ANTIMATTERIUM", "owner mismatch");
assert(recognition.recognized_object.type === "external runnable lab object", "object type mismatch");
assert(recognition.recognized_object.website === "https://antimatterium.github.io/WWW/", "website missing");
assert(recognition.recognized_object.npm_package.includes("@antimatterium/antimatterium"), "npm package missing");

assert(recognition.qvra_chain.lab.includes("v0.1.0-qvra-antimatterium-lab-object"), "qvra lab release missing");
assert(recognition.qvra_chain.index.includes("v0.1.0-qvra-index-antimatterium-runnable-object"), "qvra index release missing");
assert(recognition.qvra_chain.launch.includes("v0.1.0-qvra-launch-antimatterium-runnable-object"), "qvra launch release missing");

assert(recognition.external_chain.antimatterium_core.includes("v0.2.0-antimatterium-qvra-external-lab-recognition"), "core release missing");
assert(recognition.external_chain.antimatterium_www.includes("v0.1.3-antimatterium-www-qvra-lab-recognition"), "www release missing");
assert(recognition.external_chain.invocorder_profile.includes("v2.0.1-antimatterium-evidence-profile"), "INVOCORDER release missing");

assert(recognition.recognition_statement.includes("qvra recognizes ANTIMATTERIUM"), "statement missing");
assert(recognition.recognition_statement.includes("lab registration"), "lab registration missing");
assert(recognition.recognition_statement.includes("index entry"), "index entry missing");
assert(recognition.recognition_statement.includes("launch entry"), "launch entry missing");

assert(recognition.claim_boundary.claims_current_industrial_antimatter_production === false, "production overclaim");
assert(recognition.claim_boundary.claims_current_starship_readiness === false, "starship overclaim");
assert(recognition.claim_boundary.claims_physical_production_instructions === false, "instruction overclaim");

assert(recognition.completion.QVRA_META_RECOGNITION_BOUND === true, "meta recognition not bound");
assert(recognition.completion.QVRA_LAB_BOUND === true, "lab not bound");
assert(recognition.completion.QVRA_INDEX_BOUND === true, "index not bound");
assert(recognition.completion.QVRA_LAUNCH_BOUND === true, "launch not bound");
assert(recognition.completion.ANTIMATTERIUM_EXTERNAL_OBJECT_RECOGNIZED === true, "external object not recognized");

assert(readme.includes("not current industrial antimatter production"), "readme boundary missing");

console.log("QVRA_META_ANTIMATTERIUM_RECOGNITION_VERIFY_PASS=true");
console.log("QVRA_META_RECOGNITION_BOUND=true");
console.log("QVRA_LAB_BOUND=true");
console.log("QVRA_INDEX_BOUND=true");
console.log("QVRA_LAUNCH_BOUND=true");
console.log("ANTIMATTERIUM_EXTERNAL_OBJECT_RECOGNIZED=true");
console.log("NO_CURRENT_PRODUCTION_CLAIM=true");
console.log("NO_STARSHIP_CLAIM=true");
console.log("NO_PHYSICAL_PRODUCTION_INSTRUCTIONS=true");
