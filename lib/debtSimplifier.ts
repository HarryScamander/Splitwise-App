interface Balance {
    userId: string;
    amount: number;
}

interface Transaction {
    fromUserId: string;
    toUserId: string;
    amount: number;
}

function simplifyDebts(balances: Balance[]): Transaction[] {
    const creditors = balances.filter(b => b.amount > 0);
    const debtors = balances.filter(b => b.amount < 0);

    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => a.amount - b.amount);

    const transactions: Transaction[] = [];

    while (debtors.length > 0 && creditors.length > 0) {
        const debtor = debtors.pop()!;
        const creditor = creditors.pop()!;

        const paymentAmount = Math.min(
            Math.abs(debtor.amount),
            creditor.amount
        );

        const transaction: Transaction = {
            fromUserId: debtor.userId,
            toUserId: creditor.userId,
            amount: paymentAmount,
        };

        transactions.push(transaction);

        creditor.amount -= paymentAmount;
        debtor.amount += paymentAmount;

        if (debtor.amount !== 0) {
            debtors.push(debtor);
        }

        if (creditor.amount !== 0) {
            creditors.push(creditor);
        }
    }

    return transactions;
    
}

const testBalances: Balance[] = [
    { userId: "alice", amount: 60 },
    { userId: "bob", amount: -30 },
    { userId: "carol", amount: -20 },
    { userId: "dave", amount: -10 },
];

console.log(simplifyDebts(testBalances));