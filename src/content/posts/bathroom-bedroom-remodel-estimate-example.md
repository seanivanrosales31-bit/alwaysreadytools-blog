---
title: "Remodel Estimate Example: 12x14 Bathroom and Bedroom"
description: "A full remodel estimate example: 31 lines, 10 divisions, a $344.21 permit, overhead, contingency, profit and tax, ending at a $31,152.48 total."
pubDate: 2026-11-30
product: pro
productName: BidReady Estimator Pro
listing: https://www.etsy.com/listing/4615317940
source:
  workbook: BidReady_Pro_v1.0.xlsx
  sheet: Summary
image: ../../assets/shots/pro/summary.png
imageAlt: "Summary sheet in BidReady Estimator Pro: direct cost $23,291.47, price before tax $30,744.75, sales tax $407.73, grand total $31,152.48, $149.77 per square foot, and the direct cost of ten divisions."
answer:
  for: "12x14 bathroom and bedroom remodel, 208 sq ft"
  figures:
    - label: "Direct cost (31 lines + permit)"
      value: "$23,291.47"
    - label: "Price before tax"
      value: "$30,744.75"
    - label: "Grand total with tax"
      value: "$31,152.48"
faq:
  - q: "What goes into a remodel estimate?"
    a: "A scope split into lines (item, quantity, unit, material, labor, equipment and subcontract cost), a permit fee, then overhead, contingency and profit on top of the direct cost, and finally sales tax if it applies. In this example that is 31 lines in 10 divisions, a $344.21 permit, and three markups."
  - q: "Why is direct cost higher than the sum of the lines?"
    a: "Because the permit is added after the lines. Here the 31 lines add up to $22,947.26 and the permit adds $344.21, which gives the $23,291.47 direct cost. If you build a template yourself, decide whether the permit is a line or a calculated fee, and make sure the totals show it."
  - q: "Does tax apply to the whole price?"
    a: "It depends on the state and on the job. This sample is set to tax materials only, at 7%, so the tax is 7% of $5,824.76 of material cost, which is $407.73. Other places tax materials and labor, or the whole contract. Confirm your own rule before you copy a setting."
  - q: "How do I know my estimate is not missing something?"
    a: "Run checks against the total, not just the lines. In this example labor is 46.4% of direct cost and the price is $149.77 per square foot. A labor share that is too low often means a labor line was forgotten, and a cost per square foot far from your past jobs means a quantity is probably wrong."
---

If you want a **remodel estimate example** that goes from the first line item to the final price, this is one. It is a 12 x 14 ft bathroom and bedroom remodel of 208 square feet. It has **31 estimate lines in 10 divisions**, a **$23,291.47 direct cost**, a **$30,744.75 price before tax** and a **$31,152.48 grand total**. Every number comes from the Estimate, Summary and Sanity Checks sheets of [BidReady Estimator Pro](https://www.etsy.com/listing/4615317940), an Excel workbook.

The unit prices in the sample file are labeled "SAMPLE: replace with your local prices". They show how the estimate is built. They are not market prices, and your own price library will give different dollar amounts.

## What the job includes

The scope is a bathroom gut and a new bedroom: lead-safe setup because the sample house was built in 1962, demolition of the bath fixtures, drywall and tile and the bedroom carpet, a new closet wall, two interior doors and an egress window, tile and luxury vinyl plank floors, a plumbing rough-in by a licensed plumber, electrical for the new bedroom circuit and the bath fan, and a final cleaning.

On the Estimate sheet each of those becomes one or more lines. A line is an item or an assembly from the price library, a quantity, and a unit. The sheet fills in the rest.

![Estimate sheet in BidReady Estimator Pro showing the job header, the markups used (overhead 10%, contingency 10%, profit 10%) and the first 19 of 31 estimate lines with quantity, unit, material, labor, equipment, subcontract cost and line total](../../assets/shots/pro/estimate.png)
*Estimate sheet, BidReady Estimator Pro (sample file). Yellow cells are inputs. The first 19 of 31 lines are shown.*

## How one line becomes a cost

Take line 5, floor protection board. The sheet shows a quantity of 200 SF, and a quantity including waste of 210 SF. Material is priced on the waste-adjusted quantity, because you buy what gets cut and lost, not only what ends up covered. Labor is priced on the 200 SF you actually lay.

```calc
# Line 5. Floor protection board, 200 SF
Quantity with waste: the sheet shows 210.00 for a quantity of 200
= 200 × 1.05
=> 210 SF

Unit prices implied by the sheet
Material: 58.80 ÷ 210
=> $0.28 per SF
Labor: 20.00 ÷ 200
=> $0.10 per SF

Line total: material + labor
= 58.80 + 20.00
=> $78.80
Note: Material follows the waste-adjusted quantity. Labor follows the installed quantity.
```

Do that for 31 lines and you have the direct cost of the lines. Some lines are assemblies that bundle several items. For example, "Tile tub or shower surround walls" is one line for 60 SF with its own material and labor.

## Cost by division

The Summary sheet groups the lines by division and totals them. Ten divisions have costs in this job. The rest are blank.

| Division | Direct cost |
| --- | --- |
| General Conditions | $3,813.80 |
| Sitework/Demo | $2,119.40 |
| Framing/Carpentry | $324.59 |
| Drywall | $719.86 |
| Doors & Windows | $2,093.42 |
| Finishes | $4,384.23 |
| Cabinets & Counters | $145.00 |
| Plumbing | $7,095.00 |
| Electrical | $2,175.00 |
| Cleanup/Disposal | $76.96 |
| **Total of the 31 lines** | **$22,947.26** |
| Building permit | $344.21 |
| **Direct cost** | **$23,291.47** |

Two things stand out. Plumbing is the largest division at $7,095.00, which is 30.5% of direct cost, and $3,480.00 of it sits in the Sub/Other column for the licensed plumber's rough-in. Labor across all divisions is $10,807.50, which is 46.4% of direct cost.

The permit is the line people miss when they build their own template. It is not one of the 31 lines. The Summary adds it after the lines, from a rule on the Jurisdiction sheet. This sample uses 1.5% of the line total, with a minimum of $150:

```calc
# Building permit, sample setting: 1.5% of line total, minimum $150
Permit: lines × 1.5%
= 22,947.26 × 0.015
=> $344.21
Note: 344.21 is above the $150 minimum, so the percentage applies.

Direct cost: lines + permit
= 22,947.26 + 344.21
=> $23,291.47
```

Your jurisdiction may charge a flat fee, a rate per square foot, or a percentage. That is why the rule lives in a setting and not inside the numbers.

## From direct cost to the price

The price is built in layers, each shown on its own line, so you can see how much of the price is cost and how much is profit. This is the same method as in the [markup vs margin post](/posts/markup-vs-margin-price-a-remodel/), which goes into what the profit percentage really means.

```calc
# Direct cost to grand total
Overhead: direct × 10%
= 23,291.47 × 0.10
=> $2,329.15

Contingency: direct × 10%
= 23,291.47 × 0.10
=> $2,329.15

Break-even: direct + overhead + contingency
= 23,291.47 + 2,329.15 + 2,329.15
=> $27,949.77

Profit: break-even × 10%
= 27,949.77 × 0.10
=> $2,794.98

Price before tax: break-even + profit
= 27,949.77 + 2,794.98
=> $30,744.75

Sales tax: materials only, 7%
= 5,824.76 × 0.07
=> $407.73

Grand total: price + tax
= 30,744.75 + 407.73
=> $31,152.48

Price per square foot: grand total ÷ 208 sq ft
= 31,152.48 ÷ 208
=> $149.77
```

The tax line is a good example of why every setting should be visible. The sample taxes materials only, so the base is the $5,824.76 of material cost and not the whole price. A state that taxes labor too would give a bigger number from the same estimate.

## What an Excel template needs to be trustworthy

Searching for a **remodel estimate template in Excel** returns plenty of blank grids. A grid does the adding. A useful template needs more than that:

- **A price library**, so a line is an ID and a quantity and not a typed-in guess. Each price should carry the date it was last checked.
- **Assemblies**, so "tile a tub surround" brings its own material and labor and you do not build it from scratch on every job.
- **Waste handled in one place**, so material quantity includes it and labor does not.
- **Markups kept separate**, so overhead, contingency and profit are visible and you can see the true margin.
- **Checks on the result**, so a missing labor line or a wrong quantity shows up before the proposal goes out.

The checks are the part most templates leave out, and the last screenshot shows them.

## The checks on this sample job

The Sanity Checks sheet runs 18 checks against the estimate. On this sample job, 15 pass and 3 raise a warning.

![Sanity Checks sheet in BidReady Estimator Pro listing 18 checks: margin 9.1% against an 8% minimum, labor share 46.4%, cost per square foot $149.77, a permit of $344.21 included, and three warnings for stale prices, unanswered scope checklist items and sample data left in the estimate](../../assets/shots/pro/sanity.png)
*Sanity Checks sheet, BidReady Estimator Pro (sample file).*

The three warnings are honest ones. Two items in the price library have prices older than the 90-day limit. Six scope checklist items have no yes, no or N/A answer. And the client name contains the word "Sample", which is the reminder to replace it before you send anything. The checks that pass include the margin against the minimum you set (9.1% against 8.0%), the labor share (46.4% inside a 25% to 60% range) and whether the totals by line, division and cost type all match.

Those thresholds are settings in the file, and they are examples. A bathroom-heavy job and a siding job have different labor shares, so set the ranges from your own past jobs.

## What this example does not cover

This is one sample job with sample prices. It does not tell you what your overhead should be, what profit your market accepts, or what your local permit and tax rules are. It leaves out financing, payment terms and change orders. The numbers are meant to show the shape of a complete estimate, so that you can check your own against it. Confirm your prices, your permit rule and your tax rule before you send a proposal to a client.

In BidReady Estimator Pro, the same Estimate drives the Summary, the Profit Panel, the proposal and the checks. Change a quantity or a price, and everything above updates. You can see all the sheets on the [tools page](/tools/).
