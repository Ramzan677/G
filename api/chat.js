export default async function handler(req, res) {
  // ✅ CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // ✅ Handle preflight request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const text = req.method === "GET"
      ? req.query.text
      : req.body?.text;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "No text provided",
        developer: "Ramzan Ahsan"
      });
    }

    const formData = new FormData();
    formData.append("key", "568A10DBF87C957AEE886658");
    formData.append("prompt", text);

    const apiRes = await fetch("https://sii3.top/api/v2/chat", {
      method: "POST",
      body: formData
    });

    const data = await apiRes.json();

    return res.status(200).json({
      success: true,
      message: data.response || "No reply",
      developer: "Ramzan Ahsan"
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Server error",
      developer: "Ramzan Ahsan"
    });
  }
}
