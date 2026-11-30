window.TUTORIALS.t1.steps.push(
  {
    section: "Additional practice",
    title: "Which cat moved the feeder?",
    body: [
      "A camera records one cat per feeder visit. The table gives each cat’s share of all visits and the chance that the bowl moves during that cat’s visit. You hear the bowl move, but you cannot see the camera."
    ],
    table: {
      headers: ["Cat", "Share of visits", "P(bowl moves | this cat)"],
      rows: [["Mochi", "0.50", "0.10"], ["Nori", "0.30", "0.50"], ["Miso", "0.20", "1.00"]]
    },
    question: "For a randomly chosen visit, find the chance that the bowl moves. Given that it moved, find the chance the visitor was Nori. Enter proportions.",
    fields: [
      { label: "P(bowl moves)", value: 0.40 },
      { label: "P(Nori | bowl moves)", value: 0.375 }
    ],
    hint: "Imagine 200 visits. Work out how many visits each cat makes, and how many of each cat’s visits move the bowl.",
    solution: [
      "Out of 200 visits, expect 100 by Mochi, 60 by Nori and 40 by Miso. The bowl moves on 10 + 30 + 40 = 80 of them. The overall probability is 80/200 = 0.40.",
      "Nori accounts for 30 of those 80 visits, so P(Nori | bowl moves) = 30/80 = 0.375. The 0.50 in Nori’s row has a different denominator: all 60 visits by Nori."
    ]
  },
  {
    section: "Additional practice",
    title: "Measure the change for the same commuter",
    body: [
      "A transport researcher records each commuter’s journey before and after a timetable change. Across commuters, the variance of journey time is 25 before and 16 after, both in minutes squared. The before–after covariance for the same commuter is 16 minutes squared."
    ],
    question: "For one randomly selected commuter, calculate the variance and standard deviation of the change in journey time (after minus before).",
    fields: [
      { label: "Variance of the change (min²)", value: 9 },
      { label: "SD of the change (minutes)", value: 3 }
    ],
    hint: "In Var(A − B), both variances have a positive sign. The covariance enters twice with a negative sign.",
    solution: [
      "Var(after − before) = 16 + 25 − 2 × 16 = 9 min². Taking the square root gives a standard deviation of 3 minutes.",
      "Someone with a long journey before the change often still has a long journey afterwards. Taking the difference cancels part of the variation in commute lengths across people. Treating the two measurements as independent would miss that."
    ]
  },
  {
    section: "Additional practice",
    title: "Estimate variance from a small sample",
    body: [
      "A café samples four weekday orders independently from the same population. Waiting times are 2, 4, 4 and 6 minutes. It uses the usual sample variance to estimate the population variance."
    ],
    question: "Calculate the sample mean and the sample variance. Enter an exact fraction or round the variance to two decimal places.",
    fields: [
      { label: "Sample mean (minutes)", value: 4 },
      { label: "Sample variance (min²)", value: 8 / 3, tolerance: 0.005 }
    ],
    hint: "Subtract the sample mean from each observation and square. Because the mean is estimated from these four orders, divide the sum of squares by n − 1.",
    solution: [
      "The mean is (2 + 4 + 4 + 6)/4 = 4 minutes. The deviations −2, 0, 0 and 2 give a sum of squared deviations of 8. The sample variance is 8/3 ≈ 2.67 min².",
      "The four deviations must add up to zero once you centre them on the sample mean. Only three can vary freely. The n − 1 denominator corrects for using the sample mean in place of the population mean."
    ]
  },
  {
    section: "Additional practice",
    title: "Can an unbiased estimator ignore almost all the data?",
    body: [
      "A firm takes an independent random sample of n workers from a population with positive, finite wage variance σ². Estimator A reports the wage of the first worker sampled. Estimator B reports the average wage of all n workers."
    ],
    question: "As n grows, which statement is correct about estimating the population mean wage?",
    choices: [
      "Only B is unbiased, and both estimators are consistent.",
      "Both are unbiased, and only B is consistent.",
      "Both are unbiased and consistent."
    ],
    answer: 1,
    hint: "A randomly selected worker has the population mean wage in expectation. What changes about estimator A when you add another hundred workers to the sample?",
    solution: [
      "Both estimators have expectation equal to the population mean. A always reports one draw, so its variance stays at σ² and it does not concentrate around the true mean.",
      "B uses every draw. Its variance is σ²/n, which tends to zero. The law of large numbers gives consistency for B."
    ]
  },
  {
    section: "Additional practice",
    title: "What becomes approximately normal?",
    body: [
      "Most customers at a ticket counter wait only a few minutes. A few wait a very long time, giving individual waiting times a strongly right-skewed distribution with finite variance. Imagine independently drawing many large random samples of the same size."
    ],
    question: "Which histogram does the central limit theorem suggest will be approximately bell-shaped once the sample size is sufficiently large?",
    choices: [
      "A histogram of all the individual waits pooled across samples.",
      "A histogram of the individual waits in any one large sample, after subtracting their mean.",
      "A histogram containing one sample mean from each repeated sample."
    ],
    answer: 2,
    hint: "Decide what contributes one observation to each histogram. The theorem concerns the sampling distribution of an average.",
    solution: [
      "Plot one mean from each sample. Under independent sampling with finite variance, these means have an approximately normal distribution centred on the population mean, with standard deviation σ/√n for large n.",
      "Pooling more customers allows you to see the right-skewed individual distribution more clearly. Subtracting a constant shifts that distribution without changing its shape."
    ]
  }
);

window.TUTORIALS.t2.steps.push(
  {
    section: "Additional practice",
    title: "When adding a regressor lowers adjusted R²",
    body: [
      "Two OLS models predict weekly orders on the same 12 observations. Both have an intercept, and the total sum of squares is 110. Model A uses price and has RSS = 66. Model B adds advertising and has RSS = 63.",
      "Use adjusted R² = 1 − [RSS/(n − k − 1)] / [TSS/(n − 1)], where k counts the slopes."
    ],
    question: "Calculate adjusted R² for each model. Which one gives a smaller residual variance estimate after accounting for the number of regressors?",
    fields: [
      { label: "Adjusted R², model A", value: 0.34 },
      { label: "Adjusted R², model B", value: 0.30 }
    ],
    hint: "There are 10 residual degrees of freedom for A and 9 for B. Both models have TSS/(n − 1) = 10.",
    solution: [
      "For A, RSS/10 = 6.6, giving adjusted R² = 1 − 6.6/10 = 0.34. For B, RSS/9 = 7, giving adjusted R² = 0.30. A has the smaller residual variance estimate.",
      "The added regressor lowers RSS by 3, but costs one degree of freedom. Raw training R² rises from 0.400 to about 0.427. Performance on new weeks would require a separate prediction check."
    ]
  },
  {
    section: "Additional practice",
    title: "Decode overlapping education indicators",
    body: [
      "A fitted wage equation is HK$100 + HK$20 × BachelorPlus + HK$15 × MastersPlus per hour. BachelorPlus equals 1 for everyone with at least a bachelor’s degree. MastersPlus equals 1 for everyone with at least a master’s degree. A master’s graduate has both indicators switched on."
    ],
    question: "Find the predicted hourly wage for a master’s graduate and the predicted gap between that graduate and someone with a bachelor’s degree only.",
    fields: [
      { label: "Master’s graduate (HK$/hour)", value: 135 },
      { label: "Master’s minus bachelor’s only (HK$/hour)", value: 15 }
    ],
    hint: "Write down the two indicator values in each group. The comparison between the two graduates changes only one of them.",
    solution: [
      "A master’s graduate has predicted pay 100 + 20 + 15 = HK$135. A bachelor’s-only graduate has 100 + 20 = HK$120. Their fitted gap is HK$15 per hour.",
      "Relative to someone below bachelor’s level, the predicted master’s gap is HK$35. The applicable comparison depends on whether the indicators represent successive qualifications or mutually exclusive groups."
    ]
  },
  {
    section: "Additional practice",
    title: "What happens beyond the observed playtimes?",
    body: [
      "Mochi and Nori’s sessions lasted between 5 and 10 minutes. A student fits two models for activity points as a function of minutes x. The straight line is 24 + 2x. The curve is 22 + 2.6x − 0.04x². Both predict 34 points at 5 minutes and 44 at 10 minutes.",
      "The student wants to predict activity at 20 minutes, a duration neither cat has tried."
    ],
    question: "Compute both predictions at 20 minutes. What do their differences tell you about extending a fitted relationship beyond the data?",
    fields: [
      { label: "Straight-line prediction (points)", value: 64 },
      { label: "Curved prediction (points)", value: 58 }
    ],
    hint: "In the curved model, square 20 before multiplying by 0.04. Think about whether the recorded sessions contain any observations near 20.",
    solution: [
      "The straight line gives 24 + 2 × 20 = 64. The curve gives 22 + 2.6 × 20 − 0.04 × 400 = 58.",
      "The two models agree at both ends of the observed range but differ by six points at 20 minutes. Extrapolation relies on assumptions about the shape outside the observed range. Sessions near 20 minutes would help assess those assumptions."
    ]
  },
  {
    section: "Additional practice",
    title: "Recover the slope after removing district differences",
    body: [
      "A shop chain regresses sales (in hundreds of packs) on an intercept, district indicators and advertising (in hundreds of HK dollars). The table gives each shop’s advertising and sales after subtracting its district mean. There are two shops per district."
    ],
    table: {
      headers: ["District", "Advertising deviation", "Sales deviation"],
      rows: [["North", "−2", "−3"], ["North", "2", "3"], ["South", "−1", "−1"], ["South", "1", "1"]]
    },
    question: "Calculate the sum of the cross-products, the sum of squared advertising deviations and the advertising slope from the full regression.",
    fields: [
      { label: "Sum of cross-products", value: 14 },
      { label: "Sum of squared advertising deviations", value: 10 },
      { label: "Slope", value: 1.4 }
    ],
    hint: "Multiply the two deviations within each row and add. Divide this total by the sum of the four squared advertising deviations.",
    solution: [
      "The cross-products add to 6 + 6 + 1 + 1 = 14. The squared advertising deviations add to 4 + 4 + 1 + 1 = 10. The slope is 14/10 = 1.4, or 140 additional predicted packs per additional HK$100 in advertising.",
      "Subtracting each district mean removes the variation explained by the district indicators. The remaining comparison uses shops in the same district. North contributes more weight because its shops differ more in advertising."
    ]
  },
  {
    section: "Additional practice",
    title: "Does a large residual always mean high leverage?",
    body: [
      "A researcher fits a line relating a cat’s pounce count to playtime, using an intercept and one predictor. Of the 40 sessions, 39 last 8 to 12 minutes. Miso’s 10-minute session has an unusually high pounce count. A 25-minute session from Nori lies exactly on the fitted line."
    ],
    question: "Which observation has high leverage because of its position on the playtime axis?",
    choices: [
      "Miso’s session, because its pounce count is unusually high.",
      "Nori’s session, because its playtime is far from the sample mean.",
      "Both sessions, because a high residual and a high leverage value measure the same thing."
    ],
    answer: 1,
    hint: "Leverage in a simple regression with an intercept depends on how far x is from its sample mean. The residual measures vertical distance from the fitted line.",
    solution: [
      "Nori’s 25-minute playtime is far from the other x values. Its position gives this session high leverage even though its residual is zero. Miso has a large residual at a typical x value.",
      "To change the fitted slope substantially when a point is removed, the point generally needs both leverage and a departure from the line. If the residual is exactly zero and the remaining data still identify a line, dropping that point leaves the OLS fit unchanged."
    ]
  }
);
