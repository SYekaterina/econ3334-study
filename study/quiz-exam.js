(() => {
  'use strict';

  const followups = {
    q1: [
      {
        prompt: 'Half the employees attended. A follow-up study estimates that training would have raised output among the non-attendees by 2 units on average. Calculate the effect of training everyone relative to training nobody. A manager had predicted a 12-unit gain from the original records. Account for the whole gap between that prediction and your calculation.',
        reasoning: [
          'The population gain is ½ × 8 + ½ × 2 = 5 units per employee. Training helped the original attendees more than it would have helped the other employees.',
          'The manager’s 12-unit prediction exceeds 5 by 7. Of those 7 units, 4 come from attendees’ higher output even without training (70 − 66). The other 3 come from applying the attendee effect of 8 to a population with an average effect of 5.'
        ]
      },
      {
        prompt: 'A new trial randomly assigns employees to no training, the video or the workshop. Mean output in the three arms is 60, 64 and 72 units. A planned programme would randomly give three quarters of its participants the video and one quarter the workshop. Estimate the gain per participant relative to no training. Would the same number apply if each manager chose which employees received the workshop? Explain.',
        reasoning: [
          'The estimated gains are 64 − 60 = 4 units for the video and 72 − 60 = 12 for the workshop. Allocating versions randomly in the planned proportions gives an estimated gain of ¾ × 4 + ¼ × 12 = 6 units.',
          'Managers could reserve the workshop for employees who benefit especially strongly from it. Even with the same 3-to-1 mix, the average workshop gain for those employees could differ from 12. The trial’s version-specific averages alone cannot identify that targeted programme’s effect.'
        ]
      },
      {
        prompt: 'Consider a different sharp null: the worksheet raises every pupil’s score by exactly 2 points. A pupil who received it scored 16. A pupil who did not receive it scored 12. What score would each have under the opposite assignment? Explain how to generate the randomisation distribution under this null and why the weaker claim “the average gain is 2” would leave the calculation incomplete.',
        reasoning: [
          'Removing the worksheet changes the first pupil’s 16 to 14. Giving it to the second changes 12 to 14. Applying the same ±2 adjustment to every pupil fills in both potential scores for each.',
          'For each assignment allowed by the original design, select each pupil’s score under that assignment and recompute the difference in means. A restriction on the average permits different individual gains. It leaves the missing score for each pupil unknown, so the same exact enumeration cannot proceed from that restriction alone.'
        ]
      },
      {
        prompt: 'In a second lottery, 4 of 8 employees are trainees and 4 are supervisors. Exactly 4 employees will receive training. Compare drawing 4 names from everyone with drawing 2 names from each occupation. Are the estimates unbiased under both designs? Which design guarantees that exactly half the treatment arm are supervisors? Give a reason to prefer it if occupation strongly predicts output.',
        reasoning: [
          'Each employee has treatment probability ½ in both designs, and both arms have size 4 in every draw. The expected treated mean equals the group-wide mean potential output under training. The analogous argument for controls gives unbiasedness of their difference under both designs.',
          'Drawing within occupations puts exactly 2 supervisors and 2 trainees in each arm. With an unrestricted draw, all four treated employees could be supervisors. Fixing the occupational mix removes this particular source of chance variation when the occupations have different typical outputs.'
        ]
      },
      {
        prompt: 'A second manager sets 0.44 as the minimum worthwhile effect and asks, before seeing the results, whether the programme falls short. Recover the SE from the reported interval using a two-sided critical value of 2. State the directional hypotheses, calculate the signed statistic at the boundary and decide using the one-sided 5% cutoff of −1.6. Reconcile your answer with the published interval.',
        reasoning: [
          'The half-width is (0.46 − 0.10)/2 = 0.18, so the SE is 0.18/2 = 0.09. For the shortfall question, H₀ is effect ≥ 0.44 and H₁ is effect < 0.44. At the null boundary, t = (0.28 − 0.44)/0.09 ≈ −1.78.',
          'Since −1.78 < −1.6, the planned left-tailed test rejects at 5%. The two-sided 95% interval includes 0.44 because its construction puts only 2.5% in the relevant tail. The corresponding one-sided 95% upper bound is 0.28 + 1.6 × 0.09 = 0.424, below 0.44.'
        ]
      },
      {
        prompt: 'A different researcher sees the sign of the estimated effect before choosing a one-sided 5% test. She uses the right tail for a positive estimate and the left tail for a negative one. Under a zero effect, each tail beyond its one-sided cutoff has probability 0.05. Calculate the actual chance she rejects. How should she test if a change in either direction would matter?',
        reasoning: [
          'Her rule rejects for a sufficiently large positive estimate or a sufficiently negative one. Under the null those events are disjoint, so the rejection probability is 0.05 + 0.05 = 0.10.',
          'For a two-directional 5% test, allocate 0.025 to each tail in advance. A pre-specified right-tailed 5% test can instead devote all 0.05 to detecting increases if the research question justifies that direction.'
        ]
      }
    ],
    q2: [
      {
        prompt: 'Suppose reflective-roof buildings also tend to have newer insulation, which reduces cooling use at any fixed roof type and floor area. Predict the direction of the bias from omitting insulation. Now consider adding indoor temperature measured after installation: a roof can lower temperature and thereby reduce electricity use. What would controlling for temperature do to the intended total-effect comparison?',
        reasoning: [
          'Within an area category, reflective roofs are associated with better insulation, and better insulation lowers electricity use. Their product is negative, so the fitted roof coefficient attributes some insulation savings to the roof. With insulation as the only omitted confounder, −6 is too negative for the causal effect.',
          'Post-installation temperature lies on a pathway from roof to electricity use. Holding it fixed removes the savings along that pathway. The resulting coefficient would require additional assumptions even to have a direct-effect interpretation.'
        ]
      },
      {
        prompt: 'On these beaches the total sum of squares is 200. Model A has RSS 80 and Model B has RSS 60. Calculate both training R² values. On the same ten new beaches their sums of squared prediction errors are 90 and 100 respectively. Which model would you choose for prediction on this evidence? Does either comparison establish that moving a road changes hatchling outcomes?',
        reasoning: [
          'R² is 1 − RSS/TSS, so A gives 1 − 80/200 = 0.60 and B gives 1 − 60/200 = 0.70. B explains another 10 percentage points of the outcome’s training variation.',
          'On the new beaches, mean squared prediction error is 90/10 = 9 for A and 100/10 = 10 for B. This check favours A for prediction, subject to sampling variation. Both calculations concern closeness of fitted or predicted outcomes; road distance could also reflect other features of the coast that affect hatchlings. Causal identification needs evidence about how road distance varies.'
        ]
      },
      {
        prompt: 'A timetable allows 3 minutes per additional stop. The analyst wanted to know in advance whether this allowance was too short. State H₀ and H₁ for the stop slope, calculate the signed statistic and use the one-sided 5% cutoff 1.6. Compare this finding with the original test against zero. What role does holding route distance fixed play?',
        reasoning: [
          'For a possible overrun, H₀: β ≤ 3 and H₁: β > 3. At the boundary t = (6 − 3)/2 = 1.5, below 1.6. The one-sided lower bound 6 − 1.6 × 2 = 2.8 also lies below 3. The evidence leaves the adequacy of the allowance open.',
          'The original test had t = 3 against zero and rejected. Three minutes is closer to the estimate than zero, so exceeding zero is easier to establish. The coefficient compares routes covering the same distance, which separates differences in stops from differences in kilometres travelled.'
        ]
      },
      {
        prompt: 'The café estimates the discount effect separately for sit-down and takeaway drinks using a discount indicator, a takeaway indicator and their interaction. The discount coefficient is −3 and the interaction is −4, in cups per 100 drinks. Find the discount effect in each group and state the null for equal effects. Would the interaction estimate by itself establish that the effects differ at 5%?',
        reasoning: [
          'With the takeaway indicator at zero, changing the discount changes predicted cup use by −3. For takeaway drinks the same change adds the interaction, giving −3 + (−4) = −7 cups per 100 drinks. The estimated reduction is 4 cups larger for takeaway drinks.',
          'Equal effects imply H₀: βinteraction = 0. Testing it requires the interaction coefficient’s SE or an equivalent confidence interval. The earlier SE of 2 belongs to a different coefficient in a different specification.'
        ]
      },
      {
        prompt: 'Let P = 1 denote well-prepared students. In a regression of P on cups and an intercept, the slope is 0.15 per cup. Use the group equations to calculate the population coffee-only slope. If coffee were then randomly assigned across preparation groups, what slope would you expect in the population? Explain how a change of sign can arise.',
        reasoning: [
          'Write the full conditional mean as 60 − 2 × cups + 20P. The omitted preparation term adds 20 × 0.15 = 3 score points per cup to the coffee-only slope, giving −2 + 3 = +1.',
          'At a fixed preparation level the slope is −2. In the observational data an extra cup is associated with a higher share of well-prepared students, enough to reverse the sign. Random assignment makes the population regression slope of P on cups zero, so the coffee slope becomes −2 if the within-group response stays the same.'
        ]
      },
      {
        prompt: 'Observed mean sales are 30, 40 and 36 buns on cool, warm and hot days. A colleague codes temperature category as 0, 1, 2 and fits a single slope plus an intercept. Could that model reproduce all three cell means? Give the restriction it imposes. Compare with a regression containing three indicators and no intercept, then explain what would happen on adding an intercept to that regression.',
        reasoning: [
          'One slope imposes the same change for cool to warm and warm to hot. The observed changes are 40 − 30 = 10 and 36 − 40 = −4, so no single slope can reproduce all three means.',
          'With three indicators and no intercept, each coefficient is its cell’s mean: 30, 40 and 36. Their hot-minus-warm contrast is −4. Since the indicators sum to one on every day, adding an intercept makes one column an exact linear combination of the others and the four coefficients cannot be determined uniquely.'
        ]
      }
    ],
    q3: [
      {
        prompt: 'Two independent sensors measure the same true log foot traffic with classical additive errors. Each error variance equals the variance of true traffic, and the two errors are uncorrelated with each other. If β₁ = 0.6, what population slope do you obtain using one sensor? What slope do you obtain when the regressor is the average of the two sensor readings? Explain why the second is still attenuated.',
        reasoning: [
          'Write V = Var(X*). One sensor has reliability V/(V + V) = ½, so its slope is 0.6 × ½ = 0.3. The averaged reading is X* + (u₁ + u₂)/2. Its error variance is (V + V)/4 = V/2.',
          'The new reliability is V/(V + V/2) = ⅔, so the slope becomes 0.6 × ⅔ = 0.4. Averaging reduces noise, but the remaining error variance still inflates the denominator in the OLS slope.'
        ]
      },
      {
        prompt: 'Suppose the ticket raises attendance by 0.30 and the average score by 3 points. Everyone offered a ticket also receives a sheet that independently raises their score by 1.5 points, whether they attend or not. Assume this direct gain is known and additive, and the remaining IV assumptions hold for attendance. Calculate the usual Wald ratio and the implied attendance effect for compliers. What effect does random assignment identify without knowing the sheet’s gain?',
        reasoning: [
          'The unadjusted ratio is 3/0.30 = 10 points. Of the 3-point offer effect, 1.5 points come directly from the sheet. The rest comes through attendance, so 0.30 × complier attendance effect = 3 − 1.5. The implied complier effect is 5 score points.',
          'Random assignment identifies the 3-point effect of offering the entire package. Without knowing the size of the direct sheet gain, the offer comparison alone cannot split those 3 points into its two channels.'
        ]
      },
      {
        prompt: 'Infer the always-taker, complier and never-taker shares from the clinic table. A separate valid bus-pass lottery raises attendance by 0.20 and mean smoke-free days by 1.20. Ignoring sampling variation, could its Wald estimate differ from the first lottery’s even if both instruments are valid and monotonic? Can you recover the effect for never-takers under the original lottery?',
        reasoning: [
          'With no defiers, those attending after losing are always-takers (0.20). The additional 0.40 attending after winning are compliers. Those absent even after winning are never-takers (1 − 0.60 = 0.40).',
          'The bus-pass ratio is 1.20/0.20 = 6 smoke-free days, compared with 10 for the original lottery. A bus pass may change attendance for patients with transport barriers, whereas a guaranteed place may bring in a different group. Heterogeneous gains can produce these two estimates. The original lottery never changes attendance for its never-takers, so it gives no comparison of their outcomes with and without attending.'
        ]
      },
      {
        prompt: 'Keep the household shares and complier effect in the table fixed, but suppose defiers save 30 tens of dollars per audit and all other effects stay fixed. Calculate the new reduced form and Wald ratio. How can the invitation reduce average bill savings when every household type benefits from taking an audit?',
        reasoning: [
          'The invitation still changes audit booking by 0.6 − 0.1 = 0.5. It adds 0.6 × 4 = 2.4 tens of dollars through the compliers and removes 0.1 × 30 = 3 through the defiers. The reduced form is −0.6 tens of dollars per household. The ratio is −0.6/0.5 = −1.2 tens of dollars, or −12 dollars.',
          'The invitation moves the high-gain defiers out of audits, so their lost savings outweigh the compliers’ gains. Dividing by the net rise in bookings gives defiers a negative weight. That is how the ratio can lie below every type’s positive audit effect.'
        ]
      },
      {
        prompt: 'In a follow-up trial the chain randomly allocates ads. The estimated offer coefficient is 8 extra sales (SE 5) without controls and 6 extra sales (SE 2) after controlling for pre-campaign demand. Construct both approximate 95% intervals using 2. Explain how adjustment can change the estimate and its precision even though both regressions target the same population offer effect.',
        reasoning: [
          'The unadjusted interval is 8 ± 2 × 5 = [−2, 18] sales. The adjusted interval is 6 ± 2 × 2 = [2, 10]. Only the second excludes zero at the stated approximation.',
          'Randomisation makes assignment independent of baseline demand in expectation, while a particular allocation may place more high-demand stores in one arm. Adjustment accounts for that realised imbalance. Baseline demand also predicts sales, so accounting for it can reduce unexplained outcome variation and the SE. The different significance decisions alone do not establish a difference between the two underlying effects.'
        ]
      },
      {
        prompt: 'The location first stage is 0.20 with SE 0.05. Its reduced form is 2 score points, of which 1 point reflects the pre-existing motivation gap. Compute the one-instrument first-stage F, the ordinary Wald ratio and the implied β under the stated model. Which part of this story could be investigated with pre-term reading scores, and what would equal pre-term means leave unresolved?',
        reasoning: [
          'The first-stage t-statistic is 0.20/0.05 = 4, so F = 4² = 16, above the usual single-instrument rule of thumb of 10. The ordinary ratio is 2/0.20 = 10 score points. From 2 = 0.20β + 1, β = 5. A strong first stage still leaves the bias of 1/0.20 = 5 points.',
          'Comparing pre-term reading scores across locations can reveal a pre-existing difference related to motivation. Equal pre-term means leave open differences in unmeasured motivation and provide no direct test of a separate causal pathway from classroom location to later scores.'
        ]
      }
    ]
  };

  for (const [module, questions] of Object.entries(followups)) {
    questions.forEach(({prompt, reasoning}, index) => {
      const step = window.QUIZZES[module].steps[index];
      step.written = prompt;
      step.solution.push(...reasoning);
    });
  }
})();
