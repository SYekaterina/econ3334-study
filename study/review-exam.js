(() => {
  // Key each extension to its existing activity so rearranging the review preserves the question.
  const followUps = new Map([
    ['Did the workshop lower scores?', [
      'A tutor can narrow down the attendees’ mean score without the workshop to somewhere between 5 and 8. What range does that imply for the effect on attendees? Explain how the observed gap of −2 can coexist with either a benefit or a loss.',
      'Attendees scored 7. Subtracting their highest possible untreated mean gives 7 − 8 = −1, and subtracting the lowest gives 7 − 5 = +2. The ATT can range from −1 to +2 points. The non-attendees’ mean of 9 determines the observed gap, but it cannot tell us which untreated mean applies to the attendees.'
    ]],
    ['Who would have scored what?', [
      'Use the same potential outcomes, but give the workshop places to C and D instead. Reconstruct the observed gap as an effect on the new attendees plus a selection difference. Which of the ATE and ATT changes when the places change hands?',
      'C and D now score 9 and 11. A and B score 4 and 6 without the workshop. The observed gap is 10 − 5 = 5 points. The ATT for C and D is (1 + 1)/2 = 1. Their untreated mean exceeds A and B’s untreated mean by 9 − 5 = 4. Thus 5 = 1 + 4. The ATT falls from 2 to 1 because the attendees change. The ATE stays at 1.5 because all four pairs of potential outcomes stay the same.'
    ]],
    ['Which lottery belongs in the test?', [
      'The eight students are now matched into four pairs. One student per pair receives a place, chosen by an independent fair draw. Suppose the most positive mean gap is unique and is the gap observed. Under the sharp null, how small can its exact two-sided p-value be? Explain your count.',
      'There are 2⁴ = 16 equally likely assignments. Swapping the winner in every pair interchanges the entire treated and control groups. The scores stay fixed under the sharp null, so the opposite allocation gives the negative of the largest gap. Those two allocations tie for the largest absolute gap. The p-value is 2/16 = 0.125. Even that most extreme result cannot reach 5% with this two-sided test.'
    ]],
    ['Is the return above 5%?', [
      'Suppose an analyst always reports a one-sided 5% test in whichever direction the estimated return falls relative to 0.050. If the true slope is exactly 0.050 and the null distribution is symmetric and continuous, how often does this rule falsely reject? How would specifying an upper-tail test in advance change that probability?',
      'The analyst rejects when the statistic falls in either the uppermost 5% or the lowermost 5%. These regions do not overlap, so the probability at the boundary is 5% + 5% = 10%. A prespecified upper-tail test rejects only in the uppermost 5%, giving 5% at the boundary. Its extra power is concentrated on returns above 0.050.'
    ]],
    ['Which control belongs in the regression?', [
      'Imagine that extra training is randomly assigned. Training and natural leadership each improve the chance of promotion, and leadership also raises pay. Among promoted workers, how could the trained and untrained groups differ in leadership? Which comparison estimates the total effect of assignment?',
      'An untrained worker may need especially strong leadership to earn promotion. A trained worker may qualify with less. Selecting only promoted workers can therefore make leadership differ by assignment, even though assignment began at random. Conditioning on promotion also removes a possible route from training to pay. Compare pay for everyone assigned training with everyone assigned control, keeping workers in their assigned groups.'
    ]],
    ['Which team gained more from the offer?', [
      'The cinema will roll out the offer to a population that is one-quarter new members. Assume the within-group effects in the table carry over. A manager budgets for an extra $6 per offer, using the interaction coefficient. Find the expected gain and explain the source of any budget error.',
      'The expected increase is 0.75 × $4 + 0.25 × $10 = $5.50 per offer. The $6 interaction is the additional gain for a new member relative to a returning member. Start with the returning-member gain of $4 and add 0.25 × $6 to get $5.50. Budgeting $6 per offer overstates the expected increase by $0.50.'
    ]],
    ['Can three cats have four coefficients?', [
      'Code the three cats as 0, 1 and 2 in the order shown and fit a single slope with an intercept. Why does that happen to recover all three original means? If both of Nori’s observations rise by 9 minutes, can a single slope still recover every mean? Show the restriction that breaks.',
      'The original means are 40, 55 and 70. Each step in the code adds 15 minutes, so an intercept of 40 and a slope of 15 reproduce the three means. The new means are 40, 64 and 70. The successive gaps are now 24 and 6 minutes. A single slope requires the same gap for both steps, so no intercept and slope can reproduce all three. Separate indicators can still fit all three means.'
    ]],
    ['What does an invitation identify?', [
      'Now allow defiers and treat the reported group differences as population quantities. Suppose 5% attend only when uninvited. What share must be compliers? If attending raises a complier’s score by 5 points on average and a defier’s by 10, reconstruct the invitation effect and interpret the Wald ratio.',
      'The first stage is the complier share minus the defier share because an invitation moves those groups in opposite directions. Thus the complier share is 0.25 + 0.05 = 0.30. With independence and exclusion, the score effect of inviting is 0.30 × 5 − 0.05 × 10 = 1 point. Dividing by 0.25 still gives 4. Defiers contribute a negative weight, so the 4-point ratio differs from the 5-point average effect for compliers.'
    ]],
    ['The invitation now includes a practice sheet', [
      'An independent experiment estimates that receiving the sheet adds 0.5 points on average in this population. Assume the sheet goes only to invitees, its effect adds to the attendance effect, the lottery is random and there are no defiers. Recover the effect of attending for compliers. Which extra piece of evidence makes your calculation possible?',
      'Of the 1-point invitation effect, 0.5 points come directly from the sheet. The remaining 0.5 points reflect the change in attendance among the 25% who comply. Their average attendance effect is (1 − 0.5)/0.25 = 2 points. The separate experiment supplies the direct sheet effect that the invitation data alone cannot distinguish from an attendance effect.'
    ]],
    ['Do two valid instruments have to agree?', [
      'Suppose the transport and fee-waiver estimates come from independent samples. Their standard errors are 0.03 and 0.04 respectively. Using a two-sided 5% cutoff of 2, test equality of their underlying returns. Explain what the result permits you to say about the two groups whose training changes.',
      'The estimated difference is 0.08 − 0.04 = 0.04 log points. Independence gives SE(difference) = √(0.03² + 0.04²) = 0.05. The statistic is 0.04/0.05 = 0.8. Its magnitude falls below 2, so the data do not distinguish the returns at 5%. Different groups can still have different underlying returns. The approximate interval for the difference is [−0.06, 0.14].'
    ]],
    ['Which cutoff belongs to this test?', [
      'Suppose the estimated coefficient on lagged log sales in that regression for the change is −0.12. What persistence coefficient does this imply for the regression in levels? A colleague says that the fitted value alone proves sales are stationary. Evaluate the claim using the test above.',
      'Moving last period’s log sales to the right-hand side gives a coefficient in levels of 1 − 0.12 = 0.88. A population coefficient of 1 would produce a zero coefficient in the change regression. Sampling error can produce an estimate below 1 even under a unit root. The statistic −2.2 does not cross −2.9, so the sample does not establish stationarity at 5%.'
    ]],
    ['Read quarterly growth from log output', [
      'Suppose these are nominal output figures and the log price deflator rose by 0.006 over the quarter. Calculate the approximate annualised real growth rate. If real output then stays flat for three quarters, what was its approximate growth over the full four-quarter period?',
      'Real output equals nominal output divided by the deflator, so its log change is 0.012 − 0.006 = 0.006. Multiplying by 400 gives 2.4% annualised real growth. With zero real growth in the next three quarters, the four quarterly log changes sum to 0.006, about 0.6% growth over the full year. Annualisation extends the first quarter’s pace hypothetically.'
    ]],
    ['Can one long series reveal the population mean?', [
      'Compare the original café with another that flips a fresh fair coin independently every day. Both cafés have a daily mean of 30 minutes. For each café, find the variance of its average over 100 days. What does this tell you about learning the mean from one long record?',
      'A single day has variance [(20 − 30)² + (40 − 30)²]/2 = 100 minutes². In the original café, the 100-day average is the original draw, so its variance is still 100 minutes². Independent daily draws give variance 100/100 = 1 minute² for the second average. More days add independent information only in the second café.'
    ]],
    ['How long does a shipping shock last?', [
      'A planner averages delays over two consecutive weeks. Calculate the variance of this average. How would the answer change if the planner incorrectly treated the two weekly delays as independent?',
      'The average is (dₜ + dₜ₋₁)/2. Its variance is [5 + 5 + 2 × 2]/4 = 3.5 days² because the two weeks share a shock. Dropping their covariance would give (5 + 5)/4 = 2.5 days². Positive dependence makes averaging less effective at reducing uncertainty.'
    ]],
    ['Forecast two months of orders', [
      'One month later you learn that actual orders were 15 hundred boxes. Revise the forecast for the second month and explain why the revision differs from the first-month forecast error. Give both changes in boxes.',
      'The first-month surprise is 15 − 13 = 2 hundred, or 200 boxes. The forecast for the following month is now 4 + 0.6 × 15 = 13 hundred boxes. Its earlier value was 11.8 hundred, so the revision is 1.2 hundred = 120 boxes. The AR coefficient carries 60% of the unexpected change into the next forecast.'
    ]],
    ['Choose a forecast using future quarters', [
      'In a fifth quarter, AR’s forecast error is 3 percentage points and ADL’s is zero. Recalculate both five-quarter mean squared forecast errors. A forecaster picks the winner using these results and presents the same five quarters as a fresh test of that choice. What weakness would you flag?',
      'The first four squared errors sum to 4 for AR and 8 for ADL. Adding the fifth quarter gives mean squared errors of (4 + 9)/5 = 2.6 and (8 + 0)/5 = 1.6 percentage points squared. ADL now ranks first. The sample used to select the winning model helped determine that choice. Reserve later quarters to evaluate the chosen forecasting rule on new data.'
    ]],
    ['Can today’s surprise change tomorrow’s regressor?', [
      'Make the timing concrete. Let xₜ = 5 + 0.5eₜ₋₁ and suppose that the shocks are independent over time, with mean zero and variance 4. Calculate Cov(xₜ, eₜ) and Cov(xₜ₊₁, eₜ). Which calculation rules out strict exogeneity?',
      'The first covariance is 0.5 Cov(eₜ₋₁, eₜ) = 0 because the shocks are independent. The next budget contains 0.5eₜ, giving Cov(xₜ₊₁, eₜ) = 0.5 × 4 = 2. Strict exogeneity would require today’s error to have conditional mean zero given budgets at all dates. Its positive covariance with tomorrow’s budget contradicts that requirement.'
    ]],
    ['Account for dependence in the standard error', [
      'In a regression of orders on lagged unemployment growth, an omitted demand slump both raises last month’s unemployment growth and lowers this month’s orders. What direction of omitted-variable bias would you expect? Could switching to Newey–West standard errors resolve it?',
      'A more severe slump has a negative effect on current orders and is positively correlated with lagged unemployment growth. The product gives downward bias in the fitted slope relative to the causal effect, holding other sources of bias fixed. Newey–West changes the estimated sampling variance around that slope. It cannot remove the part of the slope that picks up the omitted slump.'
    ]],
    ['Detrend a route and difference a price', [
      'Give the commodity price a drift of 2 each period, so Pₜ = Pₜ₋₁ + 2 + vₜ. Suppose Var(vₜ) = 9 and the initial price is fixed. If an analyst subtracts the correct mean trend P₀ + 2t, what happens to the variance of the remainder over time? Which transformation gives a stationary series here?',
      'After the trend is removed, the remainder is the sum of t independent shocks. Its variance is 9t and grows with the date, so removing the mean trend does not give covariance stationarity. First differencing gives 2 + vₜ, which has constant mean 2, variance 9 and zero autocovariances at nonzero lags under the stated shock assumptions.'
    ]],
    ['Find the long-run spread between two ports', [
      'A trader uses Aₜ − 1.25Bₜ as the spread. Hold the stationary local deviations fixed. What happens to this spread when the common freight index rises by 10 units? Explain why a residual that looks flat for a few months would be weak evidence for this choice of coefficient.',
      'The spread retains (1.2 − 1.25 × 0.8)Wₜ = 0.2Wₜ. A ten-unit rise in Wₜ therefore adds $2 per tonne. Since Wₜ is a random walk, part of its accumulating shocks remains in the spread. A short flat stretch can occur even for a series with a unit root. The coefficient 1.5 cancels the common trend at all dates.'
    ]],
    ['Trace a monetary-policy surprise', [
      'Suppose the bank sometimes cuts rates unexpectedly after seeing private evidence that labour demand is weakening. That evidence also predicts higher unemployment a year later. What sign of bias could this introduce in the estimated unemployment response to an unexpected rate increase? Why would a narrow announcement window alone be insufficient?',
      'On those dates the rate surprise is negative while the omitted labour-market news pushes subsequent unemployment up. Their negative association biases the estimated response to a rate increase downward, holding other sources of bias fixed. A short window can isolate what markets learned at the announcement, but markets can learn about future labour demand and the policy change in the same announcement.'
    ]],
    ['Bound the effect when outcomes go missing', [
      'The city reaches all 20 previously missing people in the offer group. Eight found jobs. The ten missing controls still have unknown outcomes. Update the bounds and state exactly which positive conclusion they support.',
      'The offer group has (60 + 8)/100 = 68% employed. Depending on the ten controls, the control rate lies between 54% and 64%. The realised full-group gap lies between 68 − 64 = 4 and 68 − 54 = 14 percentage points. It is positive for every completion of the missing outcomes in this sample. A claim about statistical significance would also require an assessment of sampling or assignment uncertainty.'
    ]],
    ['Choose the unit when neighbours share', [
      'The shelter now wants to know whether an untreated cat plays more when a room-mate gets the routine. Why is a comparison of rooms where every cat or no cat gets the routine insufficient? Design a lottery that can estimate this spillover.',
      'In an all-or-none room lottery, an untreated cat always has untreated peers. There is no untreated cat exposed to a treated room-mate. Randomise rooms to have either zero cats or exactly one cat offered the routine, then select that one cat at random within each selected room. Compare untreated cats in one-offer rooms with cats in zero-offer rooms. With equal room sizes and no cross-room exposure, assignment generates comparable groups with different exposure to a treated peer.'
    ]],
    ['How many independent assignments?', [
      'Suppose a data merge accidentally copies each of the 1,200 customer rows once. All customers and all branches are represented twice. Predict what happens to the estimated difference in means and explain why the 2,400 rows do not justify a narrower confidence interval.',
      'Duplicating all rows doubles both the sum of waiting times and the number of observations in each arm. The group means and their difference of −2.4 minutes stay the same. There are still 48 branch assignments and 1,200 distinct customers. The duplicate of a customer provides no independent evidence. Remove the copies and use the original branch-clustered uncertainty calculation.'
    ]],
    ['Reweight the effect for a new population', [
      'In the new district the occasional riders still take 8 extra trips, but frequent riders may take anywhere from 0 to 2 extra trips. What range of district-wide average effects is compatible with that information? What minimum effect among frequent riders would achieve a target of 3 extra trips per person?',
      'The occasional riders contribute 0.25 × 8 = 2 trips to the overall average. The frequent riders add between 0.75 × 0 and 0.75 × 2 = 1.5, so the district-wide average lies between 2 and 3.5. To reach 3, their effect must satisfy 2 + 0.75f ≥ 3, or f ≥ 4/3 extra trips per frequent rider.'
    ]],
    ['Compare two active treatment arms', [
      'Each estimated reminder coefficient has an SE of HK$2. Their covariance is 3 HK$². Test whether the two reminders have equal effects using a two-sided 5% cutoff of 2. Why can their covariance be positive even though no subscriber received both reminders?',
      'For text minus email, the estimated contrast is 5 − 8 = −HK$3. Its variance is 2² + 2² − 2 × 3 = 2 HK$². The statistic is −3/√2 ≈ −2.12, whose magnitude exceeds 2. Reject equal effects at 5%. Both coefficients subtract the same estimated mean for the control group, so uncertainty in that mean can move the two comparisons together.'
    ]],
    ['Use a supply shift to read demand', [
      'Suppose the subsidy also pays for posters that raise purchases by 4 kilos per day at every price. Keep the observed price and quantity gaps and assume the publicity effect adds to the price effect. Recover the price slope and explain the direction of the error in the original ratio.',
      'The observed quantity increase of 10 includes 4 kilos from publicity. The lower price accounts for 10 − 4 = 6 kilos. The implied common demand slope is 6/(−2) = −3 kilos per day per HK$1 increase in the price per kilo. Using the full numerator gives −5, making the price response too negative. The posters create a second route from subsidy eligibility to purchases.'
    ]],
    ['Carry a control through two-stage least squares', [
      'In a second sample the first-stage offer coefficient is 0.10 hours with SE 0.05, conditional on the certificate. For this one excluded instrument calculate its first-stage F-statistic. Students point to a high first-stage R² because the certificate strongly predicts hours. Does that establish a strong instrument? Explain the risk for the wage interval.',
      'The offer statistic is 0.10/0.05 = 2, so the F-statistic for the excluded offer is 4. This falls below the usual single-instrument rule of thumb of 10. The certificate may explain much of training while the offer adds little independent variation. The IV estimate divides by that imprecisely estimated first stage. Its sampling distribution can be far from normal, so the usual estimate ± 2 SE interval can have poor coverage.'
    ]]
  ]);

  const extraPractice = new Map([
    ['Did the workshop lower scores?', [
      'Half the students attended. How would the population ATE differ if the other half would gain zero points from attending, or four points?',
      'With an attendee effect of 2, the two population effects are 0.5 × 2 + 0.5 × 0 = 1 and 0.5 × 2 + 0.5 × 4 = 3. The attendee estimate alone permits both answers.'
    ]],
    ['Who would have scored what?', [
      'Could adding an experience indicator to the regression recover the effect from these data?',
      'Here the attendance indicator is exactly the beginner indicator. With an intercept the two groups provide only two fitted means. The training and experience effects cannot be estimated separately.'
    ]],
    ['Which lottery belongs in the test?', [
      'Instead the organiser draws 10 beginners and only 10 experienced students. Which weights should combine the two within-experience effect estimates to target all 60 students?',
      'The population weights are 20/60 and 40/60. Beginners make up half the selected group but only one-third of all students. Weight the beginner and experienced effects by one-third and two-thirds respectively.'
    ]],
    ['Is the return above 5%?', [
      'Express the interval in orders above the fixed break-even requirement. Does its sign support hiring on this criterion?',
      'Subtract six from both endpoints. The interval for gain above the requirement is [−5, −1] orders per day. Every value in the interval falls short of break-even.'
    ]],
    ['Which control belongs in the regression?', [
      'Would the same precision argument justify controlling for the number of classes workers attended after receiving the offer?',
      'The offer can change attendance, and attendance can increase earnings. Conditioning on attendance can remove part of the effect the randomised offer was designed to measure.'
    ]],
    ['Which team gained more from the offer?', [
      'Use the new-minus-returning gap in the no-offer column to explain how the offered-group gap can be negative even when new customers gain more.',
      'Without the offer, the new-member gap is 16 − 24 = −$8. The offer narrows that disadvantage by $6. The gap with the offer is therefore −8 + 6 = −$2.'
    ]],
    ['Can three cats have four coefficients?', [
      'What SE would someone report after dropping the covariance term, and which feature of the comparison explains the error?',
      'They would report √(9 + 16) = 5 minutes. Both coefficients use the same reference group. Their positive covariance reduces uncertainty when one coefficient is subtracted from the other.'
    ]],
    ['What does an invitation identify?', [
      'If a new lottery doubled the coverage first stage, would its effect on visits necessarily double?',
      'Doubling the offer effect requires the same average coverage effect among the people induced to obtain coverage. The new lottery can reach a different group with a different change in emergency-department use.'
    ]],
    ['The invitation now includes a practice sheet', [
      'Suppose the first-stage SE rises to 0.10 with the estimate still 0.20. Which concern is added to the existing exclusion problem?',
      'The new t is 2 and F is 4. The instrument also looks weak by the usual single-instrument rule of thumb. An unstable denominator adds an inference problem to the direct effect of the sheet.'
    ]],
    ['Do two valid instruments have to agree?', [
      'If the objective were predicting wages for new workers instead, how would you compare the models?',
      'Using fits estimated on the same training sample, predict wages for held-out workers and compare prediction errors under a common loss measure. In-sample R² alone cannot settle how well either model will predict new wages.'
    ]],
    ['Which cutoff belongs to this test?', [
      'Could the two prices be cointegrated even if neither market sets the other market’s price? Give an economic mechanism.',
      'Both markets could adjust to the same underlying wholesale freight cost, with temporary local markups. The shared cost can cancel in their spread without a price change in one market causing the change in the other.'
    ]]
  ]);

  for (const step of window.FINAL_TUTORIAL.steps) {
    const prompt = followUps.get(step.title);
    if (prompt) {
      step.written = step.written ? step.written + ' ' + prompt[0] : prompt[0];
      step.solution.push(prompt[1]);
    }
    const extra = extraPractice.get(step.title);
    if (extra && step.extra) {
      step.extra.question += ' ' + extra[0];
      step.extra.solution += ' ' + extra[1];
    }
  }
})();
