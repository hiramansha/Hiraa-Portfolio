
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Cloudflare D1 REST API ke zariye seedha portfolio-db mein save karein
    const accountId = "d567def7d1f22fa2f99a7ad9fc480577";
    const databaseId = process.env.D1_DATABASE_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    const cfRes = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          sql: "INSERT INTO messages (name, email, message, created_at) VALUES (?, ?, ?, datetime('now'))",
          params: [name, email, message]
        })
      }
    );

    const cfData = await cfRes.json();
    if (!cfData.success) {
      return res.status(500).json({ error: cfData.errors?.[0]?.message || "D1 query failed" });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
