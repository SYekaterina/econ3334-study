// L2 quiz questions adapted for individual practice.
window.QUIZZES = {
  q1: {
    title: "Randomised controlled trials",
    summary: "Use the training, worksheet and programme examples from Quiz 1 to practise causal comparisons and statistical decisions.",
    steps: [
      {
        title: "The training effect on attendees",
        body: [
          "Employees choose whether to attend training. Attendees produce 78 units on average. Those same people would have produced 70 units on average without training. Non-attendees produce 66 units on average."
        ],
        question: "Calculate both differences in units. Does the observed difference equal the training effect on attendees?",
        fields: [
          { label: "Training effect on attendees (units)", value: 8 },
          { label: "Observed attendee minus non-attendee gap (units)", value: 12 }
        ],
        hint: "For the first calculation, keep the people fixed and change their training status. For the second, compare the two groups you actually observe.",
        solution: [
          "The training effect on attendees is 78 − 70 = 8 units. The observed difference is 78 − 66 = 12 units. The two are different.",
          "Even without training, the people who chose it would have produced 70 − 66 = 4 more units. This accounts for the rest of the observed gap: 8 + 4 = 12."
        ]
      },
      {
        title: "Two versions of training",
        body: [
          "In a randomised experiment, some employees assigned to training receive a two-hour workshop. Other employees assigned to the same treatment receive a five-minute video."
        ],
        question: "Which assumption is at issue, and why?",
        choices: [
          "No interference, because the activities last different lengths of time.",
          "A well-defined treatment, because the same treatment label covers two different activities.",
          "Random assignment, because the workshop could be more effective than the video."
        ],
        answer: 1,
        hint: "What would you need to know to describe the treatment received by an employee labelled “treated”?",
        solution: [
          "The treatment is not well-defined. A treated employee could receive a workshop or a short video, and these versions could have different effects.",
          "No interference concerns one employee’s treatment affecting another employee’s outcome. The problem here arises even if employees never interact."
        ]
      },
      {
        title: "An exact two-sided p-value",
        body: [
          "Suppose a worksheet affects nobody. Of 20 equally likely assignments, six produce a difference in means at least as large in absolute value as the observed difference."
        ],
        question: "Enter the exact two-sided p-value as a decimal. Using a 5% test, would you reject the null?",
        fields: [{ label: "Two-sided p-value", value: 0.3 }],
        hint: "The six assignments already include extreme differences in both directions.",
        solution: [
          "The p-value is 6/20 = 0.30. Since 0.30 exceeds 0.05, fail to reject the sharp null at 5%.",
          "Six draws already counted both tails. Doubling 0.30 would count those assignments twice."
        ]
      },
      {
        title: "One draw from a fair lottery",
        body: [
          "For a fixed group, the true average treatment effect is 2.40 units. Across all possible random assignments, the mean difference-in-means estimate is also 2.40. The particular assignment you observe gives 0.90."
        ],
        question: "Does observing 0.90 contradict unbiasedness?",
        choices: [
          "Yes. An unbiased estimator must give the true effect for every assignment.",
          "Yes. Any estimate below the true effect establishes downward bias.",
          "No. Unbiasedness concerns the average estimate across assignments."
        ],
        answer: 2,
        hint: "Which number describes a single draw? Which number describes the estimator’s expectation?",
        solution: [
          "No. The expectation over assignments is 2.40, which equals the true effect. Individual draws can produce estimates above or below 2.40.",
          "The error on this draw is 0.90 − 2.40 = −1.50 units. Establishing bias would require a systematic difference in the average over draws."
        ]
      },
      {
        title: "A positive effect and a cost threshold",
        body: [
          "A programme’s estimated effect is 0.28. Its 95% confidence interval is [0.10, 0.46]. Management requires an effect of at least 0.50 to justify the cost."
        ],
        question: "What does the interval say about the sign of the effect and management’s threshold?",
        choices: [
          "There is evidence of a positive effect, and the interval lies entirely below the required gain.",
          "There is evidence of a positive effect, so the programme meets the required gain.",
          "The required gain is outside the interval, so there is no evidence of a positive effect."
        ],
        answer: 0,
        hint: "Compare the lower endpoint with zero. Then compare the upper endpoint with 0.50.",
        solution: [
          "The entire interval is above zero, giving evidence of a positive effect. Even the upper endpoint, 0.46, is below 0.50, so the interval rules out the gain management requires at this confidence level."
        ]
      },
      {
        title: "Changing the significance level",
        body: [
          "A researcher lowers the significance level from 5% to 1%. Keep the design, sample size and true alternative fixed."
        ],
        question: "Which statement correctly defines a Type II error and describes the usual change in its probability?",
        choices: [
          "Rejecting a true null. Its probability increases.",
          "Failing to reject a false null. Its probability usually increases.",
          "Failing to reject a false null. Its probability usually decreases."
        ],
        answer: 1,
        hint: "The set of results that leads to rejection is smaller at 1%. What happens when the null really is false?",
        solution: [
          "A Type II error means failing to reject a false null. The stricter 1% rule requires stronger evidence for rejection. It therefore tends to miss more real effects and reduces power.",
          "For example, a p-value of 0.03 would lead to rejection at 5% and to failure to reject at 1%."
        ]
      }
    ]
  },
  q2: {
    title: "Ordinary least squares",
    summary: "Read fitted values, test a coefficient and trace omitted-variable bias through the six Quiz 2 examples.",
    steps: [
      {
        title: "Reflective roofs at cat shelters",
        body: [
          "Using observational building data, researchers fit daily cooling electricity (kWh) = 40 − 6 × CoolRoof + 2 × FloorArea. CoolRoof is 1 for a reflective roof and 0 otherwise. FloorArea is in hundreds of square metres.",
          "(a) At the same floor area, the model predicts 6 kWh less daily use for a building with a reflective roof. (b) This regression alone proves installing the roof causes a 6 kWh reduction."
        ],
        question: "Which pair is correct?",
        choices: ["(a) True; (b) true", "(a) False; (b) true", "(a) True; (b) false", "(a) False; (b) false"],
        answer: 2,
        hint: "First change only CoolRoof in the fitted equation. Then ask how roofs came to be installed.",
        solution: [
          "(a) True. For example, at FloorArea = 2 the fitted values are 44 kWh without a reflective roof and 38 kWh with one, a 6 kWh difference.",
          "(b) False. Buildings that install reflective roofs may also differ in insulation or other determinants of cooling use. Holding floor area fixed leaves those possibilities open."
        ]
      },
      {
        title: "Training fit on turtle beaches",
        body: [
          "The outcome is the percentage of disoriented hatchlings on each beach. Model A uses an intercept and nearby light brightness. Model B adds distance to the nearest road. Both fit OLS on the same beaches and outcome, which varies across beaches.",
          "(a) A higher unadjusted training R² guarantees more accurate predictions on new beaches. (b) Adding road distance makes unadjusted training R² stay the same or rise, even if prediction on new beaches fails to improve."
        ],
        question: "Which pair is correct?",
        choices: ["(a) True; (b) false", "(a) False; (b) true", "(a) True; (b) true", "(a) False; (b) false"],
        answer: 1,
        hint: "Could Model B reproduce every fitted value from Model A? Consider setting the road-distance coefficient to zero.",
        solution: [
          "(a) False. A new variable can fit chance variation in these beaches. Checking prediction on fresh beaches requires out-of-sample evidence.",
          "(b) True. A zero coefficient on road distance recovers Model A, so the best fit of Model B has residual sum of squares no greater than Model A’s. Total sum of squares stays fixed and positive. Thus unadjusted R² = 1 − RSS/TSS stays the same or rises."
        ]
      },
      {
        title: "Pip’s library deliveries",
        body: [
          "A regression of Pip’s trip time on delivery stops holds route distance fixed. The estimated slope is 6 minutes per additional stop, with robust standard error 2. Test H₀: β = 0 against a two-sided alternative. Use the critical value 2."
        ],
        question: "Enter the signed t-statistic and both endpoints of the approximate 95% confidence interval. Decide whether to reject H₀.",
        fields: [
          { label: "Signed t-statistic", value: 3 },
          { label: "Lower endpoint (minutes per stop)", value: 2 },
          { label: "Upper endpoint (minutes per stop)", value: 10 }
        ],
        hint: "For the test, subtract the hypothesised slope before dividing by its standard error. Centre the interval on the estimated slope.",
        solution: [
          "t = (6 − 0)/2 = 3. The interval is 6 ± 2 × 2, or [2, 10] minutes per additional stop at a fixed route distance.",
          "Reject H₀ at 5%. The absolute t-statistic, 3, exceeds 2. Equivalently, zero lies outside the interval."
        ]
      },
      {
        title: "A reusable-cup discount",
        body: [
          "A campus café studies disposable cups used per 100 drinks. The regression includes a discount indicator and the takeaway-order share. For the discount coefficient, the robust standard error is 2 and the 95% interval is [−10, −2], using critical value 2.",
          "The null in this question is H₀: β = −4, with a two-sided alternative."
        ],
        question: "Recover the coefficient estimate and the signed t-statistic. Would you reject this particular null at 5%?",
        fields: [
          { label: "Estimated coefficient (cups per 100 drinks)", value: -6 },
          { label: "Signed t-statistic for β = −4", value: -1 }
        ],
        hint: "A symmetric confidence interval is centred on its estimate. The benchmark in the numerator is −4.",
        solution: [
          "The estimate is the midpoint, (−10 + (−2))/2 = −6. Then t = (−6 − (−4))/2 = −1.",
          "Fail to reject β = −4: |−1| = 1 is below 2, and −4 lies inside [−10, −2]. The interval does exclude zero, which would answer a different question."
        ]
      },
      {
        title: "Coffee and exam preparation",
        body: [
          "For less-prepared students, the average exam score is 60 − 2 × daily cups of coffee. For well-prepared students it is 80 − 2 × daily cups. Well-prepared students drink more coffee on average.",
          "A researcher regresses scores on coffee and an intercept, omitting preparation."
        ],
        question: "Relative to the within-group slope of −2, what happens to the coffee-only population slope?",
        choices: [
          "It is biased downward because both within-group slopes are negative.",
          "It stays at −2 because the two groups share a slope.",
          "It is biased upward because students who drink more coffee tend to be better prepared, and preparation raises scores at a fixed intake."
        ],
        answer: 2,
        hint: "Trace two relationships: preparation with coffee intake, and preparation with scores at the same intake.",
        solution: [
          "The bias is upward. At the same intake, the well-prepared group scores 20 points higher. That group also drinks more coffee on average. A pooled coffee-only slope attributes some of the group’s score advantage to coffee.",
          "The resulting slope exceeds −2. The information given is insufficient to determine whether the slope itself is negative, zero or positive."
        ]
      },
      {
        title: "Hot days at the campus bakery",
        body: [
          "For daily cinnamon-bun sales, E[Sales | W, H] = β₀ + βW W + βH H. W = 1 on warm days and H = 1 on hot days. Both are zero on cool days.",
          "The bakery wants to know whether average sales on hot and warm days are equal."
        ],
        question: "Which comparison does βH measure, and which null tests the bakery’s question?",
        choices: [
          "Hot minus cool; H₀: βH = βW.",
          "Hot minus warm; H₀: βH = 0.",
          "Hot minus cool; H₀: βH = 0.",
          "Hot minus all other days; H₀: βH = βW."
        ],
        answer: 0,
        hint: "Substitute the indicators for each day type. Write down all three means before subtracting.",
        solution: [
          "Mean sales are β₀ on cool days, β₀ + βW on warm days and β₀ + βH on hot days. Thus βH is the hot-minus-cool gap.",
          "Hot minus warm is (β₀ + βH) − (β₀ + βW) = βH − βW. Equal average sales on hot and warm days therefore gives H₀: βH = βW."
        ]
      }
    ]
  },
  q3: {
    title: "Instrumental variables",
    summary: "Work through measurement error, the Wald ratio, defiers and instrument validity using the six Quiz 3 examples.",
    steps: [
      {
        title: "Noisy foot-traffic counts",
        body: [
          "A café chain models log sales as Y = β₀ + β₁X* + e. True log foot traffic X* is uncorrelated with e. Recorded traffic is X = X* + u, where the measurement error u is uncorrelated with both X* and e.",
          "(a) Increasing Var(u) can make the population OLS slope larger in absolute value than β₁. (b) If Var(u) = Var(X*), the population OLS slope equals β₁/2."
        ],
        question: "Which pair is correct?",
        choices: ["(a) True; (b) true", "(a) False; (b) true", "(a) True; (b) false", "(a) False; (b) false"],
        answer: 1,
        hint: "Use Cov(X,Y)/Var(X). Classical measurement error adds variance to the recorded regressor without adding covariance with sales.",
        solution: [
          "Cov(X,Y) = β₁ Var(X*) and Var(X) = Var(X*) + Var(u). The population slope is β₁ × Var(X*)/[Var(X*) + Var(u)].",
          "(a) False. More noise shrinks the magnitude of the slope toward zero. For a negative true slope, this means it becomes less negative. (b) True. Equal variances make the multiplier one-half."
        ]
      },
      {
        title: "The free workshop ticket",
        body: [
          "A school randomly offers some students a free ticket to a reading workshop. Z records the offer, D attendance and Y the reading score.",
          "(a) Suppose monotonicity holds and the random offer strongly raises attendance. Those facts suffice to interpret the Wald ratio as the attendance effect for compliers. (b) Random assignment identifies the effect of the offer on scores from the offered-minus-unoffered mean difference."
        ],
        question: "Which pair is correct?",
        choices: ["(a) True; (b) false", "(a) True; (b) true", "(a) False; (b) false", "(a) False; (b) true"],
        answer: 3,
        hint: "Could the offer improve scores even for someone whose attendance stays the same?",
        solution: [
          "(a) False. The attendance interpretation also requires exclusion: the offer must affect reading scores only through attendance. A reading exercise sent along with the ticket could break exclusion.",
          "(b) True. The groups differ by a randomly assigned offer, so their population mean score difference identifies its intention-to-treat effect. This effect includes every route by which the offer changes scores."
        ]
      },
      {
        title: "A stop-smoking lottery",
        body: [
          "A clinic allocates places in a stop-smoking programme by lottery. The lottery is a valid instrument for attendance and monotonicity holds. The outcome is smoke-free days per month."
        ],
        table: {
          headers: ["Group", "Share attending", "Mean smoke-free days"],
          rows: [["Winners", "0.6", "14"], ["Losers", "0.2", "10"]]
        },
        question: "Calculate the first stage, reduced form and Wald estimate using winners minus losers. Who does the estimate describe?",
        fields: [
          { label: "First stage (proportion)", value: 0.4 },
          { label: "Reduced form (days per month)", value: 4 },
          { label: "Wald estimate (days per month)", value: 10 }
        ],
        hint: "Divide the score or outcome change by the change in attendance expressed as a proportion.",
        solution: [
          "First stage = 0.6 − 0.2 = 0.4. Reduced form = 14 − 10 = 4 smoke-free days per month. Wald = 4/0.4 = 10 days per month.",
          "Attendance adds an estimated 10 smoke-free days per month on average for patients who attend because they win the lottery."
        ]
      },
      {
        title: "Energy audits with defiers",
        body: [
          "A utility randomly sends audit invitations. The letter affects monthly electricity-bill reductions only through booking the audit. The outcome is measured in tens of dollars. Some households are defiers: they book only when they do not receive a letter."
        ],
        table: {
          headers: ["Household type", "Share", "Mean audit effect"],
          rows: [["Compliers", "0.6", "4"], ["Defiers", "0.1", "9"], ["Always- and never-takers", "0.3", "9"]]
        },
        question: "Calculate the four quantities. For the reduced form, Wald ratio and ATE, use the quiz’s units of tens of dollars.",
        fields: [
          { label: "First stage (proportion)", value: 0.5 },
          { label: "Reduced form", value: 1.5 },
          { label: "Wald ratio", value: 3 },
          { label: "Average treatment effect (ATE)", value: 6 }
        ],
        hint: "With a letter, each complier switches into booking and each defier switches out. For the ATE, give every type its positive population weight.",
        solution: [
          "First stage = 0.6 − 0.1 = 0.5. The letter adds audit effects for compliers and removes them for defiers. The reduced form is 0.6 × 4 − 0.1 × 9 = 1.5. The Wald ratio is 1.5/0.5 = 3.",
          "For the effect of giving everyone an audit, average across all types: ATE = 0.6 × 4 + 0.1 × 9 + 0.3 × 9 = 6. The Wald estimate ($30) differs from both the complier effect ($40) and the ATE ($60) because monotonicity fails."
        ]
      },
      {
        title: "Advertising and local demand",
        body: [
          "A retailer models weekly sales using advertising and local demand. Stronger demand raises sales at any given level of advertising. Stores in stronger-demand areas spend less on advertising. The omitted error in the full model is uncorrelated with advertising and demand.",
          "The chain first regresses sales on advertising alone. Then consider assigning advertising spending to stores at random."
        ],
        question: "How does omitting demand affect the population advertising slope in these two settings?",
        choices: [
          "Downward bias in observational data; random assignment removes the demand-related bias.",
          "Downward bias in both settings because demand continues to affect sales.",
          "Upward bias in observational data; random assignment removes the demand-related bias.",
          "Upward bias in both settings because demand raises sales."
        ],
        answer: 0,
        hint: "Multiply the sign of demand’s effect on sales by the sign of its association with advertising. Which relationship does random assignment change?",
        solution: [
          "In observational data the bias is downward. High-demand stores have higher sales for a given advertising budget and spend less on advertising. Omitting demand therefore pulls the estimated advertising slope down.",
          "Random assignment makes advertising independent of prior demand, removing this source of bias in the population. Demand can still influence sales. A realised sample may still have chance imbalances."
        ]
      },
      {
        title: "Classrooms near the library",
        body: [
          "Students choose classrooms. Those next to the library are more likely to use it regularly by π > 0. They are also more motivated: their mean unobserved reading-score determinant e is higher by δ > 0.",
          "Reading score satisfies Y = α + βD + e, where D indicates regular library use. Classroom location affects Y only through D. Location is used as an instrument for D."
        ],
        question: "Which IV requirement fails? If π doubles while β and δ stay fixed, what factor multiplies the original Wald bias?",
        choices: [
          "Exclusion fails; the bias is multiplied by 1/2.",
          "Independence fails; the bias is multiplied by 2.",
          "Independence fails; the bias is multiplied by 1/2.",
          "Relevance fails; the bias is multiplied by 2."
        ],
        answer: 2,
        hint: "Take differences between the two location groups in Y = α + βD + e, then divide the result by π.",
        solution: [
          "Independence fails. Students select classrooms, and mean motivation differs with location. Relevance holds because π > 0, and the problem rules out a direct effect of location on scores.",
          "The score difference is βπ + δ. Dividing by the first stage π gives Wald = β + δ/π, so its bias is δ/π. Replacing π by 2π halves that bias. The requested factor is 1/2."
        ]
      }
    ]
  }
};
