---
title: "Markup vs Margin: Pricing a $23,291 Remodel for 20% Profit"
description: "A 10% markup is only a 9.09% margin. Run a $23,291 remodel through overhead, contingency and profit, and see the price that really gives a 20% margin."
pubDate: 2026-11-29
product: pro
productName: BidReady Estimator Pro
listing: https://www.etsy.com/listing/4615317940
source:
  workbook: BidReady_Pro_v1.0.xlsx
  sheet: Profit Panel
image: ../../assets/shots/pro/profit.png
imageAlt: "Profit Panel in BidReady Estimator Pro: direct cost $23,291.47, break-even $27,949.77, price $30,744.75, true margin 9.1%, price needed for a 20% margin $34,937.21."
answer:
  for: "$23,291.47 direct cost, 10% overhead, 10% contingency"
  figures:
    - label: "True margin at a 10% markup"
      value: "9.09%"
    - label: "Price for a 20% margin"
      value: "$34,937.21"
    - label: "Markup for a 20% margin"
      value: "25%"
faq:
  - q: "What is the difference between markup and margin?"
    a: "Markup is profit divided by cost. Margin is profit divided by price. On the same job the markup is always the bigger number. A job that cost $100 and sells for $125 has a 25% markup and a 20% margin."
  - q: "What markup gives a 20% margin?"
    a: "25%. The formula is markup = margin ÷ (1 − margin), so 0.20 ÷ 0.80 = 0.25. Marking up cost by 20% gives only a 16.67% margin (20 ÷ 120)."
  - q: "Should overhead go inside the markup?"
    a: "Keep it separate and visible. In this example overhead and contingency are added to the direct cost first to get a break-even price, and profit is added on top of that. If overhead is hidden inside one big markup, you cannot tell how much of the price is profit."
  - q: "How do I protect my margin if material prices rise?"
    a: "Re-run the numbers before you sign, not after. In this example a cost increase of 4.8% cut the profit almost in half because the price stayed the same. Shorter quote validity, an escalation clause for materials, or buying key materials at signing are ways to limit that. Which one fits depends on your contract and your supplier."
---

A 10% markup on a job is only a **9.09% margin**. If you want a **20% margin**, you do not mark up 20%. You mark up **25%**. That gap is where small jobs quietly lose money, and the worked example below shows it with real numbers.

The example is a 12 x 14 ft bathroom and bedroom remodel with a direct cost of $23,291.47. Every figure comes from the Profit Panel sheet in [BidReady Estimator Pro](https://www.etsy.com/listing/4615317940), and the screenshot is that sheet. The prices in the sample file are labeled "SAMPLE: replace with your local prices", so treat the dollar amounts as an example job, not as market prices.

## Markup and margin in one minute

Both numbers start from the same profit in dollars. They differ in what you divide it by:

- **Markup** = profit ÷ cost
- **Margin** = profit ÷ price

Price is always bigger than cost, so margin is always the smaller number. Say a job costs $100 and you add $25 of profit:

```calc
# Same $25 of profit, two different percentages
Price: cost + profit
= 100 + 25
=> Price $125

Markup: profit ÷ cost
= 25 ÷ 100
=> Markup 25%

Margin: profit ÷ price
= 25 ÷ 125
=> Margin 20%
Note: A 25% markup is a 20% margin. Same job, same dollars.
```

If a supplier, a lender or a spreadsheet asks for your margin, and you quote your markup, you will overstate it. The rest of this post uses one job so the difference shows up in dollars.

## Worked example: from direct cost to price

The Profit Panel builds the price in layers, and it shows each layer on its own line:

1. **Direct cost.** Materials, labor and subs for every line item on the estimate.
2. **Overhead.** The sample uses 10% of direct cost.
3. **Contingency.** The sample also uses 10% of direct cost, for the things that go wrong.
4. **Break-even price.** Direct cost + overhead + contingency. At this price you make zero profit.
5. **Price.** Break-even plus the profit percentage you choose. The sample uses 10%.

```calc
# Step 1. Overhead and contingency
Overhead: direct cost × 10%
= 23,291.47 × 0.10
=> Overhead $2,329.15

Contingency: direct cost × 10%
= 23,291.47 × 0.10
=> Contingency $2,329.15

# Step 2. Break-even price
Break-even: direct + overhead + contingency
= 23,291.47 + 2,329.15 + 2,329.15
=> Break-even $27,949.77
Note: At this price you cover every cost and make nothing.

# Step 3. Price with a 10% profit on break-even
Price: break-even × (1 + 10%)
= 27,949.77 × 1.10
=> Price $30,744.75

# Step 4. Profit in dollars
Profit: price − break-even
= 30,744.75 − 27,949.77
=> Profit $2,794.98

# Step 5. True margin
Margin: profit ÷ price
= 2,794.98 ÷ 30,744.75
=> Margin 9.09%
Note: The sheet shows 9.1%. It is a 10% markup on break-even, not a 10% margin.
```

Here is the same job on the sheet:

![Profit Panel in BidReady Estimator Pro showing direct cost $23,291.47, break-even $27,949.77, price before tax $30,744.75, profit $2,794.98, markup 10.0% and true margin 9.1%, then the price needed for a 20% margin](../../assets/shots/pro/profit.png)
*Profit Panel, BidReady Estimator Pro (sample file). Yellow cells are inputs.*

Here is the same price as a bar, next to the price that gives a 20% margin. Only the profit part changes:

```diagram
stack: Where the price goes
row: Your price, 10% markup on break-even | Direct cost=23291.47 | Overhead=2329.15 | Contingency=2329.15 | Profit=2794.98
row: Price for a 20% margin | Direct cost=23291.47 | Overhead=2329.15 | Contingency=2329.15 | Profit=6987.44
marker: Break-even=27949.77
caption: Everything left of the dashed line is cost. Same job, same costs, two prices.
```

The sheet also shows a third number that people mix up with the other two. Measured against **direct cost only**, the same price is a markup of 32.0%:

```calc
# Markup over direct cost only
Total markup: (price − direct cost) ÷ direct cost
= (30,744.75 − 23,291.47) ÷ 23,291.47
=> 32.0%
```

So one job can be called a 10% markup, a 32% markup or a 9.09% margin, and all three are correct. They answer different questions. When you compare your numbers with another contractor's, or with any rule of thumb, first ask what the percentage is divided by.

## "I wanted 20%": the price that gets you there

If 20% of the price should be profit, then costs are the other 80%. Divide break-even by 0.80:

```calc
# Price for a 20% margin
Price: break-even ÷ (1 − target margin)
= 27,949.77 ÷ (1 − 0.20)
= 27,949.77 ÷ 0.80
=> Price $34,937.21

# Check
Gap vs. the current price: 34,937.21 − 30,744.75
=> $4,192.46 more

Profit: 34,937.21 − 27,949.77
= $6,987.44
Margin: 6,987.44 ÷ 34,937.21
=> 20.0%

# What to enter as the profit percentage
Markup on break-even: 34,937.21 ÷ 27,949.77 − 1
=> 25%
Note: 20% margin = 25% markup on break-even.
```

The Profit Panel has a "Target margin" cell for this. Type 20% and it returns $34,937.21, the $4,192.46 difference and the 25% to enter on the Estimate sheet. It is an example target. Pick your own number, based on what your overhead and your market allow. This post does not claim that 20% is typical or good.

## Try it with your own job

Put in your own direct cost and percentages. The yellow cells are inputs, and the math is the same as the Profit Panel.

```calculator
price
```

## Markup to margin, for common numbers

Margin = markup ÷ (1 + markup). Going the other way, markup = margin ÷ (1 − margin). Here are both, worked out from those formulas:

| Markup on cost | Margin on price |
| --- | --- |
| 10% | 9.09% |
| 15% | 13.04% |
| 20% | 16.67% |
| 25% | 20.00% |
| 30% | 23.08% |
| 40% | 28.57% |
| 50% | 33.33% |

| Margin you want | Markup you need |
| --- | --- |
| 10% | 11.11% |
| 15% | 17.65% |
| 20% | 25.00% |
| 25% | 33.33% |
| 30% | 42.86% |
| 35% | 53.85% |

The gap grows with the numbers. At a 50% markup the margin is only 33%.

## What a cost increase does to the price you already quoted

The lower section of the sheet answers a different question: costs go up after you quote the job but before you buy. The sample enters a 10% increase in materials and a 5% increase in labor.

```calc
# Same job, higher costs, same price
New direct cost (from the sheet)
=> $24,414.32
Note: That is $1,122.85 more, a 4.8% rise in direct cost.

New break-even: 24,414.32 × (1 + 10% + 10%)
= 24,414.32 × 1.20
=> $29,297.18

Profit at the old price: 30,744.75 − 29,297.18
=> $1,447.57

Margin: 1,447.57 ÷ 30,744.75
=> 4.71%

# How much profit was lost
Lost: 2,794.98 − 1,447.57 = 1,347.41
Share: 1,347.41 ÷ 2,794.98
=> 48%
```

Costs went up 4.8% and profit fell by 48%. The margin dropped from 9.09% to 4.71%. Overhead and contingency are percentages of direct cost, so they rise with it, and the whole increase comes out of profit because the price did not change.

To keep a 20% margin on the new costs, the same formula gives $29,297.18 ÷ 0.80 = **$36,621.48**. You will not always be able to ask for that, but you can see it before you sign instead of after you buy.

## Mistakes that cost margin

- **Quoting a 20% markup and calling it 20% profit.** It is a 16.67% margin. The fix is the 25% above.
- **Putting overhead inside "profit".** If you do not add overhead to the cost first, the profit number includes money that is really paying rent, insurance and your own time.
- **Skipping contingency.** It is the buffer for the things nobody listed. Here it is as large as the overhead.
- **Checking margin only after the proposal is sent.** The margin is easy to check on the sheet before the proposal goes out.
- **Never re-running the numbers.** The longer a quote sits, the more likely the material costs have moved since you wrote it.

## What this does not cover

This is arithmetic on one sample job. It does not tell you what your overhead percentage should be, what profit your market will accept, or how taxes, financing and payment terms affect what you keep. Those are your own numbers. Check them with your accountant, and use a local price library for your own jobs.

In BidReady Estimator Pro, the Profit Panel reads your Estimate sheet automatically. Change a quantity or a unit price and the break-even, margin and target price update, and a margin check line shows whether the job meets the minimum margin you set in Settings. You can see all the sheets on the [tools page](/tools/).
