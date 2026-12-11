export function calculateEmi(
	amount: number,
	annualRate: number,
	months: number,
) {
	const r = annualRate / 12 / 100;

	// At 0% the formula divides by zero, so split the amount evenly
	const emi =
		r === 0
			? amount / months
			: (amount * r * (1 + r) ** months) / ((1 + r) ** months - 1);

	const totalPayment = emi * months;
	const totalInterest = totalPayment - amount;

	return { emi, totalInterest, totalPayment };
}
