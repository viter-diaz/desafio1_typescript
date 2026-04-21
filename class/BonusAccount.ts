import { DioAccount } from './DioAccount'

export class BonusAccount extends DioAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber)
  }

  deposit = (value: number): void => {
    if (this.validateStatus()) {
      const bonusValue = value + 10
      this.addBalance(bonusValue)
      console.log(`Depósito de R$ ${value} realizado com bônus de R$ 10`)
    }
  }
}