import { Request, Response } from "express";
import { UserService } from "../../application/services/user_service";

export class UserController {
  constructor(private readonly userService: UserService) {
    this.createUser = this.createUser.bind(this);
  }

  async createUser(req: Request, res: Response): Promise<Response> {
    try {
      const { name, email } = req.body;

      if (!name || name.trim() === "") {
        return res.status(400).json({ message: "O campo nome é obrigatório." });
      }

      const user = await this.userService.createUser(name);
      return res.status(201).json(user);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}