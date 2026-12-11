import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { NumberField } from "@/components/NumberField";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateEmi } from "@/lib/emi";
import { type LoanValues, loanSchema } from "@/lib/loanSchema";
import { useForm, useWatch } from "react-hook-form";
import { currency, duration, percent, rupees } from "@/lib/format";

const FIELDS = [
	{ name: "amount", label: "Loan amount (₹)", describe: rupees },
	{ name: "rate", label: "Annual interest rate (%)", describe: percent },
	{ name: "tenure", label: "Tenure (months)", describe: duration },
] as const;


export function EmiCalculator() {
	const [result, setResult] = useState<ReturnType<typeof calculateEmi> | null>(
		null,
	);
	const { register, handleSubmit, setValue, setFocus, clearErrors, control, formState: { errors } } = useForm<LoanValues>({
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
		<Card className="w-full max-w-md">
			<CardHeader>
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
			hint={raw && Number(raw) >= 0 ? describe(Number(raw)) : undefined}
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
						<dl className="grid grid-cols-2 gap-2">
							<dt>Monthly EMI</dt>
							<dd className="text-right font-semibold">
	{currency.format(result.emi)}
	<span className="block text-sm font-normal text-muted-foreground">{rupees(result.emi)}</span>
</dd>
							<dt>Total interest</dt>
							<dd className="text-right font-semibold">
	{currency.format(result.emi)}
	<span className="block text-sm font-normal text-muted-foreground">{rupees(result.totalInterest)}</span>
</dd>
						</dl>
					</div>
				)}
			</CardContent>
		</Card>
	);
}
