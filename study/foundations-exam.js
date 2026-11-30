(() => {
  const followups = [
    {
      prompt:'The team sees its estimate of 8 before choosing a direction. It promises to use the lower 95% bound if the estimate exceeds 4.5 and the upper 95% bound otherwise. When the true saving equals 4.5, how often would this rule reject equality? Explain using the two tails of the normal distribution.',
      answer:'At the boundary, the standardised estimate is standard normal. The team rejects for z > 1.645 or z < −1.645. Each tail has probability 0.05, so the actual rejection probability is 0.10. A planned two-sided test of size 0.05 instead allocates 0.025 to each tail.'
    },
    {
      prompt:'Suppose 40 independent teams each construct one interval by the same method with exactly 95% coverage. How many intervals do you expect to miss the true mean? Can you tell whether this team’s [45, 51] missed just by knowing that the method has 95% coverage?',
      answer:'Each interval misses with probability 0.05, so the expected number of misses is 40 × 0.05 = 2. The actual number can differ. Once this team reports [45, 51], the unknown fixed population mean either belongs to that range or falls outside it. The coverage rate alone does not identify which outcome occurred.'
    },
    {
      prompt:'A student takes 36 independent commute observations, then copies every row four times and reports an SE of 1 minute using n = 144. What is the SE of the reported mean if the population SD is 12? Explain which step of the usual SE calculation breaks.',
      answer:'The copied mean equals the original mean for every possible sample. Its SE is still 12 / √36 = 2 minutes. Copies of the same trip are perfectly dependent. Counting them as additional independent draws drops their covariance terms from the variance calculation.'
    },
    {
      prompt:'For the same estimate of −6 and SE of 2, a colleague first tests a zero slope and then tests a slope of −4. Use a two-sided large-sample critical value of 2. Give both decisions and explain how one 95% confidence interval can produce them.',
      answer:'Against zero, t = (−6 − 0) / 2 = −3, so reject. Against −4, t = (−6 + 4) / 2 = −1, so fail to reject. The approximate interval −6 ± 2 × 2 is [−10, −2]. It excludes zero and contains −4. Each test asks about a different population value.'
    },
    {
      prompt:'Suppose 1,000 people are eligible. Each additional attendee brings HK$10 and the programme costs HK$400. Translate the interval [1, 5] percentage points into a range of net returns. Can a manager claim evidence of a positive attendance effect and still be unsure whether the programme pays for itself?',
      answer:'One to five percentage points among 1,000 people means 10 to 50 additional attendees. Subtracting the fixed HK$400 cost gives a net-return interval from 10 × 10 − 400 = −HK$300 to 50 × 10 − 400 = HK$100. The attendance interval lies above zero, but the return interval includes both losses and gains.'
    },
    {
      prompt:'A pilot has 80% power against a true saving of four minutes at a 5% significance level. In a collection of 100 studies, 25 have exactly this saving and 75 have zero saving. How many genuine effects and how many false positives would you expect among the rejections? Explain why 5% alone cannot answer both questions.',
      answer:'Expect 25 × 0.80 = 20 genuine effects to be detected and 75 × 0.05 = 3.75 false positives. Expected counts can be fractional. The 5% is conditional on a true null. Genuine rejections depend on power against the specified alternative and on how many studies actually have that effect.'
    },
    {
      prompt:'Suppose ads raise sales by four units in every store. High local demand adds 12 units. Half the advertised stores and three quarters of the unadvertised stores have high demand. Predict the unadjusted difference in group means and explain how the sign of the bias would change if the two shares were reversed.',
      answer:'The advertised group has a baseline disadvantage of (0.50 − 0.75) × 12 = −3 units. Its observed advantage is 4 − 3 = 1 unit. Reversing the shares produces a +3 baseline difference, so the unadjusted advantage becomes 7. The bias changes sign because the association between advertising and demand reverses while demand still raises sales.'
    },
    {
      prompt:'A researcher replaces the warm and hot indicators with one variable coded cool = 0, warm = 1, hot = 2. With mean sales 20, 30 and 26, could a line with an intercept reproduce all three means? Identify the restriction and illustrate it using the first two means.',
      answer:'A single slope imposes equal changes for cool to warm and warm to hot. Fitting 20 and 30 gives an intercept of 20 and a slope of 10, which would predict 40 on hot days. The observed hot-day mean is 26. Two group indicators allow a different change for each comparison.'
    },
    {
      prompt:'The library now sends invitations by lottery. Invitations also include a reading tip that adds one score point for every recipient, including students who never visit. If the invitation raises use by 0.25 and the effect of a visit is 4 points for everyone, calculate the invitation’s total score effect and the Wald ratio. Which identifying assumption explains the gap?',
      answer:'The invitation raises the average score by 0.25 × 4 = 1 point through library visits and by 1 point through the tip. The total effect is 2 points, giving a Wald ratio of 2 / 0.25 = 8 points. The direct tip breaks exclusion. The ratio attributes the tip’s effect to library use as well.'
    }
  ];
  followups.forEach(({prompt,answer},i) => {
    const step = window.FOUNDATIONS.steps[i];
    step.written = prompt;
    step.solution = [...step.solution,answer];
  });
})();
