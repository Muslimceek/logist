import { ShipmentFormData } from '../types';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyCVym6niI3f1D4JWYV3RIv5mqAeZhMXTuY';

export async function analyzeImageWithGemini(base64Image: string, mimeType: string): Promise<Partial<ShipmentFormData>[]> {
    try {
        console.log('🔍 Analyzing image with Gemini API...');
        console.log('API Key present:', !!GEMINI_API_KEY);
        console.log('Image type:', mimeType);

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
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
- Product names (товар, маҳсулот, product)
- Quantities (количество, микдор, qty, quantity)
- Weights (вес, вазн, weight) - both net and gross if available
- Dates (дата, сана, date, ETA) in format YYYY-MM-DD
- Locations (местоположение, жойлашув, location)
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

IMPORTANT: 
- Return ONLY the JSON array, nothing else
- If no data found, return empty array: []
- Do not add explanations or markdown code blocks`
                                },
                                {
                                    inline_data: {
                                        mime_type: mimeType,
                                        data: base64Image
                                    }
                                }
                            ]
                        }
                    ]
                })
            }
        );

        console.log('Response status:', response.status);

        if (!response.ok) {
            const errorData = await response.json();
            console.error('❌ Gemini API error:', errorData);
            throw new Error(`API Error: ${errorData.error?.message || 'Unknown error'}`);
        }

        const data = await response.json();
        console.log('✅ Received response from Gemini');

        // Extract the text response
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        console.log('📝 Raw response:', text.substring(0, 200));

        if (!text) {
            console.warn('⚠️ No text in response');
            return [];
        }

        // Parse the JSON from the response
        try {
            // Remove markdown code blocks if present
            let jsonText = text.trim();
            jsonText = jsonText.replace(/```json\n?/g, '');
            jsonText = jsonText.replace(/```\n?/g, '');
            jsonText = jsonText.trim();

            const shipments = JSON.parse(jsonText);
            console.log('✅ Parsed shipments:', shipments);

            return Array.isArray(shipments) ? shipments : [];
        } catch (parseError) {
            console.error('❌ Failed to parse JSON:', text);
            console.error('Parse error:', parseError);
            return [];
        }
    } catch (error) {
        console.error('❌ Error in analyzeImageWithGemini:', error);
        throw error;
    }
}
