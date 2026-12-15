// Monthly payroll deductions for employees in Korea.

// Employee share per year. pensionCeiling is the monthly income ceiling that applies from
// July of that year; for 2027 it is the one in force until June 2027.
// longTerm is a share of the health insurance premium.
// 2027 employment insurance: a rise to 1.0% was proposed in September 2026. Check whether
// the decree was promulgated before relying on 0.9%.
export const INSURANCE = {
    2027: { pension: 0.05, pensionCeiling: 6590000, health: 0.03595, longTerm: 0.139, employment: 0.009 },
    2026: { pension: 0.0475, pensionCeiling: 6590000, health: 0.03595, longTerm: 0.1314, employment: 0.009 },
    2025: { pension: 0.045, pensionCeiling: 6370000, health: 0.03545, longTerm: 0.1295, employment: 0.009 },
    2024: { pension: 0.045, pensionCeiling: 6170000, health: 0.03545, longTerm: 0.1295, employment: 0.009 },
};

// Monthly withholding reduction for children aged 8 to 20: one, two, each further child.
const CHILD_CREDIT = {
    2027: [20830, 45830, 33330],
    2026: [20830, 45830, 33330],
    2025: [12500, 29160, 25000],
    2024: [12500, 29160, 25000],
};

// Small nudge so that values such as 142499.99999 are not cut down by a whole step.
const floorTo = (value, step) => Math.floor((value + 1e-6) / step) * step;

export function socialInsurance(taxable, year) {
    const rate = INSURANCE[year];
    const pensionBase = Math.min(floorTo(taxable, 1000), rate.pensionCeiling);
    const pension = floorTo(pensionBase * rate.pension, 10);
    const health = floorTo(taxable * rate.health, 10);
    const longTerm = floorTo(health * rate.longTerm, 10);
    const employment = floorTo(taxable * rate.employment, 10);
    return { pension, health, longTerm, employment, total: pension + health + longTerm + employment };
}

const wageDeduction = (annual) => {
    if (annual <= 5e6) return annual * 0.7;
    if (annual <= 15e6) return 3.5e6 + (annual - 5e6) * 0.4;
    if (annual <= 45e6) return 7.5e6 + (annual - 15e6) * 0.15;
    if (annual <= 100e6) return 12e6 + (annual - 45e6) * 0.05;
    return Math.min(14.75e6 + (annual - 100e6) * 0.02, 20e6);
};

// "Part of the special deductions", note 1 of the withholding table.
const specialDeduction = (annual, family) => {
    const [fixed, low, middle, high] = [
        [3.1e6, 0.04, 0.015, 0.005],
        [3.6e6, 0.04, 0.02, 0.01],
        [5e6, 0.07, 0.05, 0.03],
    ][Math.min(family, 3) - 1];
    let amount;
    if (annual <= 30e6) amount = fixed + annual * low;
    else if (annual <= 45e6) amount = fixed + annual * low - (annual - 30e6) * 0.05;
    else if (annual <= 70e6) amount = fixed + annual * middle;
    else amount = fixed + annual * high;
    if (family >= 3 && annual > 40e6) amount += (annual - 40e6) * 0.04;
    return amount;
};

const basicTax = (base) => {
    if (base <= 14e6) return base * 0.06;
    if (base <= 50e6) return base * 0.15 - 1.26e6;
    if (base <= 88e6) return base * 0.24 - 5.76e6;
    return base * 0.35 - 15.44e6;
};

const taxCredit = (tax, annual) => {
    const credit = tax <= 500000 ? tax * 0.55 : 275000 + (tax - 500000) * 0.3;
    let limit = 660000;
    if (annual > 70e6) limit = Math.max(500000, 630000 - (annual - 70e6) / 2);
    else if (annual > 55e6) limit = Math.max(630000, 660000 - (annual - 55e6) / 2);
    return Math.min(credit, limit);
};

// The table was drawn up with the pension rate and ceiling of an earlier year (4.5%, 4.49m won),
// so these stay fixed even though actual pension contributions have gone up.
const tableTax = (monthly, family) => {
    const annual = monthly * 12;
    const pensionBase = floorTo(Math.min(Math.max(monthly, 370000), 4490000), 1000);
    const pension = floorTo(pensionBase * 0.045, 10) * 12;
    const base = Math.max(0, annual - wageDeduction(annual) - family * 1.5e6 - specialDeduction(annual, family) - pension);
    const tax = basicTax(base);
    const result = floorTo((tax - taxCredit(tax, annual)) / 12, 10);
    return result < 1000 ? 0 : result;
};

const tableTaxForFamily = (monthly, family) => {
    if (family <= 11) return tableTax(monthly, family);
    const eleven = tableTax(monthly, 11);
    return Math.max(0, eleven - (tableTax(monthly, 10) - eleven) * (family - 11));
};

/**
 * Monthly income tax as in the simplified withholding table (Enforcement Decree of the
 * Income Tax Act, annex 2, amended 2026-02-27). Checked against every cell of that table.
 */
export function withholdingTax(taxable, family = 1, children = 0, year = 2026) {
    if (taxable < 770000) return 0;

    let tax;
    if (taxable < 10e6) {
        // The table works in steps and taxes the middle of each one.
        const step = taxable < 1.5e6 ? 5000 : taxable < 3e6 ? 10000 : 20000;
        tax = tableTaxForFamily(Math.floor(taxable / step) * step + step / 2, family);
    } else {
        const atTenMillion = tableTaxForFamily(10e6, family);
        let extra = 0;
        if (taxable > 87e6) extra = 31034600 + (taxable - 87e6) * 0.45;
        else if (taxable > 45e6) extra = 13394600 + (taxable - 45e6) * 0.42;
        else if (taxable > 30e6) extra = 7394600 + (taxable - 30e6) * 0.4;
        else if (taxable > 28e6) extra = 6610600 + (taxable - 28e6) * 0.98 * 0.4;
        else if (taxable > 14e6) extra = 1397000 + (taxable - 14e6) * 0.98 * 0.38;
        else if (taxable > 10e6) extra = 25000 + (taxable - 10e6) * 0.98 * 0.35;
        tax = floorTo(atTenMillion + extra, 10);
    }

    const [one, two, further] = CHILD_CREDIT[year];
    const credit = children <= 0 ? 0 : children === 1 ? one : two + (children - 2) * further;
    return Math.max(0, tax - credit);
}

/** Everything taken from one month's pay. `family` counts the employee and the children too. */
export function monthlyPay({ gross, nonTaxable = 0, family = 1, children = 0, year = 2026 }) {
    const taxable = Math.max(0, gross - nonTaxable);
    const insurance = socialInsurance(taxable, year);
    const incomeTax = withholdingTax(taxable, family, children, year);
    const localIncomeTax = floorTo(incomeTax * 0.1, 10);
    const totalDeduction = insurance.total + incomeTax + localIncomeTax;
    return { taxable, insurance, incomeTax, localIncomeTax, totalDeduction, takeHome: gross - totalDeduction };
}
