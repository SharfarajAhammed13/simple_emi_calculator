# Loan EMI Calculator

A small React component that calculates the monthly EMI and total interest for a loan.

## Features

- Inputs for loan amount, annual interest rate and tenure in months
- Validation with Yup and React Hook Form
- Monthly EMI and total interest in Indian rupee format
- Values shown in words (lakh, crore, years and months)
- Clear button inside each input
- Minus key blocked and mouse-wheel changes prevented
- Labelled inputs, linked error messages and announced results for screen readers

## Tech stack

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Hook Form, Yup and Biome

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/SharfarajAhammed13/simple_emi_calculator.git
cd simple_emi_calculator
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Scripts

| Command            | Purpose                             |
| ------------------ | ----------------------------------- |
| `npm run dev`      | Start the development server        |
| `npm run build`    | Type-check and build for production |
| `npm run preview`  | Preview the production build        |
| `npm run lint`     | Check linting and formatting        |
| `npm run lint:fix` | Apply safe fixes                    |

## Validation rules

All fields are required.

| Field                 | Minimum | Maximum                  |
| --------------------- | ------- | ------------------------ |
| Loan amount           | ₹1,000  | ₹10,00,00,000 (10 crore) |
| Annual interest rate  | 0%      | 50%                      |
| Tenure (whole months) | 1       | 360                      |

## Calculation

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
Total interest = EMI × n − P
```

`P` is the loan amount, `r` is the monthly rate (annual rate / 12 / 100) and `n` is the tenure in months. At 0% interest, EMI is `P / n`.

## Sample results

| Amount    | Rate | Months | Monthly EMI | Total interest |
| --------- | ---- | ------ | ----------- | -------------- |
| ₹1,00,000 | 12%  | 12     | ₹8,884.88   | ₹6,618.55      |
| ₹1,20,000 | 0%   | 12     | ₹10,000.00  | ₹0.00          |

## Project structure

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── EmiCalculator.tsx   # Form and results
│   ├── NumberField.tsx     # Reusable number input
│   └── ResultItem.tsx      # Reusable result box
├── lib/
│   ├── emi.ts              # EMI calculation
│   ├── format.ts           # Currency and words formatting
│   ├── loanSchema.ts       # Yup validation schema
│   └── utils.ts            # shadcn helper
├── App.tsx
└── main.tsx
```
