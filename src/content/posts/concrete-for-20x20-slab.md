---
title: "How Much Concrete for a 20x20 Slab? Worked Example"
description: "A 20x20 slab 4 inches thick is 4.94 cubic yards. See the formula, the waste allowance, how much to order, and the 80-lb bag count, step by step."
pubDate: 2026-11-28
product: pro
productName: BidReady Estimator Pro
listing: https://www.etsy.com/listing/4615317940
source:
  workbook: BidReady_Pro_v1.0.xlsx
  sheet: Quick Calcs
image: ../../assets/shots/pro/slab.png
imageAlt: "Concrete slab calculator in BidReady Estimator Pro: 20 ft by 20 ft, 4 in thick, 5% waste, 4.94 cubic yards, order 5.25 cubic yards or 234 bags."
answer:
  for: "20 x 20 ft slab, 4 in thick, 5% waste"
  figures:
    - label: "Concrete needed"
      value: "4.94 cu yd"
    - label: "Order"
      value: "5.25 cu yd"
    - label: "Or 80-lb bags"
      value: "234"
faq:
  - q: "How many cubic yards of concrete do I need for a 20x20 slab?"
    a: "At 4 inches thick, a 20 ft by 20 ft slab is 133.33 cubic feet, which is 4.94 cubic yards. With 5% extra for waste, order 5.25 cubic yards. At 5 inches it is 6.17 cubic yards (order 6.5), and at 6 inches it is 7.41 cubic yards (order 8)."
  - q: "How many 80-lb bags of concrete are in a 20x20 slab?"
    a: "About 234 bags for a 4-inch slab, assuming each 80-lb bag makes 0.6 cubic feet and adding 5% for waste. Check the yield printed on the bag you buy, because it varies by product."
  - q: "Why do you divide by 27?"
    a: "A cubic yard is 3 ft by 3 ft by 3 ft, which is 27 cubic feet. Work out the volume in cubic feet first, then divide by 27 to get cubic yards, the unit ready-mix suppliers sell in."
  - q: "How much extra concrete should I order?"
    a: "The calculator in this example uses 5%. Use more if the ground under the slab is uneven, the forms are long, or the concrete is pumped. Running short in the middle of a pour costs far more than a little left over."
---

A 20 ft by 20 ft slab poured 4 inches thick takes **4.94 cubic yards** of concrete. Add 5% for waste and round up to the next quarter yard, and the order is **5.25 cubic yards**. If you are mixing it yourself, that is about **234 bags** of 80-lb mix.

Below is the full calculation, so you can repeat it for any slab size, plus the same method for a continuous footing and for round piers. All of the numbers come from the Quick Calcs sheet in [BidReady Estimator Pro](https://www.etsy.com/listing/4615317940), and the screenshots are taken straight from that workbook.

## The formula

Concrete is sold by volume, so the job is to find the volume of the slab:

- **Volume in cubic feet** = length (ft) × width (ft) × thickness (ft)
- **Volume in cubic yards** = cubic feet ÷ 27

```diagram
slab: 20 ft | 20 ft | 4 in | 4.94 cu yd
caption: The slab in the example. Not to scale: the thickness is drawn much thicker than it is.
```

Two things trip people up. First, slab thickness is given in inches, so divide it by 12 before you multiply. Second, a cubic yard is 3 ft × 3 ft × 3 ft, which is 27 cubic feet, not 9. Mixing up square yards and cubic yards is the most common reason an order comes up short.

## Worked example: 20x20 slab, 4 inches thick

```calc
# Step 1. Thickness in feet
Thickness: T = thickness in inches ÷ 12
= 4 ÷ 12
=> T = 0.333 ft

# Step 2. Volume in cubic feet
Volume: V = L × W × T
= 20 ft × 20 ft × 0.333 ft
=> V = 133.33 cu ft

# Step 3. Volume in cubic yards
Cubic yards: CY = V ÷ 27
= 133.33 ÷ 27
=> CY = 4.94 cu yd

# Step 4. Add waste, then round up to a quarter yard
Order: CY × (1 + waste), rounded up to 0.25
= 4.94 × 1.05 = 5.19
=> Order 5.25 cu yd
Note: Suppliers batch in fractions of a yard. Always round up, never down.

# Step 5. Or count 80-lb bags
Bags: V × (1 + waste) ÷ yield per bag
= 133.33 × 1.05 ÷ 0.6
= 233.3
=> 234 bags
Note: 0.6 cu ft per 80-lb bag is the sheet's assumption. Check the yield printed on your bag.
```

Here is the same calculation in the workbook. The yellow cells are inputs; the gray cells are formulas.

![Concrete slab calculator in BidReady Estimator Pro showing a 20 by 20 ft slab, 4 in thick, 5% waste: 4.94 cubic yards, order 5.25 cubic yards, or 234 80-lb bags](../../assets/shots/pro/slab.png)
*Quick Calcs sheet, BidReady Estimator Pro (sample file).*

## Try it with your own slab

Change any yellow cell and the answer updates. It uses the same math as the sheet above.

```calculator
slab
```

## Other common slab sizes

We ran the same calculator with a few other sizes. Every row uses 5% waste and 0.6 cubic feet per 80-lb bag.

| Slab | Thickness | Volume | Order | 80-lb bags |
| --- | --- | --- | --- | --- |
| 10 x 12 ft | 4 in | 1.48 cu yd | 1.75 cu yd | 70 |
| 12 x 24 ft | 4 in | 3.56 cu yd | 3.75 cu yd | 168 |
| 20 x 20 ft | 4 in | 4.94 cu yd | 5.25 cu yd | 234 |
| 20 x 20 ft | 5 in | 6.17 cu yd | 6.50 cu yd | 292 |
| 20 x 20 ft | 6 in | 7.41 cu yd | 8.00 cu yd | 350 |
| 24 x 24 ft | 4 in | 7.11 cu yd | 7.50 cu yd | 336 |

Look at the 4-inch and 6-inch rows for the 20x20 slab. Two extra inches of thickness adds 2.47 cubic yards, half again as much concrete. When a drawing calls for a thicker slab, or the subgrade ends up low, the order changes a lot. Check the actual depth of your forms with a tape at several points before you call the order in.

## Where the waste goes

Waste is not concrete thrown away. It covers the difference between the slab on paper and the slab in the ground:

- The base is never perfectly flat. A low spot half an inch deep across part of the slab soaks up concrete fast.
- Forms bow outward a little under the weight of wet concrete.
- Some is left in the truck chute, the pump line or the wheelbarrow, and some is spilled.

The sheet uses 5% as its default because that suits a small slab on a well-prepared, compacted base. Raise it if the ground is rough, the forms are long, or the concrete is pumped. If you are not sure, order a little more. Running short partway through a pour can leave a cold joint, a line where fresh concrete meets concrete that has already started to set, and that costs far more to fix than a fraction of a yard.

## Ready-mix or bags?

At 234 bags, a 20x20 slab is a lot of hand mixing: every bag has to be lifted, mixed and placed before the concrete around it starts to set. For a slab this size, ready-mix is usually the practical choice. Bags make more sense for small, separate pours such as a few post footings, a pad for an AC unit, or a repair.

Ready-mix suppliers often have a minimum load or charge extra for small loads, and the amount varies by supplier and region. Ask about it when you get a price, because for a small slab it can change which option is cheaper.

## Same method: continuous footing

A wall footing is a long, narrow slab, so the method is the same. The only difference is that both the width and the thickness are usually given in inches, so you divide by 144 (12 × 12) instead of 12.

```calc
# Continuous footing: 60 ft long, 16 in wide, 8 in thick
Volume: V = L × (W in × T in ÷ 144)
= 60 × (16 × 8 ÷ 144)
=> V = 53.33 cu ft

Cubic yards: CY = V ÷ 27
= 53.33 ÷ 27
=> CY = 1.98 cu yd

Order: CY × 1.05, rounded up to 0.25
= 1.98 × 1.05 = 2.08
=> Order 2.25 cu yd
```

## Same method: round piers

For round piers or post footings, the area of the circle replaces length × width. With the diameter in inches, the radius in feet is the diameter ÷ 24.

```calc
# Round piers: 4 piers, 12 in diameter, 3 ft deep
Volume: V = n × π × (d ÷ 24)² × depth
= 4 × 3.14159 × (12 ÷ 24)² × 3
=> V = 9.42 cu ft

Cubic yards: CY = V ÷ 27
= 9.42 ÷ 27
=> CY = 0.35 cu yd

Bags: V ÷ 0.6, rounded up
= 9.42 ÷ 0.6 = 15.7
=> 16 bags
Note: The sheet's pier bag count adds no waste. Buy a spare bag or two.
```

![Continuous footing and round pier calculators in BidReady Estimator Pro: a 60 ft footing 16 in by 8 in needs 1.98 cubic yards, order 2.25; four 12 in piers 3 ft deep need 0.35 cubic yards or 16 bags](../../assets/shots/pro/footing.png)
*The footing and pier calculators on the same sheet.*

## Mistakes that make the order wrong

- **Leaving thickness in inches.** 20 × 20 × 4 = 1,600, which looks like 1,600 cubic feet. Divide the 4 by 12 first.
- **Dividing by 9 instead of 27.** Nine converts square feet to square yards. Volume needs 27.
- **Rounding down.** 4.94 yards is not "about 5" if the truck brings exactly 5 and the base is low. Add the waste, then round up.
- **Measuring the plan, not the forms.** Measure the forms you actually built, including any thickened edges, which add volume the plan view doesn't show.
- **Forgetting the small pours.** Piers, footings and steps on the same job are easy to leave off the list. Add them up with the slab before you call the supplier.

## What this calculation does not cover

This is a quantity calculation. It tells you how much concrete fills a given shape. It does not tell you how thick the slab should be, what base it needs, or what reinforcement or joints it needs. Those depend on the load, the soil and your local building code, so check with your local building department, or an engineer for anything structural.

In BidReady Estimator Pro, the Quick Calcs sheet stands on its own: nothing you type there changes your estimate. Once you have the quantity, you enter it on the Estimate sheet against a concrete item priced in your own Price Library, and the summary, profit check and proposal update from there. You can see all the sheets on the [tools page](/tools/).
