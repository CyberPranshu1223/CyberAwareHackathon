export default async function handler(req, res) {
  const { id } = req.query;

  try {
    const response = await fetch(
      `https://www.virustotal.com/api/v3/analyses/${id}`,
      {
        headers: {
          'x-apikey': process.env.VT_API_KEY
        }
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analysis report' });
  }
}
