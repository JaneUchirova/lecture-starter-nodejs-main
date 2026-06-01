import { fightRepository } from "../repositories/fightRepository.js";
import { fighterService } from "./fighterService.js";
import { createError, notFoundError } from "./errors.js";

class FightService {
  getAll() {
    return fightRepository.getAll();
  }

  getById(id) {
    const fight = fightRepository.getOne({ id });

    if (!fight) {
      throw notFoundError("Fight not found");
    }

    return fight;
  }

  create({ fighter1, fighter2 }) {
    if (!fighter1 || !fighter2 || fighter1 === fighter2) {
      throw createError("Fight entity to create isn't valid");
    }

    const firstFighter = fighterService.getById(fighter1);
    const secondFighter = fighterService.getById(fighter2);
    const log = this.generateFightLog(firstFighter, secondFighter);

    return fightRepository.create({ fighter1, fighter2, log });
  }

  generateFightLog(firstFighter, secondFighter) {
    let fighter1Health = firstFighter.health;
    let fighter2Health = secondFighter.health;
    const log = [];

    let rounds = 0;

    while (fighter1Health > 0 && fighter2Health > 0 && rounds < 100) {
      rounds += 1;
      const fighter1Shot = this.getDamage(firstFighter, secondFighter);
      fighter2Health = Math.max(fighter2Health - fighter1Shot, 0);

      if (fighter2Health === 0) {
        log.push({ fighter1Shot, fighter2Shot: 0, fighter1Health, fighter2Health });
        break;
      }

      const fighter2Shot = this.getDamage(secondFighter, firstFighter);
      fighter1Health = Math.max(fighter1Health - fighter2Shot, 0);
      log.push({ fighter1Shot, fighter2Shot, fighter1Health, fighter2Health });
    }

    return log;
  }

  getDamage(attacker, defender) {
    const hitPower = this.getHitPower(attacker.power);
    const blockPower = this.getBlockPower(defender.defense);

    return Math.max(hitPower - blockPower, 1);
  }

  getHitPower(power) {
    return power * (1 + Math.random());
  }

  getBlockPower(defense) {
    return defense * (1 + Math.random());
  }
}

const fightService = new FightService();

export { fightService };
