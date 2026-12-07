export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY belum dipasang di Environment Variables Vercel." });
  try {
    const { product, tone = "Menarik dan ramah" } = req.body || {};
    if (!product?.name) return res.status(400).json({ error: "Nama produk wajib diisi." });
    const prompt = `Buat caption jualan HP Facebook berbahasa Indonesia. Gaya: ${tone}. Gunakan hanya fakta produk berikut, jangan mengarang kondisi, garansi, kelengkapan atau spesifikasi. Buat judul singkat, deskripsi menarik, harga, ajakan chat, dan maksimal 5 hashtag. Hindari klaim berlebihan.\nData produk:\n${JSON.stringify(product, null, 2)}\nKeluarkan caption siap salin saja.`;
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(key), {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.7,maxOutputTokens:700}})
    });
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json({error:data?.error?.message || "Gagal menghubungi Gemini."});
    const caption = data?.candidates?.[0]?.content?.parts?.map(p=>p.text || "").join("").trim();
    if (!caption) return res.status(502).json({error:"AI tidak menghasilkan caption."});
    return res.status(200).json({caption});
  } catch (e) {
    return res.status(500).json({error:"Kesalahan server saat membuat caption."});
  }
      }
