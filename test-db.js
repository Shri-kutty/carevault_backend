const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const { MongoClient } = require('mongodb');
const uri = "mongodb+srv://care_vault_admin:carevault12345@cluster0.hxmf9gu.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("HEALTH CHECK: SUCCESS - Connected to MongoDB Atlas");
    await client.db("admin").command({ ping: 1 });
    console.log("PING: SUCCESS");
  } catch (e) {
    console.error("HEALTH CHECK: FAILED - " + e.message);
  } finally {
    await client.close();
  }
}
run();
