window.FINAL_TUTORIAL.steps.push(
  {
    section: "Experiments and causal inference",
    title: "Bound the effect when outcomes go missing",
    body: [
      "A city randomly offers an interview workshop to 100 jobseekers and assigns another 100 to control. A follow-up records whether each person found a job. Missing outcomes could be either employed or unemployed."
    ],
    table: {
      headers: ["Assigned group", "Assigned", "Reached", "Known to have found a job"],
      rows: [["Offer", "100", "80", "60"], ["Control", "100", "90", "54"]]
    },
    question: "First compare employment rates among the people reached. Then put the missing outcomes back into the denominators and find the smallest and largest possible offer-minus-control gaps. Enter all three differences in percentage points.",
    fields: [
      { label: "Gap among people reached (pp)", value: 15 },
      { label: "Smallest full-group gap (pp)", value: -4 },
      { label: "Largest full-group gap (pp)", value: 26 }
    ],
    hint: "For the smallest gap, give the missing people in the offer group their worst possible outcome and the missing people in the control group their best.",
    solution: [
      "Among people reached, employment is 60/80 = 75% after an offer and 54/90 = 60% in control. The gap is +15 percentage points.",
      "There are 20 missing outcomes in the offer group and 10 in control. The smallest full-group gap is 60/100 − 64/100 = −4 percentage points. The largest is 80/100 − 54/100 = +26 percentage points.",
      "These bounds describe what the unobserved outcomes could do to this sample’s difference. They include zero even before allowing for sampling uncertainty. Random assignment by itself does not guarantee comparable follow-up respondents."
    ]
  },
  {
    section: "Experiments and causal inference",
    title: "Choose the unit when neighbours share",
    body: [
      "Mochi and Nori share a room at a cat shelter. Volunteers introduce a new play routine for Mochi, and Nori often joins in. The shelter wants to estimate what happens to average playtime when it introduces the routine throughout a room. Rooms have equal numbers of cats, and cats and volunteers do not move between rooms during the study."
    ],
    question: "Which design best answers the shelter’s question?",
    choices: [
      "Randomly choose one cat per room and compare it with its room-mates. This separates each cat’s own response from all peer effects.",
      "Randomly assign whole rooms to the new or usual routine and compare their mean playtime, counting every cat in each room.",
      "Offer the routine to every room and compare cats who join with cats who prefer to watch."
    ],
    answer: 1,
    hint: "The policy changes an entire room. Which comparison keeps the benefit of random assignment and includes the way cats play together?",
    solution: [
      "Randomise rooms. Compare the average room mean in assigned rooms with the average in control rooms. This estimates the effect of rolling out the room-wide routine, including changes in how the cats play together.",
      "When one cat is treated individually, its room-mate can still be exposed. Comparing the two then mixes the effect of a cat’s own treatment with exposure through a peer. If volunteers or cats regularly crossed room boundaries, the room-level design would also need reconsideration."
    ]
  },
  {
    section: "Experiments and causal inference",
    title: "How many independent assignments?",
    body: [
      "A bank randomly assigns 48 branches to its old or new queue system. It observes 25 separate customers per branch. Customers in a branch share staff and daily operating conditions. Assume branches are independent.",
      "The estimated change in waiting time under the new system is −2.4 minutes. The standard error treating customers as independent is 0.4 minute. The branch-clustered standard error is 1.5 minutes."
    ],
    question: "How many branches receive a treatment assignment? Use the standard error appropriate for within-branch dependence and the supplied multiplier of 2 to form an approximate 95% confidence interval.",
    fields: [
      { label: "Number of assignment units", value: 48 },
      { label: "Lower endpoint (minutes)", value: -5.4, tolerance: 0.001 },
      { label: "Upper endpoint (minutes)", value: 0.6, tolerance: 0.001 }
    ],
    hint: "There are 1,200 customer observations, but each customer at the same branch inherits that branch’s assignment.",
    solution: [
      "The 48 branches are the assignment units. Using the branch-clustered standard error gives −2.4 ± 2 × 1.5 = [−5.4, 0.6] minutes. This interval includes zero.",
      "Using 0.4 would give [−3.2, −1.6] and a different test decision. That calculation ignores the possibility that wait times at the same branch move together. Changing the standard-error calculation leaves the point estimate at −2.4."
    ]
  },
  {
    section: "Experiments and causal inference",
    title: "Reweight the effect for a new population",
    body: [
      "A randomised free-bus-pass trial estimates how many extra trips people take each month. A neighbouring district plans to offer the same pass. Assume the effect within each type of rider carries over to the neighbouring district."
    ],
    table: {
      headers: ["Rider type", "Extra trips per month", "Trial share", "New district share"],
      rows: [["Occasional", "8", "70%", "25%"], ["Frequent", "2", "30%", "75%"]]
    },
    question: "Calculate the average effect in the trial and the predicted average effect in the new district.",
    fields: [
      { label: "Trial effect (trips per month)", value: 6.2, tolerance: 0.001 },
      { label: "New district effect (trips per month)", value: 3.5, tolerance: 0.001 }
    ],
    hint: "Multiply each effect by the corresponding share in the population you want to describe, then add the two contributions.",
    solution: [
      "Trial: 0.70 × 8 + 0.30 × 2 = 6.2 extra trips per month. New district: 0.25 × 8 + 0.75 × 2 = 3.5 extra trips. The larger gain belongs to occasional riders, who make up a smaller share in the new district.",
      "Random assignment supports the comparison within the trial. Extending the result also needs a reason to believe the group-specific effects carry over. A much sparser bus network in the new district could change the response even among occasional riders."
    ]
  },
  {
    section: "Experiments and causal inference",
    title: "Compare two active treatment arms",
    body: [
      "A provider randomly assigns subscribers to no reminder, an email, or a text message. The mean bill paid on time is HK$110 with no reminder, HK$118 with an email and HK$115 with a text. A regression includes an intercept and separate email and text indicators, using no reminder as the reference."
    ],
    question: "What are the two indicator coefficients? If the provider switches from email to text, what is the estimated change in the amount paid on time?",
    fields: [
      { label: "Email coefficient (HK$)", value: 8 },
      { label: "Text coefficient (HK$)", value: 5 },
      { label: "Text minus email (HK$)", value: -3 }
    ],
    hint: "Both coefficients compare an active treatment with the same control group. To compare the two active treatments, take the difference in their fitted means.",
    solution: [
      "The intercept is 110. Email adds 118 − 110 = HK$8 and text adds 115 − 110 = HK$5. Replacing email with text changes the mean by 115 − 118 = −HK$3. A test of equal reminder effects would test whether the text coefficient minus the email coefficient equals zero.",
      "Coding the three groups as 0, 1 and 2 with one slope would force both steps to be equally large. Here the first step is +8 and the second is −3. Separate indicators let the experiment reveal that pattern."
    ]
  },
  {
    section: "Experiments and causal inference",
    title: "Use a supply shift to read demand",
    body: [
      "An unexpected delivery subsidy lowers suppliers’ costs in some isolated produce markets. Consumers do not receive the subsidy. Assume eligibility is independent of local demand shocks, the subsidy affects shoppers’ purchases only through price, and the markets share a linear demand slope.",
      "Compared with otherwise comparable markets, the subsidy reduces the equilibrium price from HK$12 to HK$10 per kilo and raises quantity from 80 to 90 kilos per day."
    ],
    question: "Using subsidy markets minus other markets, calculate the first-stage price change, the reduced-form quantity change and the IV estimate of the demand slope.",
    fields: [
      { label: "Price difference (HK$ per kilo)", value: -2 },
      { label: "Quantity difference (kilos per day)", value: 10 },
      { label: "Demand slope (quantity change per unit of price)", value: -5 }
    ],
    hint: "Changing suppliers’ costs shifts the supply curve. If demand stays in place, the new equilibrium traces out a second point on that same demand curve.",
    solution: [
      "The price change is 10 − 12 = −2 and the quantity change is 90 − 80 = 10. The ratio is 10/(−2) = −5. Under the assumptions, a HK$1 increase in the price per kilo reduces quantity demanded by five kilos per day.",
      "An ordinary correlation between equilibrium price and quantity mixes movements caused by demand and supply shocks. The subsidy isolates the movements driven by supply. If it also advertised the product to shoppers, a demand shift could enter the numerator."
    ]
  },
  {
    section: "Experiments and causal inference",
    title: "Carry a control through two-stage least squares",
    body: [
      "A lottery offers extra training hours. Z is the offer indicator and C is a pre-lottery certificate indicator. A researcher uses Z as an instrument for hours and includes C as a control. The fitted first stage is Hourŝ = 10 + 2Z + C.",
      "For one worker, Z = 1, C = 1, actual training is 12 hours and hourly pay is HK$26. The estimated structural wage equation is Wage = 3 + 2 × Hours + 1 × C + error."
    ],
    question: "What fitted training value goes into the second-stage regression for this worker? What structural residual should the IV variance calculation use?",
    fields: [
      { label: "Fitted training (hours)", value: 13 },
      { label: "Structural residual (HK$ per hour)", value: -2 }
    ],
    hint: "Use predicted hours for the second-stage regressor. To recover the disturbance in the original wage equation, evaluate that equation using the hours actually taken.",
    solution: [
      "The first stage predicts 10 + 2 × 1 + 1 = 13 hours. The second stage regresses pay on fitted hours and the baseline certificate. For the structural residual, use actual hours: 26 − (3 + 2 × 12 + 1) = −2.",
      "Plugging 13 into the wage equation gives a different residual, −4. An ordinary regression summary for pay on fitted hours and C can reproduce the two-stage coefficient estimates, but its usual standard errors use the wrong residuals. An IV procedure supplies the appropriate uncertainty calculation."
    ]
  }
);
