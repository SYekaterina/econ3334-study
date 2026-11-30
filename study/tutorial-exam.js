(() => {
  'use strict';

  // Each extension keeps the original calculation and uses its result in a new decision.
  const probability = {
    'Read a joint probability table': [
      'A manager sees two contracts in a randomly chosen employee’s record and claims there is still a 50% chance the employee trained. Calculate the relevant conditional probability. Use a cell in the table to test the independence assumption behind the claim.',
      'Of the employees with two contracts, 0.20/0.25 = 0.80 trained. Independence would require P(X = 1, Y = 2) = 0.50 × 0.25 = 0.125. The observed joint probability is 0.20, so seeing two contracts changes the probability of training.'
    ],
    'Condition on training': [
      'Suppose that without training the employees who trained would have averaged 0.90 contracts. Break the observed group difference into the effect on trainees and a selection component. Which term would be missing from ordinary employment records?',
      'The observed gap is 1.20 − 0.70 = 0.50 contracts. The effect on trainees is 1.20 − 0.90 = 0.30. Their baseline advantage is 0.90 − 0.70 = 0.20. The two sum to 0.50. The 0.90 is a counterfactual mean: the records show how the trainees performed with training, so both parts of the decomposition need information beyond the observed group means.'
    ],
    'Calculate variance and covariance': [
      'Fit a population regression of contracts on an intercept and training status using slope = Cov(X,Y)/Var(X). Recover both coefficients. A colleague says the slope proves that each trainee gained half a contract. Evaluate that interpretation.',
      'For binary training, Var(X) = 0.5 × 0.5 = 0.25. The slope is 0.125/0.25 = 0.50, and the intercept is 0.95 − 0.50 × 0.50 = 0.70. The slope is a difference between group means. Selection into training could create a difference even without a treatment effect. Even in a randomised study, an average effect could conceal different individual gains.'
    ],
    'Change the scale of a variable': [
      'Suppose the fitted slope of Y on X is 0.50 with SE 0.10. An analyst tests whether this slope exceeds 0.30. Write the equivalent alternative for the slope of V on W and compute both signed test statistics. Should the decision change?',
      'Since V = 5 − 4Y and W = 3 + 2X, the new slope is −4/2 times the old slope. Its estimate is −1.00 and its SE is 0.20. The equivalent alternative is a slope below −0.60. The old statistic is (0.50 − 0.30)/0.10 = 2. The new statistic is (−1.00 + 0.60)/0.20 = −2. The direction of the test reverses along with the statistic, so both tests give the same p-value.'
    ],
    'Can zero correlation hide dependence?': [
      'An analyst fits Y on an intercept and X. Work out the population line and its conditional mean error at X = 0. Which extra regressor would let the fitted model predict Y exactly?',
      'The slope is zero because Cov(X,Y) = 0 and Var(X) > 0. The intercept is E(Y) = 1/2. At X = 0, Y is always zero, so the conditional mean of Y minus its linear prediction is −1/2. Adding X² gives the exact fit Y = X², with intercept and linear slope both zero.'
    ],
    'Separate an estimate from its standard error': [
      'Change the sampling design. The 200 graduates come from 20 independently sampled employers, with 10 graduates per employer. Suppose all 10 at a given employer earn exactly its starting salary, and the SD across employers is HK$4,200. Estimate the SE for this design. Explain what the calculation using 200 independent salaries misses.',
      'With equal numbers from every employer, the overall mean is the mean of 20 independent employer salaries. Its SE is 4,200/√20 ≈ HK$939. Ten identical salaries from one employer give the same information about its starting salary as one observation. Treating them as independent gives about HK$297 and understates uncertainty.'
    ],
    'Test the salary benchmark': [
      'Before collecting the sample, suppose the office had asked specifically whether the population mean was below HK$25,000. State H₀ and H₁ and use a one-sided 5% critical value of 1.645. Explain why changing to that test after seeing the data would be a problem.',
      'H₀: μ ≥ HK$25,000 and H₁: μ < HK$25,000. At the null boundary, t ≈ −1.68. It falls below −1.645, so the planned left-tailed test rejects. The two-sided 5% test allows only 2.5% in the left tail and fails to reject. Choosing the favourable tail after seeing the sign would allow a rejection in either direction while using a one-tail cutoff.'
    ],
    'Compare two independently assigned groups': [
      'Suppose the rows describe assignment to a page, but only 75% assigned the new page actually saw it, compared with 15% assigned the existing page. Using the difference in mean minutes, calculate the effect of seeing the new page for visitors whose exposure changed with assignment. State what must hold for that interpretation.',
      'The difference by assignment is the ITT, 0.90 minutes. The first stage is 0.75 − 0.15 = 0.60, so the Wald estimate is 0.90/0.60 = 1.50 minutes. With random assignment, exclusion (assignment affects duration only through the page seen), no defiers and no spillovers, this estimates the average effect for visitors who see the new page only when assigned to it.'
    ],
    'Treat an enrolment proportion as a mean': [
      'Suppose these 800 answers instead came from 1,000 students invited to respond, with 200 giving no answer. Give the smallest and largest possible share among all invitees who would take the elective. Can the respondents’ standard error settle whether more than 40% of invitees would enrol?',
      'At one extreme, all 200 missing answers are no: 344/1,000 = 0.344. At the other extreme, all are yes: 544/1,000 = 0.544. The range includes 40%. The respondents’ SE quantifies sampling variation under the stated sampling assumptions. It cannot establish how nonrespondents would answer if responding depends on interest in the course.'
    ],
    'Which cat moved the feeder?': [
      'A motion sensor records every bowl movement by Mochi or Nori, but only half the movements by Miso. It never records a false alarm. Given a sensor alert, what is the probability the visitor was Nori? Explain why the answer differs from conditioning on an actual movement.',
      'The probabilities of an alert from Mochi, Nori and Miso are respectively 0.50 × 0.10 = 0.05, 0.30 × 0.50 = 0.15, and 0.20 × 1 × 0.50 = 0.10. Nori’s share of alerts is 0.15/(0.05 + 0.15 + 0.10) = 0.50. Its share of actual movements was 0.375. The sensor misses movements by another cat, so Nori is overrepresented among recorded alerts.'
    ],
    'Measure the change for the same commuter': [
      'For 36 independently sampled commuters, suppose the average after-minus-before change is −1.2 minutes and the SD of individual changes is 3. Form a 95% interval using 2 SEs. During the same weeks, an unaffected comparison route became 0.7 minutes faster. What estimate would subtracting that change produce, and under what assumption is it causal?',
      'The paired SE is 3/√36 = 0.5 minute, giving −1.2 ± 2 × 0.5 = [−2.2, −0.2] minutes for the mean change on the affected route. Subtracting the comparison change gives −1.2 − (−0.7) = −0.5 minute. Interpreting the latter as a timetable effect requires the affected route to have followed the same mean change without the timetable reform. The first interval covers uncertainty in the paired change alone.'
    ],
    'Estimate variance from a small sample': [
      'Suppose individual waiting times are normally distributed. Test H₀: μ = 6 against H₁: μ ≠ 6 using the four orders. The two-sided 5% critical value with three degrees of freedom is 3.182. Why would using a cutoff of 2 lead to a different decision?',
      'The estimated SE is √[(8/3)/4] = √(2/3) ≈ 0.816 minute. The statistic is (4 − 6)/0.816 ≈ −2.45. Its magnitude is below 3.182, so the t test fails to reject. The cutoff of 2 would reject. Estimating the unknown population variance from only four orders gives a heavier-tailed reference distribution.'
    ],
    'Can an unbiased estimator ignore almost all the data?': [
      'For n ≥ 2, estimator C gives half the weight to the first worker and divides the remaining half equally among all other workers. Is C unbiased? Find its variance and use its limiting form to judge consistency.',
      'The weights sum to one, so E(C) = μ. The first wage and the mean of the other n − 1 wages are independent, giving Var(C) = σ²/4 + σ²/[4(n − 1)]. The second group’s mean converges to μ, so C converges to (X₁ + μ)/2. The first worker retains half the weight. For a wage distribution with positive variance, that limit still varies with the first draw, and C is inconsistent for μ.'
    ],
    'What becomes approximately normal?': [
      'A survey samples n customers from just one randomly chosen day. Each wait equals μ + A + εᵢ, where A is a common mean-zero day shock with variance 4 and the independent customer shocks have mean zero and variance 9. The two types of shocks are independent. Find the variance of the daily sample mean. Would increasing n alone make it concentrate on μ?',
      'The sample mean is μ + A + the average customer shock. Its variance is 4 + 9/n. Customers share the same day shock, so only the customer-specific variation averages away. As n grows, the mean approaches μ + A for the sampled day. Estimating μ precisely requires observing many independently sampled days.'
    ]
  };

  const regression = {
    'Two kinds of prediction error': [
      'A colleague says that because the line is the population least-squares line with an intercept, its mean error must be zero among cats with three sessions. Calculate that conditional mean error. How can your answer coexist with the least-squares conditions?',
      'At three sessions, E(Y | X = 3) = 16 and the line predicts 14, so the conditional mean error is +2 points. A population least-squares line with an intercept satisfies E(u) = 0 and E(Xu) = 0 across the full population. These equations allow prediction errors to average above zero at one value of X and below zero elsewhere. A correctly specified conditional mean would instead give mean error zero at each X.'
    ],
    'Choose the line with smaller squared errors': [
      'A separate instrumental-variables analysis produces the line Ŷ = 2 + 1.5X. Calculate its RSS on these three cats. A researcher uses the larger RSS to dismiss the proposed instrument. Does RSS address that criticism? Name one fact about the instrument that would matter.',
      'At X = 1, 2 and 3 the IV predictions are 3.5, 5 and 6.5. The RSS is (−0.5)² + (−1)² + 1.5² = 3.5. OLS chooses coefficients to minimise RSS, so an IV line can fit the observations less closely even with a valid instrument. Evidence that the instrument changes playtime would address relevance. An argument that it affects pounces only through playtime would address exclusion.'
    ],
    'Translate an advertising coefficient': [
      'Suppose the SEs of the TV and radio coefficients are 0.03 and 0.04, with covariance 0.00045. Test whether moving $1,000 from TV to radio changes predicted sales. Use a two-sided cutoff of 2. Why do the two separate SEs alone give too little information?',
      'The change in thousands of packs is 0.18853 − 0.04576 = 0.14277. For the difference of the estimates, SE = √(0.04² + 0.03² − 2 × 0.00045) = 0.04. Testing H₀: βradio − βTV = 0 gives t = 0.14277/0.04 ≈ 3.57, hence rejection. The covariance enters because both slope estimates come from the same regression. This is an adjusted sales prediction for a budget reallocation.'
    ],
    'Why the coffee slope changes': [
      'An analyst replaces baseline preparation with hours studied after drinking coffee. Suppose coffee helps some students study longer, and studying improves scores. Would controlling for the later hours recover the total effect of coffee? Explain why the timing changes the answer.',
      'Baseline preparation can be a common cause of coffee consumption and exam scores. Later study hours can instead lie on the route from coffee to scores. Holding these hours fixed removes the part of coffee’s effect that operates through extra studying. Comparing students with the same later hours can also introduce selection if unobserved motivation affects both hours and scores. A smaller adjusted slope alone cannot establish a total causal effect.'
    ],
    'Use the benchmark in the t-statistic': [
      'Before seeing the data, a trainer specified a minimum worthwhile slope of 0.13. Write the hypotheses for evidence that the slope exceeds this minimum. Compare the one-sided and two-sided decisions at 5% using critical values 1.6 and 2.',
      'Use H₀: β ≤ 0.13 and H₁: β > 0.13. At the boundary, t = (0.20 − 0.13)/0.04 = 1.75. This exceeds 1.6, so the planned right-tailed test rejects. A two-sided test of β = 0.13 fails to reject because 1.75 < 2. Concentrating the rejection probability in one tail changes which departures the test can detect.'
    ],
    'Compare groups using a reference': [
      'Another researcher replaces both indicators with one number: 0 for Mochi, 1 for Nori and 2 for Miso. What restriction does this put on the unrestricted coefficient estimates? Does the fitted line happen to match all three means here? Repeat the comparison if Nori’s mean rises to 62 and the other means stay fixed.',
      'The single score forces adjacent mean differences to be equal. With Mochi as reference this means βMiso = 2βNori. The original means 40, 55 and 70 have equal gaps of 15, so the score fits them. With Nori at 62 the gaps are 22 and 8. A single intercept and slope cannot reproduce both. The unrestricted indicators allow either pattern.'
    ],
    'Read the shape left in the residuals': [
      'Suppose adding playtime squared gives a coefficient of 0.040 with robust SE 0.015. Test whether the quadratic term adds curvature, using a two-sided cutoff of 2. Could switching the original straight line to robust SEs have produced the same change in fitted values?',
      'For H₀: βsquared = 0, t = 0.040/0.015 ≈ 2.67, so the extended model gives evidence of curvature. Its marginal fitted slope changes with playtime. Recalculating only the straight line’s SEs leaves its slope, intercept, fitted values and residual pattern unchanged. A robust SE changes uncertainty about that line’s coefficients.'
    ],
    'Find the gap when slopes differ': [
      'Compare the toy gap at five and ten minutes. Which coefficient restriction tests whether the gap changes with duration? Suppose the toy was randomised but students chose how long to play after seeing the toy. Can a comparison restricted to five-minute sessions automatically be read as a causal toy effect?',
      'The gap rises from 6 + 0.4 × 5 = 8 to 6 + 0.4 × 10 = 10 points. Test H₀: βinteraction = 0 for a constant gap. The toy was randomised before playtime was chosen. If enthusiasm affects both duration and activity, the cats that stop at five minutes with each toy can differ in enthusiasm. Randomisation alone cannot identify a causal effect in that selected comparison.'
    ],
    'Test one restriction or two': [
      'In a second sample the two slopes are each estimated at 0.06, each with SE 0.04, and their estimation errors have correlation −0.5. Test each slope against zero and then test their sum against zero using a two-sided cutoff of 2. What can you conclude about the effect of raising both budgets together?',
      'Each individual t equals 0.06/0.04 = 1.5 and fails to reject. The covariance is −0.5 × 0.04 × 0.04 = −0.0008. The variance of the sum is 0.0016 + 0.0016 − 0.0016 = 0.0016, so its SE is 0.04. The sum gives t = 0.12/0.04 = 3, evidence that the combined predicted change differs from zero. This result alone cannot establish that each individual slope is positive.'
    ],
    'Derive the OLS coefficients': [
      'Suppose the school adds a preparation score z to these three rows, but z = 2x for every student. Which combination of the two slopes can the data identify? Give two different slope pairs that achieve the same fitted scores and explain why adding more students with z = 2x would leave the problem unresolved.',
      'The fitted equation becomes b₀ + (b₁ + 2b₂)x. The data identify b₁ + 2b₂ = 2.5 with b₀ = 0. For example, (b₁,b₂) = (2.5,0) and (0.5,1) give the same prediction for every x and therefore the same RSS. If z always equals 2x, no observation varies x while holding z fixed. Additional rows with that same relationship cannot separate the two coefficients.'
    ],
    'When adding a regressor lowers adjusted R²': [
      'Use the conventional homoskedastic F test for adding advertising. Compute F = [(RSSrestricted − RSSfull)/1] / [RSSfull/(n − 3)] and compare with the supplied 5% critical value of 5.12. Why can training R² rise even when the test fails to reject?',
      'F = (66 − 63)/(63/9) = 3/7 ≈ 0.43. With 1 and 9 degrees of freedom, this falls below 5.12, so the data give insufficient evidence against a zero advertising slope conditional on price. In the expanded model OLS could set the new coefficient to zero and reproduce the old fit. Minimising over more possible fits therefore cannot raise training RSS. A small improvement alone is weak evidence of a population relationship.'
    ],
    'Decode overlapping education indicators': [
      'Replace the two overlapping indicators with mutually exclusive indicators for bachelor’s only and master’s or higher, keeping the same reference group below bachelor’s level. Recover the new coefficients. In each coding, write the restriction that the second qualification adds the same amount to hourly pay as the first.',
      'The fitted group means in HK dollars are 100, 120 and 135. With mutually exclusive indicators the coefficients relative to the reference group are 20 and 35. In the original cumulative coding, equal increments means βBachelorPlus = βMastersPlus. In the new coding, if the two coefficients are γB and γM, equal increments means γB = γM − γB, or γM = 2γB. Here the fitted increments are 20 and 15.'
    ],
    'What happens beyond the observed playtimes?': [
      'Suppose playtimes between 5 and 10 minutes were randomly assigned. A teammate says randomisation makes the line’s prediction at 20 minutes causal and precise. Use the two candidate curves to evaluate this claim and propose an assignment that would identify a 20-versus-10-minute effect.',
      'The fitted change from 10 to 20 is 64 − 44 = 20 points under the line and 58 − 44 = 14 under the quadratic. Randomisation over 5–10 minutes balances confounders for assigned durations in that range. It supplies no observations at 20 to distinguish the extensions. To learn the effect directly, assign comparable cats at random to 10 or 20 minutes, measure activity the same way in both arms and compare the means.'
    ],
    'Recover the slope after removing district differences': [
      'Calculate the advertising slope separately for each district. If the chain wants to give both districts equal weight, what is the average of these slopes? Explain why it differs from the common-slope OLS estimate and identify the weights OLS uses here.',
      'North’s slope is (6 + 6)/(4 + 4) = 1.5. South’s slope is (1 + 1)/(1 + 1) = 1.0. Equal district weights give (1.5 + 1.0)/2 = 1.25. In the pooled within-district regression the weights are each district’s share of the within-district sum of squares of advertising: 8/10 and 2/10. Thus 0.8 × 1.5 + 0.2 × 1.0 = 1.4. Wider spending differences give North greater weight even though both districts have two shops.'
    ],
    'Does a large residual always mean high leverage?': [
      'Suppose mean playtime is 10 minutes and Σ(xᵢ − x̄)² = 300. A recording correction increases one pounce count by 4 without changing any playtimes. Use the OLS slope formula to compare the change in slope when the correction is to Miso at 10 minutes and when it is to Nori at 25 minutes.',
      'Changing one outcome by 4 changes the slope numerator by 4(xᵢ − x̄): the terms from the change in the overall mean outcome cancel because Σ(xᵢ − x̄) = 0. The denominator stays at 300. Miso’s correction changes the slope by zero. Nori’s correction raises it by 4(25 − 10)/300 = 0.20 pounces per minute. A point can be highly sensitive to an outcome correction even when its original residual is zero.'
    ]
  };

  const extraApplications = {
    'Read a joint probability table': [
      'Now sample exactly 120 trained and 80 untrained employees, drawing randomly within each group. How many trained employees with one contract would you expect in this sample, and why does the calculation change?',
      'The conditional share with one contract among trainees is 0.20/0.50 = 0.40. The expected count is now 120 × 0.40 = 48. Fixing the numbers in each training group changes the sample weights, while the within-group probabilities stay the same.'
    ],
    'Condition on training': [
      'Suppose the manager trained every senior salesperson and no junior salesperson. Would adding a seniority indicator to the regression separate the effects of training and seniority in this sample?',
      'Training and seniority take exactly the same value for every employee. There are no untreated seniors or trained juniors to supply a within-seniority comparison. Adding both indicators leaves their separate coefficients unidentified.'
    ],
    'Calculate variance and covariance': [
      'An accountant adds independent reporting noise to the contract counts. The noise has mean zero and variance 0.4525. Calculate the new correlation with training and explain which part of the correlation formula changes.',
      'Independence makes the noise covariance with training and with actual contracts zero. The new variance of the reported count is 0.5475 + 0.4525 = 1, and its covariance with training stays at 0.125. The correlation drops to 0.125/√(0.25 × 1) = 0.25 because the reported count has a larger SD.'
    ],
    'Change the scale of a variable': [
      'Using the original contract distribution, calculate P(−1 ≤ Z ≤ 1). Compare it with the approximately 68% coverage of this range for a standard normal variable.',
      'The range corresponds to Y between 0.95 − √0.5475 and 0.95 + √0.5475, or roughly 0.21 to 1.69 contracts. Only Y = 1 falls inside. Its probability is 0.45, showing directly that standardisation preserves the original distribution’s discrete shape.'
    ],
    'Can zero correlation hide dependence?': [
      'Now reverse the conditioning. Compare E(X | Y = 0) and E(X | Y = 1). Does your answer establish that X and Y are independent?',
      'Y = 0 implies X = 0. Given Y = 1, X takes −1 and +1 with equal probability. Both conditional means are zero, equal to E(X). Yet the conditional distributions differ: knowing Y = 0 pins X down exactly. Mean independence in this direction can coexist with dependence.'
    ],
    'Separate an estimate from its standard error': [
      'Suppose the larger sample is drawn entirely from a register that excludes unemployed graduates, while the target is mean monthly earnings across all graduates, counting unemployment as zero. Explain what a smaller SE would tell the careers office.',
      'A large random sample from the register can estimate mean earnings among covered graduates more precisely. It still omits the zero earnings of unemployed graduates. Reducing sampling variation within the register cannot remove that difference between the covered population and the target.'
    ],
    'Test the salary benchmark': [
      'Two independent offices each draw a sample from the same population and use a procedure with exact 95% coverage. Before seeing the samples, what is the probability both intervals cover the mean? Why does independence matter?',
      'Both procedures must succeed, so independence gives 0.95 × 0.95 = 0.9025. If the offices reused exactly the same sample and procedure, their intervals would coincide and the probability both cover would instead be 0.95.'
    ],
    'Compare two independently assigned groups': [
      'In a second run, 360 recorded new-page visitors average 12.4 minutes. An audit confirms the 40 missing new-page visitors all spent zero minutes. The existing-page mean is still 11.5 with complete records. Recover the difference for all assigned visitors. Does the sign agree with the recorded-only comparison?',
      'The complete new-page mean is (360 × 12.4 + 40 × 0)/400 = 11.16 minutes. New minus existing is 11.16 − 11.5 = −0.34 minute. Selectively omitting short visits turns this negative difference into the positive recorded-only difference of 0.90.'
    ],
    'Treat an enrolment proportion as a mean': [
      'Suppose the preregistered question was whether interest exceeds 40%. Using the supplied two-sided p-value and a symmetric normal reference distribution, obtain the upper-tail p-value and the 5% decision.',
      'The sample estimate 0.43 lies above 0.40, in the direction of the alternative. The upper-tail p-value is approximately 0.087/2 = 0.0435, giving rejection at 5%. Halving would be inappropriate for an upper-tail test if the estimate had fallen below 0.40, since the relevant upper tail would then exceed one-half.'
    ],
    'Two kinds of prediction error': [
      'Among all cats with three sessions, which prediction has smaller expected squared error, and by how much? The conditional mean is 16, the line predicts 14, and the conditional variance is unknown.',
      'Write Y − 14 = (Y − 16) + 2. At three sessions, E(Y − 16 | X = 3) = 0, so the cross-term averages to zero. Using 14 therefore adds 2² = 4 squared activity points to the expected squared error, whatever the conditional variance.'
    ],
    'Choose the line with smaller squared errors': [
      'Remove the middle cat, whose residual under OLS is −1. Refit the line to the two remaining points. Why can the intercept move while the slope stays unchanged?',
      'The remaining points are (1,3) and (3,8). Their line has slope (8 − 3)/(3 − 1) = 2.5 and intercept 3 − 2.5 = 0.5. The removed point was at the original mean x = 2, so it contributed zero to both centred slope sums and removing it leaves mean x at 2. Its outcome did affect mean y, which determines the intercept.'
    ],
    'Translate an advertising coefficient': [
      'Suppose every market spends exactly $10,000 in total on TV and radio, and other budgets are fixed. With an intercept, could a new sample like this separately identify both advertising slopes? Which budget comparison could it still identify?',
      'In thousands of dollars, Radio = 10 − TV. Substituting gives a constant plus (βTV − βRadio) × TV. Variation in the split identifies the TV-for-radio contrast. Every TV increase is paired with a radio decrease, so this design has no variation to estimate the two separate slopes.'
    ],
    'Why the coffee slope changes': [
      'Suppose an extra preparation unit raises scores by 4 points, the within-preparation coffee slope is 2, and the regression of preparation on cups has slope −0.75. Predict the slope when preparation is omitted. Can it change sign?',
      'The omitted component is 4 × (−0.75) = −3 points per cup. Adding it to 2 gives a pooled slope of −1. Coffee consumption marks lower preparation in this example, and the associated score disadvantage exceeds the positive within-preparation slope.'
    ],
    'Use the benchmark in the t-statistic': [
      'With the doubled SE, compare tests of β = 0 and β = 0.12 using a two-sided cutoff of 2. Explain how the same sample could support a positive slope but leave its distance from 0.12 uncertain.',
      'The statistic for zero is 0.20/0.08 = 2.5 and rejects. The statistic for 0.12 is (0.20 − 0.12)/0.08 = 1 and fails to reject. The interval [0.04, 0.36] lies entirely above zero while including 0.12.'
    ],
    'Compare groups using a reference': [
      'Remove the intercept and retain all three indicators. Give the three estimated coefficients and write a restriction that tests whether Nori’s and Miso’s mean playtimes are equal.',
      'Each indicator selects an entire group mean. In Mochi, Nori, Miso order, the estimates are 40, 55 and 70 minutes. The restriction is γNori − γMiso = 0, estimated at 55 − 70 = −15 minutes. Testing either individual coefficient against zero would address a different group comparison.'
    ],
    'Read the shape left in the residuals': [
      'With independent sessions and a correctly specified linear mean, suppose the slope is 0.12, its conventional SE is 0.04 and its robust SE is 0.08. Compare the two-sided 5% decisions for β = 0 using cutoff 2. Which inference would you report for the fan-shaped spread?',
      'The conventional statistic is 3, but the robust statistic is 1.5. For the fan-shaped spread, report the robust inference: the data give insufficient evidence against zero at 5%. The estimate remains 0.12 under both calculations.'
    ],
    'Find the gap when slopes differ': [
      'Let Q = Z − 10 measure minutes beyond ten. Rewrite the full model using Q, D and QD. Which new coefficient now gives the ten-minute gap?',
      'Substituting Z = Q + 10 gives 26 + 0.8Q + 10D + 0.4QD. At Q = 0 the fitted wand-minus-ball gap is the coefficient on D, 10 points. Recentering changes the reference duration and preserves all fitted scores.'
    ],
    'Test one restriction or two': [
      'Suppose a new sample gives slopes 0.06 and −0.05 with those SEs and zero covariance. Compare the test of the sum with the test of the first slope against zero. Use a two-sided cutoff of 2.',
      'For the sum, t = (0.06 − 0.05)/√0.0013 ≈ 0.28, so the test fails to reject. For the first slope, t = 0.06/0.02 = 3, so the test rejects. Opposite-signed individual changes may largely cancel when both budgets rise. Failure to reject the sum restriction leaves room for a nonzero combined effect.'
    ],
    'Derive the OLS coefficients': [
      'In another three-person sample, the residual hours after adjusting for preparation are −1, 0 and +1. The corresponding scores are 52, 48 and 60. Find the adjusted hours slope. What further assumption gives this slope a causal interpretation?',
      'Residual hours have mean zero, so the slope numerator is (−1) × 52 + 0 × 48 + 1 × 60 = 8. The denominator is 1 + 0 + 1 = 2, giving 4 score points per hour. A causal interpretation in the stated linear additive model requires the remaining hours variation to be unrelated to other determinants of scores. For example, unmeasured motivation that raises both hours and scores would break that assumption.'
    ]
  };

  for (const [id, extensions] of [['t1', probability], ['t2', regression]]) {
    for (const step of window.TUTORIALS[id].steps) {
      const extension = extensions[step.title];
      if (!extension) continue;
      const [prompt, answer] = extension;
      step.written = step.written ? step.written + ' ' + prompt : prompt;
      step.solution = [...step.solution, answer];
      if (step.extra && extraApplications[step.title]) {
        const [extraPrompt, extraAnswer] = extraApplications[step.title];
        step.extra.question += ' ' + extraPrompt;
        step.extra.solution += ' ' + extraAnswer;
      }
    }
  }
})();
