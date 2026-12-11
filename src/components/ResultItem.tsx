import { currency, rupees } from "@/lib/format";

type Props = {
	label: string;
	value: number;
};

export function ResultItem({ label, value }: Props) {
	return (
		<div className="rounded-lg border bg-muted/40 p-4">
			<div className="flex items-center justify-between gap-2">
				<dt className="text-sm text-muted-foreground">{label}</dt>
				<dd className="text-xl font-semibold">{currency.format(value)}</dd>
			</div>
			<dd className="mt-2 border-t pt-2 text-sm text-muted-foreground first-letter:uppercase">
				{rupees(value)}
			</dd>
		</div>
	);
}
