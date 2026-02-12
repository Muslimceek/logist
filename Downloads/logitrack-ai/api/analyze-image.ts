const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

export default async function handler(req: any, res: any) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { image, mimeType } = req.body;

        if (!image) {
            return res.status(400).json({ error: 'No image provided' });
        }

        // Call Gemini API with vision
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: `Analyze this image and extract shipment/cargo information. Look for:
- Product names (товар, маҳсулот)
- Quantities (количество, микдор)
- Weights (вес, вазн) - both net and gross if available
- Dates (дата, сана) in format YYYY-MM-DD
- Locations (местоположение, жойлашув)
- Container numbers if visible
- Any other relevant shipping information

Return ONLY a valid JSON array of shipment objects in this exact format:
[
  {
    "name": "Product Name",
    "quantity": 10,
    "netWeight": 1000,
    "grossWeight": 1050,
    "eta": "2026-02-15",
    "currentLocation": "Qingdao Port",
    "containerNumber": "CONT-123",
    "status": "Planned"
  }
]

If you cannot find clear shipment data, return an empty array: []
Do not include any explanations, only the JSON array.`
                                },
                                {
                                    inline_data: {
                                        mime_type: mimeType,
                                        data: image
                                    }
                                }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error('Gemini API error:', data);
            return res.status(500).json({ error: 'Failed to analyze image', details: data });
        }

        // Extract the text response
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

        // Parse the JSON from the response
        let shipments = [];
        try {
            // Remove markdown code blocks if present
            const jsonText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            shipments = JSON.parse(jsonText);
        } catch (parseError) {
            console.error('Failed to parse JSON:', text);
            return res.status(500).json({ error: 'Failed to parse response', rawText: text });
        }

        return res.status(200).json({ shipments });
    } catch (error: any) {
        console.error('Error in analyze-image:', error);
        return res.status(500).json({ error: error.message || 'Internal server error' });
    }
}
