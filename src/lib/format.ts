const ONES = [
	"zero",
	"one",
	"two",
	"three",
	"four",
	"five",
	"six",
	"seven",
	"eight",
	"nine",
	"ten",
	"eleven",
	"twelve",
	"thirteen",
	"fourteen",
	"fifteen",
	"sixteen",
	"seventeen",
	"eighteen",
	"nineteen",
];
const TENS = [
	"",
	"",
	"twenty",
	"thirty",
	"forty",
	"fifty",
	"sixty",
	"seventy",
	"eighty",
	"ninety",
];
const UNITS = [
	[10000000, "crore"],
	[100000, "lakh"],
	[1000, "thousand"],
	[100, "hundred"],
] as const;

function toWords(n: number): string {
	if (n < 20) return ONES[n];
	if (n < 100)
		return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : "");

	const [value, unit] = UNITS.find(([size]) => n >= size) ?? UNITS[3];
	const rest = n % value;
	return `${toWords(Math.floor(n / value))} ${unit}${rest ? ` ${toWords(rest)}` : ""}`;
}

const plural = (n: number, unit: string) =>
	`${toWords(n)} ${unit}${n === 1 ? "" : "s"}`;

export const rupees = (n: number) => `${toWords(Math.round(n))} rupees`;

export const percent = (n: number) => {
	const [whole, decimals] = String(n).split(".");
	const point = decimals
		? ` point ${[...decimals].map((d) => ONES[Number(d)]).join(" ")}`
		: "";
	return `${toWords(Number(whole))}${point} percent`;
};

export const duration = (months: number) => {
	const total = Math.floor(months);
	const years = Math.floor(total / 12);
	const rest = total % 12;
	const parts = [years && plural(years, "year"), rest && plural(rest, "month")];
	return parts.filter(Boolean).join(" and ") || "zero months";
};

export const currency = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
});
