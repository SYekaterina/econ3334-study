window.FOUNDATIONS = {
  title: 'Foundations',
  steps: [
    {
      section:'Intervals and sampling',
      title:'One-sided and two-sided confidence intervals',
      body:[
        'A new bus route saves an estimated 6 minutes per trip on average. How much might it save? A two-sided confidence interval gives both a lower and an upper limit for the population mean saving. If the planning question is “Does it save more than 2.5 minutes?”, a lower confidence bound gives the limit you need. If the concern is “Could the saving be smaller than a stated target?”, an upper bound tests that direction.',
        'The standard error (SE) measures how much the estimate would typically vary across samples. Here it is 2 minutes. With a normal reference distribution, a two-sided 95% interval is the estimate ± 1.96 × SE. A one-sided 95% bound puts all 5% in one tail and uses 1.645 × SE. Choose the direction from the question before seeing the estimate.'
      ],
      question:'Now try a different estimate. A service saves 8 minutes on average, SE 2. The team planned to test whether it saves more than 4.5 minutes. Which result follows from the 95% bounds?',
      choices:['Both the two-sided interval and the lower one-sided bound exclude 4.5.','The lower one-sided bound exceeds 4.5, while the two-sided interval includes 4.5.','The upper one-sided bound is the one that establishes a saving above 4.5.'],
      answer:1,
      feedback:['Compute the lower endpoint with 1.96 SEs. Is it above or below 4.5?',null,'To show a benefit exceeds a target, check how small the benefit could be.'],
      hint:'With the new estimate of 8, subtract 1.645 × 2 for the one-sided lower bound and 1.96 × 2 for the two-sided lower endpoint.',
      solution:['The 95% lower bound is 8 − 1.645 × 2 = 4.71 minutes, giving [4.71, ∞). The approximate two-sided interval is [4.08, 11.92]. The planned upper-tail test rejects the null that the mean saving is at most 4.5. The two-sided 5% test of equality with 4.5 fails to reject.','A 95% upper bound would instead give (−∞, 11.29]. In a small-sample t procedure, use the appropriate t critical value for the chosen tail and degrees of freedom.'],
      related:['/tutorials/review#step-4','Try the training-return problem']
    },
    {
      section:'Intervals and sampling',
      title:'What does 95% confidence mean?',
      body:[
        'Imagine knowing the population mean commute is exactly 48 minutes. Give each team a fresh random sample. They will estimate different means and draw different intervals. The horizontal position of an interval changes from sample to sample. The true mean stays fixed.',
        'Coverage counts how often an interval-building method captures that fixed mean. Draw several batches and look for the intervals that miss. A method with 95% coverage can miss more or fewer than five times in a particular batch of 100.'
      ],
      question:'A team reports [45, 51] minutes for the mean commute. Which statement correctly explains its 95% confidence procedure?',
      choices:['About 95% of individual commutes last between 45 and 51 minutes.','About 95% of future sample means will be inside this particular interval.','Over repeated samples drawn the same way, about 95% of the intervals formed this way contain the population mean.'],
      answer:2,
      feedback:['An interval for a mean targets one population quantity. Individual travel times can have a much wider spread.','A future team would build an interval around its own estimate. Count how often those intervals contain the fixed population mean.',null],
      hint:'Imagine repeating the entire study. Identify what stays fixed and what changes.',
      solution:['The population mean is the target. The 95% describes the long-run success rate of the procedure under its assumptions. Once a particular interval is calculated it either covers that mean or misses it.','A prediction interval for one traveller answers a different question and includes individual variation.'],
      related:['/tutorials/probability#step-7','Try the salary confidence interval']
    },
    {
      section:'Intervals and sampling',
      title:'Standard deviation or standard error?',
      body:[
        'The standard deviation (SD) describes how far individual commute times tend to be from the population mean. The standard error (SE) of a sample mean describes how far sample averages tend to be from that population mean.',
        'If observations are independent with the same population SD, SE(mean) = SD / √n. As the sample grows, averages become more stable even when individual travellers are just as different as before.'
      ],
      question:'Individual commute times have a population SD of 12 minutes. For independent samples, enter the SE of the mean at each sample size.',
      fields:[{label:'SE for 36 travellers (minutes)',value:2},{label:'SE for 144 travellers (minutes)',value:1}],
      hint:'The square roots of 36 and 144 are 6 and 12.',
      solution:['For 36 travellers the SE is 12 / 6 = 2 minutes. For 144 it is 12 / 12 = 1 minute. Quadrupling n halves the SE. The SD of an individual commute remains 12 minutes.'],
      related:['/tutorials/probability#step-6','Try the sample-mean exercise']
    },
    {
      section:'Tests and decisions',
      title:'A test statistic needs a benchmark',
      body:[
        'A test begins with a claim about the population. The signed statistic measures how far your estimate is from that claim in standard errors: (estimate − claimed value) / SE. The sign tells you which side of the benchmark the estimate falls on.',
        'For a two-sided test, the p-value is the probability, assuming the null model, of a statistic at least this far from zero in either direction. Move the benchmark below. The data stay fixed, but the distance and shaded tail areas change.'
      ],
      question:'A fitted slope is −6 with SE 2. Using the normal approximation, test the claim that the slope equals −4. What is the signed statistic, and which decision follows at 5%?',
      choices:['−3; reject the null.','−1; fail to reject the null.','+1; fail to reject the null.'],
      answer:1,feedback:['−3 uses zero as the null. This question gives a different benchmark.',null,'The estimate −6 lies below −4, so the signed difference is negative.'],
      hint:'Subtract the value in the claim from the estimate, keeping both minus signs.',
      solution:['(−6 − (−4)) / 2 = −1. The two-sided normal p-value is about 0.317. The data give insufficient evidence against −4 at 5%. The p-value is calculated assuming −4 is true; it does not give the probability that −4 is true.'],
      related:['/quizzes/2#step-4','Try the reusable-cup discount question']
    },
    {
      section:'Tests and decisions',
      title:'Is the effect large enough to matter?',
      body:[
        'A manager has two questions. Did a programme increase attendance at all? Was the gain large enough to pay for it? A confidence interval can help answer both. Zero is the benchmark for the first question; the minimum worthwhile gain is the benchmark for the second.',
        'Read both endpoints. If the whole interval is positive, it supports an increase. If even the upper endpoint is below the required gain, the results also give evidence that the gain falls short. If the interval crosses the cost threshold, the practical decision remains uncertain.'
      ],
      question:'A 95% interval for the gain in attendance runs from 1 to 5 percentage points. Management requires at least 4 points. Which conclusion addresses both questions?',
      choices:['The programme increased attendance, and the data leave open whether the gain reached 4 points.','The programme definitely met the requirement because 4 lies in the interval.','The gain is statistically indistinguishable from zero because it could fall below 4.'],
      answer:0,feedback:[null,'The interval also contains possible gains below 4.','Compare zero with the endpoints first. All the values are positive.'],
      hint:'Find zero and 4 on the same axis. Is each inside the interval, below it, or above it?',
      solution:['The whole interval is above zero, supporting a positive effect. Values below and above 4 are both compatible with the data, so the evidence does not settle whether the programme met the requirement.'],
      related:['/quizzes/1#step-5','Try the programme cost question']
    },
    {
      section:'Tests and decisions',
      title:'False positives, false negatives and power',
      body:[
        'A test can make two different errors. A Type I error is rejecting a true null. A Type II error is failing to reject when a particular alternative is true. Power is the chance of rejecting under that alternative, so power = 1 − the Type II error probability.',
        'Imagine deciding whether a service saves time. The no-saving model and a model with a genuine saving produce overlapping estimates. Move the rejection cutoff to see which estimates trigger action in each world.'
      ],
      question:'Keep the sample size, SE and true positive effect fixed. For a planned upper-tail test, what happens when the significance level falls from 5% to 1%?',
      choices:['The probability of both kinds of error falls.','Type I error falls, Type II error rises, and power falls.','The change affects Type I error only.'],
      answer:1,feedback:['A stricter cutoff also makes some genuine effects harder to detect.',null,'The same cutoff is used whether the null or the alternative is true.'],
      hint:'Raise the cutoff in the graph. How much of the alternative distribution still clears it?',
      solution:['The cutoff moves further right. Fewer estimates from the null distribution clear it, lowering Type I error. Fewer estimates from the fixed positive alternative clear it too. Power falls, and Type II error rises.'],
      related:['/quizzes/1#step-6','Try the significance-level question']
    },
    {
      section:'Causal comparisons',
      title:'Why does leaving a variable out change the slope?',
      body:[
        'A store can sell more because it advertised or because local demand was strong. If high-demand stores advertise less, the advertised and unadvertised stores start with different sales prospects. Their raw difference combines two effects.',
        'Check both links. Does demand affect sales at a fixed advertising level? Does the mix of high-demand stores differ by advertising status? Change either link in the example and watch what happens to the observed difference.'
      ],
      question:'Now suppose advertising is assigned at random. Local demand still raises sales. Why does omitting demand no longer create systematic bias in the simple slope across assignments?',
      choices:['Random assignment removes the effect of demand on sales.','Random assignment separates advertising assignment from baseline demand, so the expected baseline difference is zero.','Every random assignment puts exactly the same number of high-demand stores in each arm.'],
      answer:1,feedback:['Randomising ads changes who receives ads. Local demand can still affect sales.',null,'A particular draw may have a chance imbalance. Think about the average over draws.'],
      hint:'Which pair does random assignment make independent: advertising and demand, or demand and sales?',
      solution:['Advertising assignment is independent of baseline demand. Averaging over assignments, higher underlying demand cannot systematically favour one arm. Demand can still raise sales, and one realised random split can still have an imbalance.'],
      related:['/quizzes/3#step-5','Try the advertising and local demand question']
    },
    {
      section:'Causal comparisons',
      title:'Which two groups does this coefficient compare?',
      body:[
        'With an intercept and indicators for warm and hot days, cool days are the reference. The intercept is the cool-day mean. Each indicator coefficient measures its group’s difference from that reference.',
        'To compare two non-reference groups, write down both fitted means and subtract. Changing the reference changes the coefficient labels. The fitted means, and the difference you want, stay the same.'
      ],
      question:'Suppose mean sales are 20 on cool days, 30 on warm days and 26 on hot days. With cool as the reference, which statement tests whether warm and hot days have equal mean sales?',
      choices:['Test βhot = 0, since hot is the group of interest.','Test βhot = βwarm. The estimated hot-minus-warm difference is −4.','Test βhot + βwarm = 0. The two coefficients must cancel.'],
      answer:1,feedback:['With cool as reference, βhot compares hot with cool.',null,'Equality of two fitted values means their difference equals zero.'],
      hint:'Subtract (intercept + warm coefficient) from (intercept + hot coefficient).',
      solution:['With cool as reference, βhot is estimated as 26 − 20 = 6 and βwarm as 30 − 20 = 10. Their difference is −4. Testing equality means testing βhot − βwarm = 0. With warm as reference, the hot coefficient itself estimates −4.'],
      related:['/quizzes/2#step-6','Try the campus bakery question']
    },
    {
      section:'Causal comparisons',
      title:'What makes an instrument credible?',
      body:[
        'Suppose invitations encourage students to use a library. Relevance asks whether an invitation changes use. Independence asks whether the invitation groups would otherwise have comparable potential outcomes and take-up types. Exclusion asks whether the invitation affects reading scores only through library use.',
        'Change who gets the invitation and what it contains. The first stage can stay strong in all four cases. To interpret the Wald ratio as an attendance effect for compliers, we also need no defiers and the usual assumptions of well-defined treatment and no spillovers.'
      ],
      question:'Teachers send invitations to especially motivated readers. Motivation raises scores. The invitation increases library use and carries no reading material. Which assumption is threatened by the teachers’ selection?',
      choices:['Relevance, because motivated readers score higher.','Exclusion, because the invitation is associated with motivation.','Independence, because the groups already differ in a determinant of reading scores.'],
      answer:2,feedback:['The question states that the invitation increases library use.','A pre-existing difference between groups is different from the invitation itself causing scores to change directly.',null],
      hint:'Would invited and uninvited students have comparable expected scores even if neither group used the library?',
      solution:['Selection on motivation threatens independence. Even with a genuine first stage and no direct effect of the invitation, the score gap can reflect baseline motivation as well as the effect of library use. Dividing that gap by the first stage does not remove the selection component.'],
      related:['/quizzes/3#step-6','Try the classroom location question']
    }
  ]
};
