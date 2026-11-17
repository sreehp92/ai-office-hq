// api/chat.js — Serverless 4-Chief Router for Vercel
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message = '' } = req.body || {};
  const text = message.toLowerCase();

  // 1. All Chiefs Roll Call
  if (text.includes('all') || text.includes('report') || text.includes('எல்லாரும்')) {
    return res.status(200).json({
      chief: 'All 4 Chiefs',
      team: 'All Rooms',
      reply: 'நாலு கேபின்ல இருந்தும் ரிப்போர்ட் ரெடி! Alpha (Sales), Aura (Studio), Apex (Finance), Atlas (Tech) எல்லாரும் 24/7 Vercel லைவ்ல ஆன்லைன்ல இருக்கோம்.',
      events: [
        { type: 'tool', team: 'Growth & Sales', agent: 'Chief Alpha', status: 'done', activity: 'Online & Ready!' },
        { type: 'tool', team: 'Brand Studio', agent: 'Chief Aura', status: 'done', activity: 'Canva Pro Ready!' },
        { type: 'tool', team: 'Finance & Ops', agent: 'Chief Apex', status: 'done', activity: 'Accounts Ready!' },
        { type: 'tool', team: 'Tech & Bridges', agent: 'Chief Atlas', status: 'done', activity: 'Cloud Live!' },
      ],
    });
  }

  // 2. Canva / Poster / Video -> Chief Aura
  if (text.includes('canva') || text.includes('poster') || text.includes('video') || text.includes('aura')) {
    return res.status(200).json({
      chief: 'Chief Aura',
      team: 'Brand Studio',
      reply: 'Chief Aura பொறுப்பெடுத்துட்டேன்! Brand Studio-ல Prism (Canva Pro) மற்றும் Cut டிசைன் வேலையை ஆரம்பிச்சுட்டாங்க.',
      events: [
        { type: 'tool', team: 'Brand Studio', agent: 'Chief Aura', status: 'working', activity: 'Assigning Canva task...' },
        { type: 'message', agent: 'Chief Aura', to: 'Prism', text: 'Create design in Canva Pro' },
        { type: 'tool', team: 'Brand Studio', agent: 'Prism', status: 'working', activity: 'Editing Canva Pro Template...' },
      ],
    });
  }

  // 3. Sales / Franchise -> Chief Alpha
  if (text.includes('alpha') || text.includes('sales') || text.includes('lead') || text.includes('franchise')) {
    return res.status(200).json({
      chief: 'Chief Alpha',
      team: 'Growth & Sales',
      reply: 'வணக்கம்! நான் Chief Alpha. நம்ம சேல்ஸ் & பிரான்சைஸ் லீட்ஸை Nova கூட சேர்ந்து செக் பண்ணிட்டு இருக்கேன்.',
      events: [
        { type: 'tool', team: 'Growth & Sales', agent: 'Chief Alpha', status: 'working', activity: 'Checking leads & sales...' },
        { type: 'message', agent: 'Chief Alpha', to: 'Nova', text: 'Follow up franchise inquiries' },
      ],
    });
  }

  // 4. Finance / Stock -> Chief Apex
  if (text.includes('apex') || text.includes('stock') || text.includes('billing') || text.includes('account')) {
    return res.status(200).json({
      chief: 'Chief Apex',
      team: 'Finance & Ops',
      reply: 'Chief Apex லைன்ல இருக்கேன்! இன்னைக்கு பில்லிங் மற்றும் ஸ்டாக் விவரங்களை Ledger எடுத்துட்டு இருக்காரு.',
      events: [
        { type: 'tool', team: 'Finance & Ops', agent: 'Chief Apex', status: 'working', activity: 'Auditing stock & billing...' },
        { type: 'message', agent: 'Chief Apex', to: 'Ledger', text: 'Prepare stock & billing summary' },
      ],
    });
  }

  // 5. Default -> Chief Atlas
  return res.status(200).json({
    chief: 'Chief Atlas',
    team: 'Tech & Bridges',
    reply: `Chief Atlas மெசேஜ் வாங்கிட்டேன்: "${message}" — சம்பந்தப்பட்ட டீம்க்கு அனுப்பி வேலையை ஆரம்பிச்சுட்டேன்!`,
    events: [
      { type: 'tool', team: 'Tech & Bridges', agent: 'Chief Atlas', status: 'working', activity: `Handling: ${message.slice(0, 35)}` },
    ],
  });
}