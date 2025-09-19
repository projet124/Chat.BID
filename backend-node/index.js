import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock vendor connectors (Taobao, AliExpress, Alibaba)
// In a real app, replace with authenticated API calls or scraping bridges
const vendors = [
  {
    id: "taobao",
    name: "Taobao",
    currency: "CNY",
    async search(query) {
      // Simulate transformed results
      return [
        {
          id: "tb-" + Buffer.from(query).toString("hex").slice(0, 6),
          title: `Taobao: ${query} premium`,
          price: 59.9,
          currency: "CNY",
          thumbnail: "https://via.placeholder.com/160x120?text=Taobao",
          vendor: "taobao",
          url: "https://taobao.com/item/example",
          type: "physique",
        },
      ];
    },
  },
  {
    id: "aliexpress",
    name: "AliExpress",
    currency: "USD",
    async search(query) {
      return [
        {
          id: "ae-" + Buffer.from(query).toString("hex").slice(0, 6),
          title: `AliExpress: ${query} bundle`,
          price: 19.99,
          currency: "USD",
          thumbnail: "https://via.placeholder.com/160x120?text=AliExpress",
          vendor: "aliexpress",
          url: "https://aliexpress.com/item/example",
          type: "physique",
        },
      ];
    },
  },
  {
    id: "alibaba",
    name: "Alibaba",
    currency: "USD",
    async search(query) {
      return [
        {
          id: "ab-" + Buffer.from(query).toString("hex").slice(0, 6),
          title: `Alibaba: ${query} wholesale`,
          price: 4.2,
          currency: "USD",
          thumbnail: "https://via.placeholder.com/160x120?text=Alibaba",
          vendor: "alibaba",
          url: "https://alibaba.com/product/example",
          type: "physique",
        },
      ];
    },
  },
  {
    id: "digital",
    name: "Digital Store",
    currency: "USD",
    async search(query) {
      return [
        {
          id: "dg-" + Buffer.from(query).toString("hex").slice(0, 6),
          title: `Digital: ${query} template pack`,
          price: 29,
          currency: "USD",
          thumbnail: "https://via.placeholder.com/160x120?text=Digital",
          vendor: "digital",
          url: "https://example.com/digital/${encodeURIComponent(query)}",
          type: "digital",
        },
      ];
    },
  },
];

app.get("/api/vendors", (req, res) => {
  res.json(
    vendors.map((v) => ({ id: v.id, name: v.name, currency: v.currency }))
  );
});

app.get("/api/search", async (req, res) => {
  const query = (req.query.q || "").toString().trim();
  const vendorFilter = (req.query.vendor || "").toString().trim();
  const typeFilter = (req.query.type || "").toString().trim(); // digital | physique | ""

  if (!query) {
    return res.status(400).json({ error: "Paramètre 'q' requis" });
  }

  try {
    const selectedVendors = vendorFilter
      ? vendors.filter((v) => v.id === vendorFilter)
      : vendors;

    const resultsByVendor = await Promise.all(
      selectedVendors.map((v) => v.search(query).then((items) => ({ v, items })))
    );

    let items = resultsByVendor.flatMap(({ items }) => items);
    if (typeFilter) {
      items = items.filter((i) => i.type === typeFilter);
    }

    res.json({
      query,
      count: items.length,
      items,
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("/api/search error", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend marketplace API on http://localhost:${port}`);
});
