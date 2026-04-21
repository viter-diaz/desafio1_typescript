export abstract class DioAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number) {
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  getAccountNumber = (): number => {
    return this.accountNumber
  }

  deposit = (value: number): void => {
    if (this.validateStatus()) {
      this.balance += value
      console.log(`Depósito de R$ ${value} realizado com sucesso`)
    }
  }

  withdraw = (value: number): void => {
    if (this.validateStatus() && this.balance >= value) {
      this.balance -= value
      console.log(`Saque de R$ ${value} realizado com sucesso`)
      return
    }

    console.log('Saldo insuficiente para saque')
  }

  getBalance = (): number => {
    console.log(`Saldo atual: R$ ${this.balance}`)
    return this.balance
  }

  protected addBalance = (value: number): void => {
    this.balance += value
  }

  protected validateStatus = (): boolean => {
    if (this.status) {
      return true
    }

    throw new Error('Conta inválida')
  }
}