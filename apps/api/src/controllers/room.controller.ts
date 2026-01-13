import { Request, Response, NextFunction } from 'express';

export class RoomController {
  async getAll(_req: Request, res: Response, _next: NextFunction) {
    // TODO: Implement with Prisma
    res.json({ message: 'Get all rooms', data: [] });
  }

  async getAvailable(req: Request, res: Response, next: NextFunction) {
    try {
      const { checkIn, checkOut } = req.query;
      // TODO: Implement availability logic
      res.json({
        message: 'Get available rooms',
        checkIn,
        checkOut,
        data: []
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      // TODO: Implement with Prisma
      res.json({ message: 'Get room by ID', id });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      // TODO: Implement with Prisma
      res.status(201).json({ message: 'Create room', data });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = req.body;
      // TODO: Implement with Prisma
      res.json({ message: 'Update room', id, data });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      // TODO: Implement with Prisma
      res.json({ message: 'Delete room', id });
    } catch (error) {
      next(error);
    }
  }
}
