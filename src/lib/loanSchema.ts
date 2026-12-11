import * as yup from "yup";

const numberRule = (label: string, min: number, max: number) =>
	yup
		.number()
		.transform((value, original) => (original === "" ? undefined : value))
		.typeError(`${label} must be a number`)
		.required(`${label} is required`)
		.min(min, `${label} must be at least ${min}`)
		.max(max, `${label} cannot exceed ${max}`);

export const loanSchema = yup.object({
	amount: numberRule("Loan amount", 1000, 100000000),
	rate: numberRule("Interest rate", 0, 50),
	tenure: numberRule("Tenure", 1, 360).integer("Tenure must be whole months"),
});

export type LoanValues = yup.InferType<typeof loanSchema>;
