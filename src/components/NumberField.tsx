import type { UseFormRegisterReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
	label: string;
	error?: string;
	registration: UseFormRegisterReturn;
	hint?: string;
	onClear: () => void;
};

export function NumberField({
	label,
	error,
	registration,
	hint,
	onClear,
}: Props) {
	const id = registration.name;

	return (
		<div className="space-y-2">
			<Label htmlFor={id}>{label}</Label>
			<div className="relative">
				<Input
					id={id}
					type="number"
					step="any"
					min={0}
					inputMode="decimal"
					className="pr-10 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
					aria-invalid={!!error}
					aria-describedby={
						error ? `${id}-error` : hint ? `${id}-hint` : undefined
					}
					onWheel={(e) => e.currentTarget.blur()}
					onKeyDown={(e) => {
						if (["-", "+", "e", "E"].includes(e.key)) e.preventDefault();
					}}
					{...registration}
				/>
				<Button
					type="button"
					variant="ghost"
					size="icon"
					className="absolute top-0 right-0 h-full text-muted-foreground"
					aria-label={`Clear ${label}`}
					onClick={onClear}
				>
					✕
				</Button>
			</div>
			{hint && !error && (
				<p
					id={`${id}-hint`}
					className="text-sm text-muted-foreground first-letter:uppercase"
				>
					{hint}
				</p>
			)}
			{error && (
				<p id={`${id}-error`} role="alert" className="text-sm text-red-600">
					{error}
				</p>
			)}
		</div>
	);
}
