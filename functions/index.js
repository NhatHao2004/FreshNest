const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

// Firebase Cloud Functions entry point for FreshNest
exports.helloWorld = onRequest((request, response) => {
  logger.info("FreshNest Cloud Function executed!", { structuredData: true });
  response.send("FreshNest Firebase Cloud Functions operational.");
});
