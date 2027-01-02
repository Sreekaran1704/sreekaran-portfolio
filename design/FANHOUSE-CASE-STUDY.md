# Does the FanHouse membership make customers pay more?

A causal case study by Sreekaran Reddy, September 2026. FanHouse is a made-up store, and its customers and sales are simulated. About 7 minutes to read.

## Summary

**Question.** Did the paid membership cause customers to pay the store more than they would have paid without it?

**Answer.** The study does not show that it did. Members bought more products, but discounts and reward coins used up the gain. What they paid changed by about one cent less a day, which is too small to tell apart from no change.

**Recommendation.** Do not expand the membership because members spend more. Run a randomized test first, and judge it on profit.

| What was measured, per customer per day | Result | Likely range (95%) |
|---|---|---|
| What members paid | 1.0¢ less | 2.3¢ less to 0.3¢ more |
| Value of what they bought, before discounts | 13.7¢ more | 12.3¢ to 15.1¢ more |
| Profit | Not measured | |

The likely range is a 95% confidence interval. When it includes zero, the study can't say whether the number went up, went down or stayed the same.

## 1. The business problem

FanHouse launched a paid membership on October 1, 2024. It costs $99 a year or $9.99 a month. Members get 10% off, and earn coins worth 10% of what they spend to use on later orders. Joining is a choice.

After launch, members spent 96.0¢ a day and everyone else spent 78.5¢. That is 22.3% more, and it is easy to read as success.

It may not be. People who already shop a lot gain the most from a discount, so they are more likely to join. The gap could show who joined, not what the membership did.

## 2. The question and the decision

**The decision:** should the store expand the membership?

**The question:** among customers who joined, how much did their payments change compared with never joining?

**The main measure** is what each customer paid per day for products, after discounts and coins. Membership fees are counted separately. Customers who bought nothing count as zero, so nobody is dropped for shopping less.

**The second measure** is the value of what they bought before discounts. It shows whether shopping changed, even if payments did not.

No target for a worthwhile gain was set before the study. So it reports the size of the effect, and does not declare a pass or a fail.

## 3. The data

| | |
|---|---|
| Customers | 40,000 |
| Purchases | 573,352 |
| Period | January 1, 2024 to December 31, 2025 |
| Before launch | 274 days |
| After launch | 457 days |
| Customers who joined | 12,408 (31%) |

The data is simulated for a reason. With real customers, nobody can see what members would have done without the membership. In a simulated store, the same customers can be run again without it, and the method can be checked against the true answer.

## 4. Why a simple comparison is wrong

Before the membership existed, the people who later joined were already spending 92.2¢ a day. Everyone else was spending 65.6¢. That is a gap of 40.6%, with no membership to explain it.

So comparing members with everyone else compares two different kinds of customer. A fair comparison has to start with similar people.

## 5. The method

The study has two steps.

**Step 1. Match similar customers.** Each member was paired with one customer who never joined but looked the same before launch. They were matched on daily spending, number of purchases, how long they had been a customer, region, and whether they shopped online. Each non-member was used only once. This is called propensity score matching.

It found a match for 12,153 of the 12,408 members. The other 255 had no one similar enough and were left out.

**Step 2. Compare the change.** For each pair, the study took how much the member's spending changed after launch, and subtracted how much the match's spending changed. Anything that affected everyone, like a busy season, cancels out. This is called difference-in-differences.

The result describes members as they really behaved, including those who joined late and those who cancelled.

## 6. What has to be true

The answer is only as good as these assumptions.

| Assumption | What was checked | How it looks |
|---|---|---|
| The matched groups were alike before launch | The difference in earlier spending fell from 0.396 to 0.001 on a standard scale, where under 0.1 is usually seen as close | Good |
| Without the membership, both groups would have changed by the same amount | Seven tests on the months before launch | One warning. The overall test gave p = 0.0165. After adjusting for running seven tests, it is 0.1154 |
| Nothing else important made people join | It can't be tested. In this simulation it was built in. In a real store it might not hold | Unknown in real life |
| Nobody changed their shopping early because they expected the membership, or because others joined | Not tested | Assumed |

The warning does not go away because the adjusted number is higher. It is one reason the recommendation is a test and not a launch.

## 7. Results

**Payments did not clearly change.**

| What they paid per day | Before | After | Change |
|---|---|---|---|
| Members | 87.5¢ | 93.1¢ | +5.6¢ |
| Matched customers | 87.4¢ | 94.0¢ | +6.6¢ |
| **Difference** | | | **−1.0¢** |

Both groups paid more after launch. The customers without a membership went up slightly more. The likely range runs from 2.3¢ less to 0.3¢ more, and includes zero (p = 0.12). Over all 457 days, that is about $4.69 less for each member, with a range from $10.62 less to $1.25 more.

This does not prove that the effect is zero. It means this study can't tell.

**Shopping did change.** Before discounts, members bought 13.7¢ more a day than their matches. Discounts and coins took back 14.7¢. This is why one number called "spending" would mislead: the answer depends on which spending is counted.

**By channel.** In stores, members paid 1.2¢ less a day (p = 0.013). Online, there was no clear change (p = 0.71). This was an extra look, not the main test, and it does not prove that the two channels differ.

## 8. Does the answer hold up?

| Check | What they paid, per day | What it says |
|---|---|---|
| Main answer | −1.0¢ | Can't rule out zero |
| Stricter matching | −1.0¢ | Same answer |
| Looser matching | −1.3¢ | Just rules out zero (p = 0.047) |
| If members would have spent 1¢ less a day anyway | 0.0¢ | The effect disappears |
| If members would have spent 1¢ more a day anyway | −2.0¢ | A clear drop |

The size of the effect is steady, and never clearly positive. But whether it counts as a real drop depends on the settings, so the study does not claim one.

## 9. Was the method right?

Because the store is simulated, it was run again with the same customers and no membership benefits. The true effect was 1.1¢ less a day. The study said 1.0¢ less.

The method was also run on 40 smaller simulated stores, 20 with benefits and 20 without. Its range held the true answer in all 40. That is a good sign, but 40 is too few to promise it always will.

This shows that the method works in this simulation. It does not show that it would be right in a real store.

## 10. What this means for the business

Across everyone who joined, the store collected $1,862,149 in membership fees, and gave back $526,482 in discounts and $339,443 in coins.

It is tempting to subtract and call the rest profit. That would be wrong. It leaves out what the products cost, what it costs to run the program, and what these customers would have bought anyway.

So the fees may make the membership worthwhile, or they may not. This study can't say, because it did not measure cost.

## 11. Limits

- **The customers are simulated.** The size of the effect says nothing about a real store.
- **Profit was not measured.** There are no product or running costs in the data.
- **The early warning is still open.** The two groups may not have been on the same path before launch.
- **255 members were left out,** because nobody was similar enough. The people most likely to join are the hardest to match.
- **Members joined at different times.** Only 49.5% joined in the first month, so the results can't show how the effect changes the longer someone is a member.
- **The likely range is a little too narrow.** It does not include the uncertainty from choosing the matches.

## 12. Recommendation and next steps

**Do not expand the membership on this evidence. Test it first.**

1. **Agree on what success means.** Set the smallest gain in profit that would be worth it, before looking at any results.
2. **Choose at random who is offered the membership.** Then the two groups differ only by the offer, and matching is not needed.
3. **Measure profit, not spending.** Include fees, discounts, coins, product costs, running costs and refunds.
4. **Decide the size and the end date first.** Then nobody can stop the test early because the numbers look good.
5. **Compare everyone who was offered it with everyone who wasn't,** including people who never joined or who cancelled.

## Links

Live dashboard. Code and data. Full technical write-up on GitHub.

---

# Plan: how the complete case study appears on the site

## Three levels, each complete on its own

| Level | Who it is for | Time | Where |
|---|---|---|---|
| 1. The short story | Anyone | 1 minute | The FanHouse page, as built |
| 2. The case study | A manager, recruiter or analyst | About 7 minutes | This text, replacing the current full study page |
| 3. The proof | Someone who wants to check | As long as they like | Dashboard, code and technical write-up |

## The case study page

- **Reads like a report.** One column of text on white paper, black type, normal size, about 70 characters a line.
- **Summary first.** Question, answer, recommendation and the small table fit on the first screen. A busy reader can stop there.
- **Standard section names, in the standard order.** Nothing has to be guessed.
- **A list of sections** stays at the left on a laptop. On a phone it is a short list at the top.
- **Nothing hidden.** No drawers, no steps to press, no drawings of tickets, coins or cards.
- **Three plain charts only,** each with a one-line title that says what it shows: the gap before and after launch (section 4), members and matches before and after (section 7), and the likely range for each check (section 8). The numbers stay in tables below them.
- **Prints cleanly,** so it can be saved as a PDF and sent to someone.

## What happens to the old pages

- The current full study page is replaced. Its tickets, coins, receipt and drawers go to the archive.
- "The data story" and "The technical write-up" repeat this text. Their addresses lead to the case study, so old links still work.
- The three charts people can change stay in the live dashboard, which already does this better.
