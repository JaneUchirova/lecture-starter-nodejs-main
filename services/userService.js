import { userRepository } from "../repositories/userRepository.js";
import { createError, notFoundError } from "./errors.js";

class UserService {
  getAll() {
    return userRepository.getAll();
  }

  getById(id) {
    const user = userRepository.getOne({ id });

    if (!user) {
      throw notFoundError("User not found");
    }

    return user;
  }

  create(userData) {
    this.ensureUnique(userData);
    return userRepository.create(userData);
  }

  update(id, userData) {
    this.getById(id);
    this.ensureUnique(userData, id);
    return userRepository.update(id, userData);
  }

  delete(id) {
    this.getById(id);
    const deletedUsers = userRepository.delete(id);
    return deletedUsers[0];
  }

  search(search) {
    const item = userRepository.getOne(search);
    if (!item) {
      return null;
    }
    return item;
  }

  ensureUnique(userData, currentUserId = null) {
    const users = userRepository.getAll();
    const email = userData.email?.toLowerCase();
    const phone = userData.phone;

    const duplicate = users.find((user) => {
      if (currentUserId && user.id === currentUserId) {
        return false;
      }

      return (
        (email && user.email?.toLowerCase() === email) ||
        (phone && user.phone === phone)
      );
    });

    if (duplicate) {
      throw createError("User with the same email or phone already exists");
    }
  }
}

const userService = new UserService();

export { userService };
