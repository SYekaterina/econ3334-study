window.FINAL_TUTORIAL.steps.push(
  {
    section: 'Time series',
    title: 'Read quarterly growth from log output',
    body: [
      'A quarterly output index has a natural log of 4.600 in March and 4.612 in June. An economist reports both quarterly growth and growth at an annualised rate.'
    ],
    question: 'Using the log-change approximation, find the growth rate over the quarter and the annualised growth rate. Enter percentages.',
    fields: [
      { label: 'Growth over the quarter (%)', value: 1.2, tolerance: 0.001 },
      { label: 'Annualised growth (%)', value: 4.8, tolerance: 0.001 }
    ],
    hint: 'First take the change in the log. There are four quarters in a year.',
    solution: [
      'The log change is 4.612 − 4.600 = 0.012. Multiplying by 100 gives approximately 1.2% growth over the quarter.',
      'At this pace for four quarters, the annual log change would be 4 × 0.012. The annualised rate is approximately 4.8%. Only one quarter of growth has actually been observed.'
    ]
  },
  {
    section: 'Time series',
    title: 'Can one long series reveal the population mean?',
    body: [
      'A cat café flips a fair coin once. Heads means it records Mochi’s 20-minute play session every day. Tails means it records Nori’s 40-minute session every day. The coin is never flipped again.',
      'Before the flip, the expected value of each day’s record is 30 minutes. Imagine observing a million days from one café.'
    ],
    question: 'Which statement describes the process?',
    choices: [
      'It is stationary and ergodic for the mean. A long series must average 30.',
      'It is stationary, but its time average stays at the value chosen by the first flip.',
      'It is nonstationary because different cafés can report different time averages.'
    ],
    answer: 1,
    hint: 'If the first flip selects Mochi, write down the records on days 1, 2 and 1,000,000.',
    solution: [
      'Whatever dates you choose, their joint distribution is an equal mixture of all 20s and all 40s. Shifting the dates leaves that distribution unchanged, so the process is stationary.',
      'One café’s time average stays at 20 or 40. It never approaches the population mean of 30. Repeated measurements share the initial coin flip, so this process lacks ergodicity for the mean.'
    ]
  },
  {
    section: 'Time series',
    title: 'How long does a shipping shock last?',
    body: [
      'Let weekly shipping delays, measured in days relative to their usual level, follow dₜ = eₜ + 0.5eₜ₋₁. The shocks have mean zero, variance 4 and zero covariance across different weeks. This is a moving-average model of order one, or MA(1).'
    ],
    question: 'Find the variance of dₜ, its autocovariance at a one-week lag, and its autocorrelation at a two-week lag.',
    fields: [
      { label: 'Variance (days squared)', value: 5 },
      { label: 'Lag-one autocovariance (days squared)', value: 2 },
      { label: 'Lag-two autocorrelation', value: 0 }
    ],
    hint: 'Write dₜ₋₁ beside dₜ and circle their shared shock. Repeat for dₜ₋₂.',
    solution: [
      'The two terms in dₜ are uncorrelated. Its variance is 4 + 0.5² × 4 = 5.',
      'Adjacent weeks share eₜ₋₁. Its coefficients in dₜ and dₜ₋₁ are 0.5 and 1, so their covariance is 0.5 × 4 = 2. Their correlation is 2/5 = 0.4.',
      'Two weeks apart, the delays share no shock. Their covariance, and hence their correlation, is zero.'
    ]
  },
  {
    section: 'Time series',
    title: 'Forecast two months of orders',
    body: [
      'A wholesaler models monthly orders in hundreds of boxes as yₜ = 4 + 0.6yₜ₋₁ + eₜ. Future shocks have conditional mean zero given the information available today. This month’s orders are 15 hundred boxes.'
    ],
    question: 'From today, forecast orders one and two months ahead. Then find the level approached by forecasts as the horizon grows.',
    fields: [
      { label: 'One month ahead (hundreds)', value: 13 },
      { label: 'Two months ahead (hundreds)', value: 11.8, tolerance: 0.001 },
      { label: 'Long-run level (hundreds)', value: 10 }
    ],
    hint: 'Use the one-month forecast as the input for month two. At the long-run level m, applying the forecasting rule again gives m.',
    solution: [
      'The first forecast is 4 + 0.6 × 15 = 13. The second is 4 + 0.6 × 13 = 11.8. Both forecasts use only information available today.',
      'Solving m = 4 + 0.6m gives m = 10. Each month, 60% of the previous forecast’s deviation from 10 carries forward.'
    ]
  },
  {
    section: 'Time series',
    title: 'Choose a forecast using future quarters',
    body: [
      'Two GDP-growth models were fitted using observations available before each forecast. AR uses lagged GDP growth. ADL also uses lagged unemployment. Both made one-quarter-ahead forecasts for the same four quarters. The ADL had the higher training R².',
      'The table gives actual growth minus the forecast, in percentage points.'
    ],
    table: {
      headers: ['Model', 'Quarter 1', 'Quarter 2', 'Quarter 3', 'Quarter 4'],
      rows: [['AR', '1', '1', '−1', '−1'], ['ADL', '2', '0', '−2', '0']]
    },
    question: 'Calculate each model’s root mean squared forecast error (RMSFE). Which model would you choose on this record? Enter each RMSFE to two decimals.',
    fields: [
      { label: 'AR RMSFE (percentage points)', value: 1, tolerance: 0.005 },
      { label: 'ADL RMSFE (percentage points)', value: Math.sqrt(2), tolerance: 0.005 }
    ],
    hint: 'Square the four errors, average those squares, then take the square root.',
    solution: [
      'For AR the mean squared error is (1 + 1 + 1 + 1)/4 = 1, so RMSFE = 1.00 percentage point. For ADL it is (4 + 0 + 4 + 0)/4 = 2, so RMSFE = √2 ≈ 1.41 percentage points.',
      'Choose AR under this loss criterion for these four quarters. The richer model fits the training data better, but its two larger forecast misses carry a high squared-error cost.'
    ]
  },
  {
    section: 'Time series',
    title: 'Can today’s surprise change tomorrow’s regressor?',
    body: [
      'At the start of each week a shop chooses its advertising budget xₜ. The unexpected part of this week’s sales, eₜ, has mean zero given all information available when the budget is set. After a positive sales surprise, the shop raises next week’s budget. Assume this feedback makes eₜ positively correlated with xₜ₊₁.'
    ],
    question: 'Which exogeneity assumption can hold in the regression of current sales on the current budget?',
    choices: [
      'Strict exogeneity holds because the current budget is decided first.',
      'Both strict and contemporaneous exogeneity fail whenever a shop changes next week’s budget.',
      'Contemporaneous exogeneity holds here, while feedback violates strict exogeneity.'
    ],
    answer: 2,
    hint: 'Check whether the conditioning information includes next week’s budget.',
    solution: [
      'The timing and mean-zero assumption give E[eₜ | xₜ] = 0. Budget-setting for the current week happens before the surprise.',
      'Strict exogeneity requires mean zero conditional on budgets at all dates. A higher future budget carries information about today’s surprise, so this stronger condition fails. The usual finite-sample unbiasedness argument that conditions on the full regressor history cannot be applied.'
    ]
  },
  {
    section: 'Time series',
    title: 'Account for dependence in the standard error',
    body: [
      'In a long monthly sample, an economist estimates a slope of 0.30 on lagged unemployment growth. The observations are stationary and weakly dependent. The usual independent-error SE is 0.10. A Newey–West SE that allows for heteroskedasticity and serial correlation is 0.20.',
      'Use the Newey–West SE and a two-sided 5% critical value of 2.'
    ],
    question: 'For a zero null, calculate the t-statistic and both ends of the approximate 95% confidence interval.',
    fields: [
      { label: 't-statistic', value: 1.5, tolerance: 0.001 },
      { label: 'Lower endpoint', value: -0.1, tolerance: 0.001 },
      { label: 'Upper endpoint', value: 0.7, tolerance: 0.001 }
    ],
    hint: 'Keep the slope fixed at 0.30. Uncertainty about that estimate changes when dependence is taken into account.',
    solution: [
      'The t-statistic is 0.30/0.20 = 1.5. The interval is 0.30 ± 2 × 0.20 = [−0.10, 0.70]. Zero lies inside, so we fail to reject at 5%.',
      'Using 0.10 would give t = 3. The Newey–West calculation allows covariances across dates to enter the estimated sampling variance. In this example those covariances matter enough to change the decision.'
    ]
  },
  {
    section: 'Time series',
    title: 'Detrend a route and difference a price',
    body: [
      'Passenger numbers on a ferry follow Fₜ = 80 + 2t + uₜ, where uₜ is stationary with mean zero. A commodity price follows Pₜ = Pₜ₋₁ + vₜ, with independent, mean-zero shocks of constant positive variance and a fixed initial price.'
    ],
    question: 'Which transformations recover uₜ and vₜ themselves?',
    choices: [
      'Subtract 80 + 2t from ferry traffic. Take the first difference of the commodity price.',
      'Take the first difference of ferry traffic. Subtract a straight time trend from the commodity price.',
      'Subtract a straight time trend from both series.'
    ],
    answer: 0,
    hint: 'After a one-off price shock, write the price level one period later with the next shock set to zero.',
    solution: [
      'The ferry follows a known deterministic trend. Fₜ − (80 + 2t) = uₜ. Differencing ferry traffic instead gives 2 + uₜ − uₜ₋₁, which is a different quantity.',
      'A shock vₜ shifts the price level permanently in this model. A straight trend cannot remove those accumulated shocks. The first difference Pₜ − Pₜ₋₁ = vₜ recovers the stationary innovation.'
    ]
  },
  {
    section: 'Time series',
    title: 'Find the long-run spread between two ports',
    body: [
      'Suppose shipping prices at two ports share one random-walk freight index Wₜ. At port A, Aₜ = 5 + 1.2Wₜ + uₜ. At port B, Bₜ = 2 + 0.8Wₜ + vₜ. Both prices are in dollars per tonne. The zero-mean pricing deviations uₜ and vₜ are jointly stationary and independent of Wₜ.'
    ],
    question: 'Choose b so that Aₜ − bBₜ has no random-walk component. What is the mean of that stationary spread?',
    fields: [
      { label: 'Coefficient b', value: 1.5, tolerance: 0.001 },
      { label: 'Mean spread (dollars per tonne)', value: 2, tolerance: 0.001 }
    ],
    hint: 'The coefficient on Wₜ in the spread is 1.2 − 0.8b. Set it to zero.',
    solution: [
      'The common trend cancels for b = 1.2/0.8 = 1.5. Then Aₜ − 1.5Bₜ = 5 − 1.5 × 2 + uₜ − 1.5vₜ = 2 + uₜ − 1.5vₜ. Its mean is 2 dollars per tonne.',
      'Both prices have a unit root, while their weighted spread is stationary. This is cointegration. Two unrelated random walks can also give a high R² in levels, so goodness of fit alone would be a poor way to find this relationship.'
    ]
  },
  {
    section: 'Time series',
    title: 'Trace a monetary-policy surprise',
    body: [
      'Markets had fully priced in a 0.25 percentage-point rate increase. The central bank instead raises the rate by 0.50 points. Assume the only news in the announcement window is this policy surprise.',
      'Separate local-projection regressions measure the response of the unemployment rate at each horizon. A one percentage-point surprise raises the estimated unemployment rate by 0.20 percentage points at six months and 0.40 at twelve months.'
    ],
    question: 'Calculate the unexpected rate increase and the implied response of the unemployment rate at each horizon. Use percentage points throughout.',
    fields: [
      { label: 'Policy surprise', value: 0.25, tolerance: 0.001 },
      { label: 'Response at six months', value: 0.05, tolerance: 0.001 },
      { label: 'Response at twelve months', value: 0.1, tolerance: 0.001 }
    ],
    hint: 'Subtract the anticipated increase from the actual increase. Scale each horizon’s coefficient by that surprise.',
    solution: [
      'The surprise is 0.50 − 0.25 = 0.25 percentage points. The estimated responses are 0.25 × 0.20 = 0.05 points at six months and 0.25 × 0.40 = 0.10 points at twelve months.',
      'Each regression describes the level of unemployment at its own horizon. Adding the two responses would count different dates together. A causal interpretation also requires the surprise to be unrelated to other news affecting future unemployment.'
    ]
  }
);
