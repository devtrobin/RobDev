db = db.getSiblingDB("robdev-api");

if (!db.getCollectionNames().includes("healthchecks")) {
  db.createCollection("healthchecks");
  db.healthchecks.insertOne({
    status: "ok",
    createdAt: new Date()
  });
}
