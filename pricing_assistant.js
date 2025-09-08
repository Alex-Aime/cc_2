let productName = "Cigars"
let costPerUnit = 13
let basePrice = 25
let discountRate = .35
let salesTaxRate= .05
let fixedMonthlyCosts= 1400
/* rent = $900, utilities = $200, platform fees = $300 */

discountedPrice = basePrice * (1- discountRate)
finalPriceWithTax = discountedPrice * (1 + salesTaxRate)
profitPerUnit = finalPriceWithTax - costPerUnit
breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit)
isProfitablePerUnit = profitPerUnit > 0


console.log(`${productName}
======================
     $${discountedPrice.toFixed(2)}
     $${finalPriceWithTax.toFixed(2)}
     $${profitPerUnit.toFixed(2)}
     ${breakEvenUnits}
     ${isProfitablePerUnit}
    `)