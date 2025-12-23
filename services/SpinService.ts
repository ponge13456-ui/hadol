
import { User, SpinOutcome } from '../types';
import { db } from '../database';

export class SpinService {
  private static outcomes: SpinOutcome[] = [
    SpinOutcome.PREMIUM_CARD,
    SpinOutcome.PLATINUM_CARD,
    SpinOutcome.GOLD_CARD,
    SpinOutcome.THREE_MORE_CHANCES,
    SpinOutcome.TRY_ONE_MORE_TIME,
    SpinOutcome.BAD_LUCK,
    SpinOutcome.MYSTERY,
    SpinOutcome.GOLD_CARD // Duplicate to make 8 outcomes
  ];

  static spinWheel(user: User): SpinOutcome {
    if (user.spinsLeft <= 0) {
      throw new Error('No spins remaining');
    }

    // Probability Logic
    // In a real system, weights would be applied here.
    const index = Math.floor(Math.random() * this.outcomes.length);
    const result = this.outcomes[index];

    // Deduct spin
    user.spinsLeft -= 1;

    // Apply outcome effects
    if (result === SpinOutcome.THREE_MORE_CHANCES) {
      user.spinsLeft += 3;
    } else if (result !== SpinOutcome.TRY_ONE_MORE_TIME && result !== SpinOutcome.BAD_LUCK) {
      user.spinResults.push(result);
    }

    db.users.set(user.id, user);
    return result;
  }

  static getSpinsLeft(user: User): number {
    return user.spinsLeft;
  }
}
