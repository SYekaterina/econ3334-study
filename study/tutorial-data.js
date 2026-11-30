window.TUTORIALS = {
  t1: {
  title: "Probability and statistics",
    summary: "Work from a joint probability table to a confidence interval. Use the original sales-training, graduate salary and online retailer examples, then check what changes in a new sample.",
    steps: [
      {
        title: "Read a joint probability table",
        body: [
          "Pick one employee at random. X is 1 if the employee completed sales training, and 0 otherwise. Y is the number of contracts the employee closed last month. Each cell is a share of all employees. For example, 0.20 in the top-left cell means that 20% had no training and closed no contracts."
        ],
        table: {headers:["Training status","Y = 0","Y = 1","Y = 2"],rows:[["X = 0","0.20","0.25","0.05"],["X = 1","0.10","0.20","0.20"]]},
        question: "Find two marginal probabilities and the expected number of contracts per employee.",
        fields: [{label:"P(X = 1)",value:0.5},{label:"P(Y = 2)",value:0.25},{label:"E(Y), contracts",value:0.95}],
        hint: "Sum a row for X and a column for Y. For E(Y), multiply each possible count by its column total and add.",
        solution: ["P(X = 1) = 0.10 + 0.20 + 0.20 = 0.50. P(Y = 2) = 0.05 + 0.20 = 0.25. The column totals for Y = 0, 1 and 2 are 0.30, 0.45 and 0.25, so E(Y) = 0 × 0.30 + 1 × 0.45 + 2 × 0.25 = 0.95 contracts."],
        extra: {question:"How many employees out of 200 would you expect to have trained and closed exactly one contract?",solution:"Look at the single cell for X = 1 and Y = 1. Its probability is 0.20, so the expected count is 200 × 0.20 = 40."}
      },
      {
        title: "Condition on training",
        body: [
          "Among all employees, 50% completed training. The table shows joint probabilities. To study just the trained employees, divide each entry in their row by the probability of being trained."
        ],
        table: {headers:["Training status","Y = 0","Y = 1","Y = 2","Row total"],rows:[["X = 0","0.20","0.25","0.05","0.50"],["X = 1","0.10","0.20","0.20","0.50"]]},
        question: "Within the trained group, find the probability of two contracts. Then calculate the mean in each group.",
        fields: [{label:"P(Y = 2 | X = 1)",value:0.4},{label:"E(Y | X = 1)",value:1.2},{label:"E(Y | X = 0)",value:0.7}],
        hint: "The trained group has conditional probabilities 0.20, 0.40 and 0.40. Use the same row-normalisation for the untrained group.",
        solution: ["Among trained employees, P(Y = 2 | X = 1) = 0.20/0.50 = 0.40. Their mean is 0 × 0.20 + 1 × 0.40 + 2 × 0.40 = 1.20. The untrained group has probabilities 0.40, 0.50 and 0.10, giving 0.70. Averaging the two means with their population weights gives 0.50 × 1.20 + 0.50 × 0.70 = 0.95. This is the law of iterated expectations."],
        extra: {question:"Can the firm say training caused the 0.50-contract difference?",solution:"The table records who trained, but gives no assignment rule. If managers selected their strongest sellers, the trained group might already have closed more contracts. Random assignment with compliance, comparable follow-up and no spillovers would support a causal comparison."}
      },
      {
        title: "Calculate variance and covariance",
        body: [
          "For these employees, E(X) = 0.50 and E(Y) = 0.95. Y takes 0, 1 and 2 with probabilities 0.30, 0.45 and 0.25. The joint probabilities for trained employees with 0, 1 and 2 contracts are 0.10, 0.20 and 0.20.",
          "The variance of Y is E(Y²) − E(Y)². Covariance is E(XY) − E(X)E(Y). When X is zero the product XY vanishes."
        ],
        question: "Find E(Y²), Var(Y) and Cov(X,Y).",
        fields: [{label:"E(Y²)",value:1.45},{label:"Var(Y)",value:0.5475,tolerance:0.0006},{label:"Cov(X,Y)",value:0.125,tolerance:0.0006}],
        hint: "For E(Y²), the values being averaged are 0, 1 and 4. For E(XY), use the trained row’s joint probabilities without dividing by 0.50.",
        solution: ["E(Y²) = 0² × 0.30 + 1² × 0.45 + 2² × 0.25 = 1.45. Subtract 0.95² to get Var(Y) = 0.5475. E(XY) = 1 × 0.20 + 2 × 0.20 = 0.60, so Cov(X,Y) = 0.60 − 0.50 × 0.95 = 0.125."],
        extra: {question:"How large is the correlation?",solution:"X is binary with P(X = 1) = 0.50, so its variance is 0.25. Divide the covariance by both standard deviations: 0.125/√(0.25 × 0.5475) ≈ 0.338."}
      },
      {
        title: "Change the scale of a variable",
        body: [
          "Keep the sales data and define W = 3 + 2X and V = 5 − 4Y. You know E(X) = 0.50, E(Y) = 0.95, Var(X) = 0.25, Var(Y) = 0.5475 and Cov(X,Y) = 0.125. Adding a constant shifts all values equally. Multiplying changes the size of deviations from the mean."
        ],
        question: "Calculate the transformed mean, variance and covariance.",
        fields:[{label:"E(V)",value:1.2},{label:"Var(V)",value:8.76},{label:"Cov(W,V)",value:-1}],
        hint:"A variance uses the square of its multiplier. Covariance uses one multiplier from each variable.",
        solution:["E(V) = 5 − 4 × 0.95 = 1.20. Var(V) = (−4)² × 0.5475 = 8.76. Cov(W,V) = 2 × (−4) × 0.125 = −1. The covariance changes sign because increasing Y lowers V. The magnitude of correlation stays the same, so Corr(W,V) ≈ −0.338."],
        extra:{question:"Does turning Y into Z = (Y − E(Y))/SD(Y) make these contract counts normally distributed?",solution:"Z has mean zero and variance one. It still takes only three possible values because Y has only three possible values. Rescaling a discrete variable cannot give it a continuous normal distribution."}
      },
      {
        title: "Can zero correlation hide dependence?",
        body:[
          "Suppose X is −1, 0 or 1 with probabilities 1/4, 1/2 and 1/4. Define Y = X². Knowing X tells you the value of Y exactly. Compare the symmetric outcomes at X = −1 and X = 1."
        ],
        table:{headers:["X","Y = X²","XY = X³","Probability"],rows:[["−1","1","−1","1/4"],["0","0","0","1/2"],["1","1","1","1/4"]]},
        question:"Which pair of claims is consistent with this table?",
        choices:["The correlation is zero and the variables are independent.","The correlation is zero and the variables are dependent.","The correlation is one because Y is a function of X."],
        answer:1,
        hint:"Calculate E(X) and E(XY). Then compare P(Y = 0 | X = 0) with P(Y = 0).",
        solution:["E(X) = 0 and E(XY) = −1/4 + 1/4 = 0. Thus Cov(X,Y) = 0 and their correlation is zero. Yet P(Y = 0 | X = 0) = 1 while P(Y = 0) = 1/2. The relationship is nonlinear, with identical Y values at the two opposite ends of the X scale."],
        extra:{question:"Is Y mean independent of X here?",solution:"No. E(Y | X) = X² takes the value 0 when X = 0 and 1 otherwise. The unconditional mean is 1/2."}
      },
      {
        title: "Separate an estimate from its standard error",
        body:[
          "A random sample of 200 recent HKUST graduates reports a mean starting salary of HK$24,500 per month and a sample standard deviation of HK$4,200. The population mean is the quantity of interest. Computing a sample average is the estimation rule, and HK$24,500 is its value for this sample."
        ],
        question:"Which calculation estimates how much the sample mean varies across independent samples of 200 graduates?",
        choices:["4,200/200 = HK$21","4,200/√200 ≈ HK$297","24,500/√200 ≈ HK$1,732"],
        answer:1,
        hint:"For independent observations, the variance of a mean is the individual variance divided by n. Take its square root to obtain the standard error.",
        solution:["SE(mean) = s/√n = 4,200/√200 ≈ HK$296.98 per month. The HK$4,200 measures the spread of salaries across individuals. A sample average is more stable because positive and negative sampling deviations tend to offset."],
        extra:{question:"With approximately the same individual salary spread, how many graduates would halve this standard error?",solution:"About 800. Quadrupling n multiplies its square root by two. Doubling the sample to 400 would reduce the SE by a factor of √2."}
      },
      {
        title: "Test the salary benchmark",
        body:[
          "The sample mean is HK$24,500 and its estimated standard error is HK$296.98. The careers office proposes a population mean of HK$25,000. Use a two-sided large-sample test and the 95% critical value 1.96."
        ],
        question:"Enter t to two decimal places and the 95% interval endpoints to the nearest dollar.",
        fields:[{label:"t for HK$25,000",value:-1.68,tolerance:0.006},{label:"Lower endpoint (HK$)",value:23918,tolerance:0.7},{label:"Upper endpoint (HK$)",value:25082,tolerance:0.7}],
        hint:"Subtract the proposed mean from the observed mean. Construct the interval around the observed mean.",
        solution:["t = (24,500 − 25,000)/296.98 ≈ −1.68. The interval is 24,500 ± 1.96 × 296.98, or [23,918, 25,082] in HK dollars. It includes 25,000. The two-sided normal p-value is about 0.092, so we fail to reject at 5% and reject at 10%."],
        extra:{question:"What would 95% coverage look like if the careers office repeated this sampling procedure many times?",solution:"Across many independent samples, approximately 95% of the intervals would include the same fixed population mean. Different samples give different endpoints."}
      },
      {
        title:"Compare two independently assigned groups",
        body:["An online retailer randomly assigns visitors to its new or existing page. Each visitor supplies one outcome. The question is how the change in design affects the mean time spent on the site."],
        table:{headers:["Page","Visitors","Mean minutes","Sample SD"],rows:[["New","400","12.4","5.0"],["Existing","600","11.5","4.8"]]},
        question:"Calculate the difference, its standard error and the t-statistic for a zero difference. Round the SE to three decimals and t to two.",
        fields:[{label:"New minus existing, minutes",value:0.9},{label:"SE of the difference",value:0.318,tolerance:0.0006},{label:"t",value:2.83,tolerance:0.006}],
        hint:"Add 5.0²/400 and 4.8²/600 before taking the square root. Independence makes the covariance term zero.",
        solution:["The difference is 12.4 − 11.5 = 0.9 minutes. SE = √(25/400 + 23.04/600) ≈ 0.318, and t ≈ 2.83. The approximate 95% interval is [0.28, 1.52] minutes. Random assignment supports interpreting this as the effect of being assigned the new page if outcome measurement is comparable."],
        extra:{question:"Suppose the tracker misses new-page visitors who leave immediately. What happens?",solution:"The new-page mean can be too high because the shortest visits are missing. Random assignment at entry cannot recover duration measurements lost selectively after assignment."}
      },
      {
        title:"Treat an enrolment proportion as a mean",
        body:["Of 800 randomly surveyed students, 344 would take a causal inference elective. Code each yes as 1 and each no as 0. The sample average of this indicator is the sample proportion. Use the plug-in SE = √[p̂(1 − p̂)/n]."],
        question:"Enter the estimated proportion, its standard error and the lower endpoint of its approximate 95% interval. Use decimals and round the last two results to four decimal places.",
        fields:[{label:"Estimated proportion",value:0.43},{label:"Estimated standard error",value:0.0175,tolerance:0.00006},{label:"Lower 95% endpoint",value:0.3957,tolerance:0.00006}],
        hint:"First divide 344 by 800. The lower endpoint is the estimate minus 1.96 standard errors.",
        solution:["p̂ = 344/800 = 0.43. SE ≈ √(0.43 × 0.57/800) = 0.0175. The interval is approximately [0.3957, 0.4643]. A two-sided 5% test of p = 0.40 fails to reject because the interval contains 0.40."],
        extra:{question:"If p really equalled 0.40, would a two-sided p-value around 0.087 mean there was an 8.7% chance the null was true?",solution:"No. Assuming the null and the large-sample approximation, about 8.7% of test statistics would be at least this far from zero in absolute value. The calculation conditions on the null hypothesis."}
      }
    ]
  },
  t2: {
    title: "Ordinary least squares",
    summary: "Fit a line to a small sample. Read slopes, uncertainty and group comparisons using the cat-play, advertising and coffee examples from the tutorial.",
    steps: [
      {
        title: "Two kinds of prediction error",
        body: [
          "At three play sessions, one cat scores 18 activity points. Among all cats with exactly three sessions the average is 16. A straight line fitted to the whole population predicts 14 at that same value of X.",
          "An error is observed minus predicted. Which prediction you start from matters. The conditional mean compares the cat with others at the same X. The straight line also uses cats at other values of X."
        ],
        question: "How far above each prediction is this cat, in activity points?",
        fields: [{label: "Observed minus conditional mean", value: 2}, {label: "Observed minus fitted line", value: 4}],
        hint: "Use 18 as the first number in both subtractions.",
        solution: ["The conditional-mean error is 18 − 16 = 2. The straight-line error is 18 − 14 = 4. Two points of the latter come from individual variation and two from the gap between the mean and the line."],
        extra: {question: "A second cat at three sessions scores exactly 16. What are its two errors?", solution: "Its conditional-mean error is 0 and its straight-line error is 2. A cat can be exactly typical for its group and still sit above the line."}
      },
      {
        title: "Choose the line with smaller squared errors",
        body: [
          "Each row is one cat. X is minutes of play and Y is the number of pounces. Compare two candidate lines on exactly these three observations. The residual sum of squares (RSS) adds up (observed − predicted)²."
        ],
        table: {headers: ["Play minutes", "Pounces", "Line A: 1 + 2X", "Line B: 2X"], rows: [["1","3","3","2"],["2","4","5","4"],["3","8","7","6"]]},
        question: "Calculate the RSS for each line. The smaller value gives the better fit of these two.",
        fields: [{label: "RSS for line A", value: 2}, {label: "RSS for line B", value: 5}],
        hint: "For line A, the three vertical residuals are 0, −1 and 1. Square each before adding.",
        solution: ["Line A has RSS 0² + (−1)² + 1² = 2. Line B has RSS 1² + 0² + 2² = 5. Line A wins this comparison. OLS searches over all possible intercepts and slopes."],
        extra: {question: "Can a third line beat line A on these same cats?", solution: "Yes. The mean point is (2, 5). The OLS slope is Σ(X − 2)(Y − 5)/Σ(X − 2)² = 5/2 = 2.5 and the intercept is 5 − 2.5 × 2 = 0. Its residuals are 0.5, −1 and 0.5, giving RSS = 1.5."}
      },
      {
        title: "Translate an advertising coefficient",
        body: [
          "In the cat-treat campaign, sales are in thousands of packs and each advertising budget is in thousands of dollars. The TV coefficient is 0.04576 and the radio coefficient is 0.18853, conditional on the other advertising budgets."
        ],
        question: "Enter the predicted change in packs, rounded to the nearest whole pack.",
        fields: [{label:"Add $500 to TV, hold other budgets fixed",value:23,tolerance:0.01},{label:"Move $1,000 from radio to TV",value:-143,tolerance:0.01}],
        hint: "An extra $500 is 0.5 budget units. In the second comparison, TV rises by one unit while radio falls by one.",
        solution: ["Adding $500 to TV gives 0.5 × 0.04576 × 1,000 = 22.88 extra packs. Reallocating the money gives (0.04576 − 0.18853) × 1,000 = −142.77 packs. These are adjusted predictions. A causal claim about reallocating the budget needs a reason the spending changes are independent of other demand factors."],
        extra: {question:"What does moving $1,000 from TV to radio predict?",solution:"Reverse both signs. The predicted change is +142.77 packs. Total advertising spending stays fixed in both reallocations."}
      },
      {
        title: "Why the coffee slope changes",
        body: [
          "In the tutorial’s illustrative coffee data, an extra cup is associated with 8 more exam points when all students are pooled. Within preparation groups the slope is 2 points per cup. Better-prepared students tend to drink more coffee and score higher at any given intake."
        ],
        question: "Which statement accounts for the difference between the two slopes?",
        choices: ["Coffee must raise every student’s score by 8 points.","Students who drink more coffee also tend to have a preparation advantage. Pooling includes part of that advantage in the coffee slope.","Adding any variable to a regression always makes the coffee slope smaller."],
        answer: 1,
        hint: "Consider both links. How does preparation relate to grades at a given intake, and who tends to drink more coffee?",
        solution: ["The omitted preparation component is 8 − 2 = +6 points per cup. Higher preparation predicts higher scores and is positively associated with coffee consumption. These two links pull the pooled slope upward. Other omitted factors could still affect the within-group comparison."],
        extra: {question:"Keep preparation’s positive link to grades, but suppose the least prepared students drink the most coffee. Which way would omission move the slope?",solution:"Downward. The preparation effect is positive but its association with coffee is now negative. The direction of bias does not tell us the sign of the final pooled slope."}
      },
      {
        title: "Use the benchmark in the t-statistic",
        body: [
          "The fitted cat-play slope is 0.20 pounces per extra minute, with standard error 0.04. Test the claim that the population slope equals 0.12. For this exercise use a critical value of 2 for an approximate two-sided 95% interval."
        ],
        question: "Find t and both endpoints of the interval.",
        fields: [{label:"t for the 0.12 benchmark",value:2},{label:"Lower endpoint",value:0.12},{label:"Upper endpoint",value:0.28}],
        hint: "Use t = (estimate − benchmark)/SE. Centre the interval on the estimate.",
        solution: ["t = (0.20 − 0.12)/0.04 = 2. The interval is 0.20 ± 2 × 0.04 = [0.12, 0.28]. With the rounded cutoff, this benchmark sits exactly on the boundary. Testing zero would give a different statistic, 0.20/0.04 = 5."],
        extra: {question:"If the estimate stays at 0.20 but the SE doubles, what changes?",solution:"For the 0.12 benchmark, t becomes 1. The approximate interval widens to [0.04, 0.36]. Greater sampling uncertainty makes the same observed difference less informative."}
      },
      {
        title: "Compare groups using a reference",
        body: [
          "A regression of daily playtime includes an intercept and indicators for Nori and Miso. Mochi is the reference. For this practice dataset the fitted model is minutes = 40 + 15 × Nori + 30 × Miso. Exactly one cat appears in each row."
        ],
        question: "Make Miso the reference. What are the new intercept and the two new indicator coefficients?",
        fields: [{label:"Intercept (Miso)",value:70},{label:"Mochi coefficient",value:-30},{label:"Nori coefficient",value:-15}],
        hint: "First recover all three means. Then subtract Miso’s mean from each of the other two.",
        solution: ["The fitted means are 40 for Mochi, 55 for Nori and 70 for Miso. With Miso as reference, the intercept is 70. The other coefficients are 40 − 70 = −30 and 55 − 70 = −15. The predicted values are unchanged."],
        extra: {question:"Why can’t you keep all three cat indicators and an intercept?",solution:"The three indicators add to one in every row. Their sum duplicates the intercept column, so infinitely many coefficient vectors yield the same predictions."}
      },
      {
        title: "Read the shape left in the residuals",
        body: [
          "The four shelter datasets in the original activity have almost the same fitted line and R². Their plots reveal different shapes and influential observations. A useful next check is to plot observed minus fitted values against playtime.",
          "In one shelter the residuals are positive at short and long playtimes and negative in the middle. Each part of the pattern repeats across several cats."
        ],
        question: "Which step addresses the pattern in the predicted mean?",
        choices: ["Keep the same line and collect more observations at the same playtimes.","Keep the same line and calculate heteroskedasticity-robust standard errors.","Investigate a curved relationship, then inspect the residuals from the revised model."],
        answer: 2,
        hint: "The typical residual changes sign as playtime increases. Ask which action can move the fitted values.",
        solution: ["A repeated U-shape suggests the straight line misses curvature. A quadratic term is one possible model to investigate. Changing only the standard errors leaves every prediction and residual unchanged."],
        extra: {question:"What if residuals stay centred around zero but spread out at longer playtimes?",solution:"That pattern suggests unequal error variance. With independent observations, heteroskedasticity-robust standard errors can address uncertainty. If the same cat appears repeatedly, dependence within cats also matters."}
      },
      {
        title: "Find the gap when slopes differ",
        body: [
          "The model for a cat’s activity score is 18 + 0.8Z + 6D + 0.4ZD. Z is playtime in minutes. D equals 1 for the wand toy and 0 for the ball. The interaction term allows the group difference to change with playtime."
        ],
        question: "Compare both toys at five minutes. Calculate the two fitted scores and the wand-minus-ball gap.",
        fields: [{label:"Ball, five minutes",value:22},{label:"Wand, five minutes",value:30},{label:"Wand minus ball",value:8}],
        hint: "For the ball, set D = 0. For the wand, set D = 1 in both terms containing D.",
        solution: ["The ball line is 18 + 0.8Z, giving 22. The wand line is 24 + 1.2Z, giving 30. The gap is 6 + 0.4Z = 8 points at five minutes. The coefficient 6 alone describes the gap at zero minutes."],
        extra: {question:"At ten minutes, what is the difference between the group predictions?",solution:"6 + 0.4 × 10 = 10 points. Five additional minutes widen the group gap by 2 points because the slopes differ by 0.4 points per minute."}
      },
      {
        title: "Test one restriction or two",
        body: [
          "Suppose the radio advertising coefficient is 0.20 and the newspaper coefficient is −0.20. A manager asks whether increasing both budgets by one unit would leave fitted sales unchanged. A second manager asks whether both coefficients are zero."
        ],
        question: "Which population restriction holds for these two stated coefficients?",
        choices: ["Both coefficients equal zero.","Their sum equals zero.","Both restrictions hold."],
        answer: 1,
        hint: "Write the two coefficients next to each other, then add them.",
        solution: ["0.20 + (−0.20) = 0. These values satisfy the single restriction on the sum. Each individual coefficient is nonzero, so they do not satisfy the joint null that both vanish."],
        extra: {question:"If the estimated slopes have SEs of 0.02 and 0.03 with zero covariance, what is the SE of their sum?",solution:"Its variance is 0.02² + 0.03² = 0.0013, so the SE is about 0.0361. If the covariance is nonzero, add twice that covariance before taking the square root."}
      },
      {
        title: "Derive the OLS coefficients",
        body: [
          "For one regressor, define RSS as the sum of (yᵢ − b₀ − b₁xᵢ)². The intercept condition makes the residuals sum to zero, so b₀ = ȳ − b₁x̄. Substitute this back: each residual becomes (yᵢ − ȳ) − b₁(xᵢ − x̄).",
          "Differentiate with respect to the slope. Setting the derivative to zero gives ∑(xᵢ − x̄)(yᵢ − ȳ) = b₁ ∑(xᵢ − x̄)². The sample needs variation in x for this equation to determine a slope."
        ],
        table: {headers:["Hours of practice, x","Test score, y"],rows:[["1","3"],["2","4"],["3","8"]]},
        question:"Find the slope and intercept. Then predict the score for someone who practises two hours.",
        fields:[{label:"Slope", value:2.5},{label:"Intercept",value:0},{label:"Fitted score at two hours",value:5}],
        hint:"The sample means are x̄ = 2 and ȳ = 5. The centred x values are −1, 0 and 1.",
        solution:["The sum of cross-products is (−1)(−2) + 0(−1) + 1(3) = 5. Divide by the sum of squared x deviations, 1 + 0 + 1 = 2. The slope is 2.5 points per hour. The intercept is 5 − 2.5 × 2 = 0. At two hours the fitted score is 5. The observed score of 4 gives a residual of −1."],
        extra:{question:"Add baseline preparation z to the model. How can you find the slope on hours after accounting for preparation?", solution:"Regress hours on an intercept and preparation and keep the residuals. These are the hours left after removing their linear association with preparation. Regress test scores on an intercept and those residuals. Their slope equals the hours coefficient in the full OLS regression, provided there is some remaining variation in hours."}
      }
    ]
  }
};
