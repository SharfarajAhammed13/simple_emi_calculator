import * as yup from "yup";
import { duration, percent, rupees } from "@/lib/format";

const numberRule = (
	label: string,
	min: number,
	max: number,
	describe: (n: number) => string,
) =>
	yup
		.number()
		.transform((value, original) => (original === "" ? undefined : value))
		.typeError(`${label} must be a number`)
		.required(`${label} is required`)
		.min(min, `${label} must be at least ${describe(min)}`)
		.max(max, `${label} cannot exceed ${describe(max)}`);

export const loanSchema = yup.object({
	amount: numberRule("Loan amount", 1000, 100000000, rupees),
	rate: numberRule("Interest rate", 0, 50, percent),
	tenure: numberRule("Tenure", 1, 360, duration).integer(
		"Tenure must be whole months",
	),
});

export type LoanValues = yup.InferType<typeof loanSchema>;
