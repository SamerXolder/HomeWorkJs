“use strict”;

function calculateTotalMortgage (percent, contribution, amount, countMonths) {

    const p = percent / 100 / 12;

    const s = amount - contribution;

    if (s <= 0) {
        return Math.round(contribution * 100) / 100;
    }

    const n = countMonths;

    const payment = S * (P + (P / (Math.pow(1 + P, n) - 1)));

    const total = contribution + payment * n;

    return Math.round(total * 100) / 100;
}

