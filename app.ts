import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { BonusAccount } from './class/BonusAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)

console.log(peopleAccount)

peopleAccount.deposit(100)
peopleAccount.getBalance()

peopleAccount.withdraw(50)
peopleAccount.getBalance()

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)

companyAccount.deposit(500)
companyAccount.getBalance()

companyAccount.getLoan(1000)
companyAccount.getBalance()

companyAccount.withdraw(300)
companyAccount.getBalance()

const bonusAccount: BonusAccount = new BonusAccount('Viterbo', 30)

bonusAccount.deposit(100)
bonusAccount.getBalance()

bonusAccount.withdraw(50)
bonusAccount.getBalance()