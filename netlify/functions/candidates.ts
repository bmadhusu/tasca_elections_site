import { Handler } from '@netlify/functions';

// Define the candidates for each position
// You can update this data structure as needed
const CANDIDATES = {
  'president': ['Madhu B.'],
  'executive-vice-president': ['Joel Stanger'],
  'vice-president-basic-sail': ['Wendy Madhusudan'],
  'assistant-vice-president-basic-sail': ['Valerie Edwards'],
  'secretary': ['Beth Garcia'],
  'assistant-secretary': ['Jennifer Green'],
  'treasurer': ['Mo Kraushar'],
  'assistant-treasurer': ['Jennifer Lawrence']
};

const POSITION_LABELS: Record<string, string> = {
  'president': 'President',
  'executive-vice-president': 'Executive Vice President',
  'vice-president-basic-sail': 'Vice President, Basic Sail',
  'assistant-vice-president-basic-sail': 'Assistant Vice President, Basic Sail',
  'secretary': 'Secretary',
  'assistant-secretary': 'Assistant Secretary',
  'treasurer': 'Treasurer',
  'assistant-treasurer': 'Assistant Treasurer'
};

export const handler: Handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  // Get position from query string
  const position = event.queryStringParameters?.position;

  if (position && CANDIDATES[position as keyof typeof CANDIDATES]) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        position,
        label: POSITION_LABELS[position],
        candidates: CANDIDATES[position as keyof typeof CANDIDATES]
      }),
    };
  }

  // Return all candidates if no specific position requested
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      positions: Object.keys(CANDIDATES).map(key => ({
        key,
        label: POSITION_LABELS[key],
        candidates: CANDIDATES[key as keyof typeof CANDIDATES]
      }))
    }),
  };
};

