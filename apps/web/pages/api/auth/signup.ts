import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const { email, password, name } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });

  // NOTE: This is a stub. Replace with real sign-up logic and persistence.
  const token = 'fake-token-' + Date.now();
  const user = { email, name: name || (email as string).split('@')[0] };
  return res.status(201).json({ token, user });
}
