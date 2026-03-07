import { User } from "../../domain/entities/user";
import { UserRepository } from "../../domain/repositories/user_repository";

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}
  async createUser(name: string): Promise<User> {
    const newUser = new User(
      Math.random().toString(36).substring(7),
      name
    );

    await this.userRepository.save(newUser);

    return newUser;
  }

  async findUserById(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }
}