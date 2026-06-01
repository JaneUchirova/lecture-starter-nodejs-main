import { fighterRepository } from "../repositories/fighterRepository.js";
import { FIGHTER } from "../models/fighter.js";
import { createError, notFoundError } from "./errors.js";

class FighterService {
  getAll() {
    return fighterRepository.getAll();
  }

  getById(id) {
    const fighter = fighterRepository.getOne({ id });

    if (!fighter) {
      throw notFoundError("Fighter not found");
    }

    return fighter;
  }

  create(fighterData) {
    this.ensureUnique(fighterData);
    return fighterRepository.create({
      ...fighterData,
      health: fighterData.health ?? FIGHTER.health,
    });
  }

  update(id, fighterData) {
    this.getById(id);
    this.ensureUnique(fighterData, id);
    return fighterRepository.update(id, fighterData);
  }

  delete(id) {
    this.getById(id);
    const deletedFighters = fighterRepository.delete(id);
    return deletedFighters[0];
  }

  ensureUnique(fighterData, currentFighterId = null) {
    if (!fighterData.name) {
      return;
    }

    const name = fighterData.name.toLowerCase();
    const duplicate = fighterRepository.getAll().find((fighter) => {
      if (currentFighterId && fighter.id === currentFighterId) {
        return false;
      }

      return fighter.name?.toLowerCase() === name;
    });

    if (duplicate) {
      throw createError("Fighter with the same name already exists");
    }
  }
}

const fighterService = new FighterService();

export { fighterService };
