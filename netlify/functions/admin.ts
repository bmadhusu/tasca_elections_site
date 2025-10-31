import type { Context } from '@netlify/functions';
import { getStore } from '@netlify/blobs';

interface AdminRequest {
  password: string;
  action: 'get_status' | 'enable_voting' | 'disable_voting' | 'get_results' | 'reset_votes';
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
    const { password, action }: AdminRequest = body;

    // Validate password
    if (password !== process.env.ADMIN_PASSWORD) {
      return new Response(
        JSON.stringify({ error: 'Invalid admin password' }),
        { status: 401, headers }
      );
    }

    // Get store with context
    const store = getStore({
      name: 'voting-data',
      siteID: context.site.id,
      token: context.token,
    });

    switch (action) {
      case 'get_status': {
        try {
          const votingEnabled = await store.get('voting_enabled', { type: 'text' });
          return new Response(
            JSON.stringify({ votingEnabled: votingEnabled === 'true' }),
            { status: 200, headers }
          );
        } catch (error) {
          console.error('Error getting voting status:', error);
          return new Response(
            JSON.stringify({ votingEnabled: false }),
            { status: 200, headers }
          );
        }
      }

      case 'enable_voting': {
        try {
          await store.set('voting_enabled', 'true');
          return new Response(
            JSON.stringify({ 
              success: true, 
              message: 'Voting enabled',
              votingEnabled: true 
            }),
            { status: 200, headers }
          );
        } catch (error) {
          console.error('Error enabling voting:', error);
          return new Response(
            JSON.stringify({ error: 'Failed to enable voting' }),
            { status: 500, headers }
          );
        }
      }

      case 'disable_voting': {
        try {
          await store.set('voting_enabled', 'false');
          return new Response(
            JSON.stringify({ 
              success: true, 
              message: 'Voting disabled',
              votingEnabled: false 
            }),
            { status: 200, headers }
          );
        } catch (error) {
          console.error('Error disabling voting:', error);
          return new Response(
            JSON.stringify({ error: 'Failed to disable voting' }),
            { status: 500, headers }
          );
        }
      }

      case 'get_results': {
        const results: Record<string, Record<string, number>> = {};
        
        for (const position of POSITIONS) {
          const voteKey = `votes_${position}`;
          const votesStr = await store.get(voteKey, { type: 'text' }) || '{}';
          results[position] = JSON.parse(votesStr);
        }

        const votingEnabled = await store.get('voting_enabled', { type: 'text' });
        
        return new Response(
          JSON.stringify({ 
            results,
            votingEnabled: votingEnabled === 'true'
          }),
          { status: 200, headers }
        );
      }

      case 'reset_votes': {
        // Reset all votes and voting records
        for (const position of POSITIONS) {
          const voteKey = `votes_${position}`;
          await store.set(voteKey, '{}');
        }
        
        // Note: Individual voting records will remain but can be cleared manually if needed
        return new Response(
          JSON.stringify({ 
            success: true, 
            message: 'All votes reset' 
          }),
          { status: 200, headers }
        );
      }

      default:
        return new Response(
          JSON.stringify({ error: 'Invalid action' }),
          { status: 400, headers }
        );
    }
  } catch (error) {
    console.error('Error in admin endpoint:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers }
    );
  }
};

