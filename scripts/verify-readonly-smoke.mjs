const baseUrl = process.env.FOODSYSTEM_BASE_URL ?? "http://127.0.0.1:3110";

async function getText(path) {
  const response = await fetch(baseUrl + path);
  if (!response.ok) {
    throw new Error(path + " returned HTTP " + response.status);
  }
  return response.text();
}

const home = await getText("/");
if (!home.includes("<html")) {
  throw new Error("Homepage did not return an HTML document");
}

const categories = JSON.parse(await getText("/api/categories"));
if (!Array.isArray(categories) || categories.length === 0) {
  throw new Error("Categories endpoint did not return a non-empty array");
}

const serverTime = JSON.parse(await getText("/api/server-time"));
if (!serverTime.server_dtime || !serverTime.server_date) {
  throw new Error("Server-time endpoint did not return the expected fields");
}

console.log("foodsystem readonly smoke passed: " + categories.length + " categories");
