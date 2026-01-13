import { Request, Response, NextFunction } from 'express';

export class GuestController {
  async getAll(_req: Request, res: Response, _next: NextFunction) {
    // TODO: Implement with Prisma
    res.json({ message: 'Get all guests', data: [] });
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      // TODO: Implement with Prisma
      res.json({ message: 'Get guest by ID', id });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      // TODO: Implement with Prisma
      res.status(201).json({ message: 'Create guest', data });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = req.body;
      // TODO: Implement with Prisma
      res.json({ message: 'Update guest', id, data });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      // TODO: Implement with Prisma
      res.json({ message: 'Delete guest', id });
    } catch (error) {
      next(error);
    }
  }
}
