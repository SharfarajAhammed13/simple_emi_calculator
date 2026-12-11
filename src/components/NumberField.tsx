import type { UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
	label: string;
	error?: string;
	registration: UseFormRegisterReturn;
};

export function NumberField({ label, error, registration }: Props) {
	const id = registration.name;

	return (
		<div className="space-y-2">
			<Label htmlFor={id}>{label}</Label>
			<Input
				id={id}
				type="number"
				step="any"
				min={0}
				aria-invalid={!!error}
				onWheel={(e) => e.currentTarget.blur()}
				onKeyDown={(e) => {
					if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
				}}
				{...registration}
				inputMode="decimal"
				aria-describedby={error ? `${id}-error` : undefined}
			/>
			{error && (
				<p id={`${id}-error`} role="alert" className="text-sm text-red-600">
					{error}
				</p>
			)}
		</div>
	);
}
