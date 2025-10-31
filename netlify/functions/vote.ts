import type { Context } from '@netlify/functions';
import { getStore } from '@netlify/blobs';

interface VoteRequest {
  email: string;
  position: string;
  candidate: string;
}

const POSITIONS = [
  'president',
  'executive-vice-president',
  'vice-president-basic-sail',
  'assistant-vice-president-basic-sail',
  'secretary',
  'assistant-secretary',
  'treasurer',
  'assistant-treasurer'
];

export default async (req: Request, context: Context) => {
  // CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (req.method === 'OPTIONS') {
    return new Response('', { status: 200, headers });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { status: 405, headers }
    );
  }

  try {
    const body = await req.json();
    const { email, position, candidate }: VoteRequest = body;

    // Validate inputs
    if (!email || !position || !candidate) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        { status: 400, headers }
      );
    }

    // Validate position
    if (!POSITIONS.includes(position)) {
      return new Response(
        JSON.stringify({ error: 'Invalid position' }),
        { status: 400, headers }
      );
    }

    // Get store with context
    const store = getStore({
      name: 'voting-data',
      siteID: context.site.id,
      token: context.token,
    });
    const votingEnabled = await store.get('voting_enabled', { type: 'text' });
    
    if (votingEnabled !== 'true') {
      return new Response(
        JSON.stringify({ error: 'Voting is currently closed' }),
        { status: 403, headers }
      );
    }

    // Check if user has already voted for this position
    const votedKey = `voted_${position}_${email.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
    const hasVoted = await store.get(votedKey, { type: 'text' });
    
    if (hasVoted === 'true') {
      return new Response(
        JSON.stringify({ error: 'You have already voted for this position' }),
        { status: 400, headers }
      );
    }

    // Record the vote
    const voteKey = `votes_${position}`;
    const currentVotesStr = await store.get(voteKey, { type: 'text' }) || '{}';
    const currentVotes = JSON.parse(currentVotesStr);
    
    currentVotes[candidate] = (currentVotes[candidate] || 0) + 1;
    
    await store.set(voteKey, JSON.stringify(currentVotes));
    
    // Mark user as having voted for this position
    await store.set(votedKey, 'true');

    return new Response(
      JSON.stringify({ success: true, message: 'Vote recorded successfully' }),
      { status: 200, headers }
    );
  } catch (error) {
    console.error('Error processing vote:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers }
    );
  }
};

