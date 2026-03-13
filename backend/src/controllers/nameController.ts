import { Request, Response } from 'express';
import Name from '../models/Name';

export async function createName(req: Request, res: Response): Promise<void> {
  const { name } = req.body as { name?: string };

  if (!name || name.trim() === '') {
    res.status(400).json({ error: 'Name is required.' });
    return;
  }

  try {
    const saved = await Name.create({ name: name.trim() });
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save name.' });
  }
}
