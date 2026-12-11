import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { NumberField } from "@/components/NumberField";
import { ResultItem } from "@/components/ResultItem";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateEmi } from "@/lib/emi";
import { duration, percent, rupees } from "@/lib/format";
import { type LoanValues, loanSchema } from "@/lib/loanSchema";

const FIELDS = [
	{ name: "amount", label: "Loan amount (₹)", describe: rupees },
	{ name: "rate", label: "Annual interest rate (%)", describe: percent },
	{ name: "tenure", label: "Tenure (months)", describe: duration },
] as const;

export function EmiCalculator() {
	const [result, setResult] = useState<ReturnType<typeof calculateEmi> | null>(
		null,
	);
	const {
		register,
		handleSubmit,
		setValue,
		setFocus,
		clearErrors,
		control,
		formState: { errors },
	} = useForm<LoanValues>({
		resolver: yupResolver(loanSchema),
		mode: "onTouched",
	});

	const values = useWatch({ control });

	const clearField = (name: keyof LoanValues) => {
		setValue(name, "" as unknown as number); // empties the input
		clearErrors(name);
		setResult(null);
		setFocus(name);
	};

	const onSubmit = ({ amount, rate, tenure }: LoanValues) =>
		setResult(calculateEmi(amount, rate, tenure));

	return (
		<Card className="w-full max-w-md shadow-lg">
			<CardHeader className="border-b">
				<CardTitle>
					<h1>Loan EMI calculator</h1>
				</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				{/* Editing any input clears the old result */}
				<form
					noValidate
					className="space-y-4"
					onSubmit={handleSubmit(onSubmit)}
					onChange={() => setResult(null)}
				>
					{FIELDS.map(({ name, label, describe }) => {
						const raw = String(values[name] ?? "");
						return (
							<NumberField
								key={name}
								label={label}
								hint={
									raw && Number(raw) >= 0 ? describe(Number(raw)) : undefined
								}
								error={errors[name]?.message}
								registration={register(name)}
								onClear={() => clearField(name)}
							/>
						);
					})}
					<Button type="submit" className="w-full">
						Calculate EMI
					</Button>
				</form>

				{result && (
					<div aria-live="polite">
						{result && (
							<dl className="space-y-3 border-t pt-4">
								<ResultItem label="Monthly EMI" value={result.emi} />
								<ResultItem
									label="Total interest"
									value={result.totalInterest}
								/>
							</dl>
						)}
					</div>
				)}
			</CardContent>
		</Card>
	);
}
