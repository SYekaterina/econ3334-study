window.FINAL_TUTORIAL = {
  title: "Review",
  summary: "Work through classroom examples, time-series models, and additional problems on experimental design and causal inference.",
  steps: [
    {
      title: "Did the workshop lower scores?",
      body: [
        "Tutors chose which students attended a skills workshop. Afterwards, everyone sat the same 20-question test. Attendees averaged 7 correct answers and non-attendees averaged 9.",
        "Calculate the observed gap in points, taking attendees minus non-attendees. Then decide what this comparison lets you say about the workshop."
      ],
      question: "Which statement is supported by these two means?",
      choices: [
        "Attending reduced the attendees’ scores by two points on average.",
        "Attendees scored two points lower on average. The tutors may have selected students who would have scored lower anyway.",
        "Every attendee would have answered two more questions correctly by staying home."
      ],
      answer: 1,
      hint: "Suppose tutors gave first priority to students who needed extra help. Whose score would you need to know to find the effect on those students?",
      solution: [
        "The observed difference is 7 − 9 = −2 points. The tutors’ choices can affect who appears in each group before the workshop has any effect.",
        "To measure the benefit for attendees, compare their actual mean of 7 with the mean those same students would have earned without the workshop. The 9 comes from a different group of students. The next exercise shows exactly how that distinction changes the conclusion."
      ],
      extra: {
        question: "Suppose attendees would have scored 5 without the workshop. How much did it help them, and why do they still finish behind?",
        solution: "Attending raised their score by 7 − 5 = 2 points on average. They would have started 5 − 9 = −4 points behind the other group without the workshop. Gaining two points closes half that gap."
      }
    },
    {
      title: "Who would have scored what?",
      body: [
        "This imaginary table shows each student’s potential score under both assignments. A and B attended the workshop. C and D stayed home. In a real dataset, you would see one of the two scores per person.",
        "Pick the four scores a tutor would actually record. Then use both columns to study the effects. ATE means the average treatment effect for all four students. ATT means the average treatment effect for the attendees."
      ],
      table: {
        headers: ["Student", "Attended?", "With workshop", "Without workshop"],
        rows: [["A", "Yes", "6", "4"], ["B", "Yes", "8", "6"], ["C", "No", "9", "8"], ["D", "No", "11", "10"]]
      },
      question: "Enter the ATE, the ATT, and the selection difference in points. For selection, compare the two groups using their scores without the workshop.",
      fields: [
        { label: "ATE (points)", value: 1.5, tolerance: 0.001 },
        { label: "ATT (points)", value: 2, tolerance: 0.001 },
        { label: "Selection difference (points)", value: -4, tolerance: 0.001 }
      ],
      hint: "For a treatment effect, subtract within each row. For selection, stay in the last column and compare the mean of A and B with the mean of C and D.",
      solution: [
        "A tutor would record 6, 8, 8 and 10. The four within-person gains are 6 − 4 = 2, 8 − 6 = 2, 9 − 8 = 1 and 11 − 10 = 1.",
        "The ATE is (2 + 2 + 1 + 1)/4 = 1.5. The ATT averages the gains for A and B only, giving (2 + 2)/2 = 2.",
        "Without the workshop, A and B would average 5 and C and D would average 9. Selection therefore contributes 5 − 9 = −4. The observed gap equals ATT + selection difference = 2 − 4 = −2 points. Every student benefits even though the observed gap is negative."
      ],
      extra: {
        question: "If beginners were the only students who attended and experienced students were the only ones who stayed home, could you estimate the ATT by comparing students with the same experience?",
        solution: "There would be no untreated beginners to compare with the treated beginners. Matching on experience would require projecting beyond the available comparison group. This is a lack of overlap, also called a common-support problem."
      }
    },
    {
      title: "Which lottery belongs in the test?",
      body: [
        "Eight students put their names in a hat. Exactly four win workshop places. Test the sharp null that the workshop changes nobody’s score. There are 70 equally likely ways to award the places, and eight give a gap at least as large in absolute value as the observed gap.",
        "Imagine redrawing the names while keeping each person’s test score fixed. Think about why the sharp null permits that and why eight independent coin flips would generate a different set of assignments."
      ],
      question: "What is the two-sided Fisher randomisation p-value? Enter a decimal to three places, then compare it with 0.05.",
      fields: [{ label: "Two-sided p-value", value: 8 / 70, tolerance: 0.0005 }],
      hint: "Divide the number of draws at least as extreme in either direction by the total number of possible draws. Both tails are already in the count of eight.",
      solution: [
        "Exactly four people win in every draw. Under the sharp null, each student would earn the same score whichever students were drawn. Holding scores fixed and reassigning four labels therefore reproduces the original experiment.",
        "The two-sided p-value is 8/70 ≈ 0.114. It exceeds 0.05, so we fail to reject the sharp null at 5%. An independent coin flip for each student could allocate anywhere from zero to eight places, including outcomes the original lottery ruled out.",
        "A null of zero average effect is weaker. Positive effects for some students and negative effects for others could average to zero. In that case, moving a workshop place could change a student’s score."
      ],
      extra: {
        question: "A new lottery has 20 beginners, 40 experienced students and 30 places. How would you ensure the same experience mix in both groups?",
        solution: "Draw 10 of the 20 beginners and 20 of the 40 experienced students. The selected and unselected groups each contain 10 beginners and 20 experienced students. A randomisation test for this design repeats the two draws within their respective groups."
      }
    },
    {
      title: "Is the return above 5%?",
      body: [
        "A regression of log hourly pay on years of training gives a slope of 0.068 with standard error 0.010. Before seeing the data, the economist asked whether the slope exceeds 0.050.",
        "Use the supplied 5% critical values: 1.6 for the planned upper-tail test and 2 for a two-sided test. Use two standard errors for an approximate two-sided 95% confidence interval."
      ],
      question: "Test the 0.050 benchmark and calculate the confidence interval for the slope. Which test rejects that benchmark?",
      fields: [
        { label: "t-statistic", value: 1.8, tolerance: 0.001 },
        { label: "Lower 95% limit (log points)", value: 0.048, tolerance: 0.0005 },
        { label: "Upper 95% limit (log points)", value: 0.088, tolerance: 0.0005 }
      ],
      hint: "The numerator of the test statistic is the estimate minus the hypothesised value. Centre the interval on the estimate.",
      solution: [
        "For H₀: β ≤ 0.050 against H₁: β > 0.050, test at the boundary 0.050. The statistic is (0.068 − 0.050)/0.010 = 1.8. It exceeds 1.6, so the planned upper-tail test rejects.",
        "The two-sided 95% interval is 0.068 ± 2 × 0.010 = [0.048, 0.088]. It contains 0.050. Equivalently, |1.8| falls below 2, so the two-sided test fails to reject equality with 0.050.",
        "The upper-tail test assigns its entire rejection region to the direction specified in advance. Choosing that tail only after seeing a positive estimate would change the false-positive rate."
      ],
      extra: {
        question: "A café’s 95% confidence interval for the extra orders from an additional shift is [1, 5] orders per day. It needs six extra orders to break even. What does the interval tell the manager?",
        solution: "The interval lies entirely above zero, supporting a positive average effect. Its upper limit of five is still one order below the break-even point. Evidence of a gain and evidence of a gain large enough to pay for the shift answer two different questions."
      }
    },
    {
      title: "Which control belongs in the regression?",
      body: [
        "Workers with higher baseline ability seek more training and earn more at a given amount of training. Training also helps workers become supervisors, and supervisors earn more. The economist wants the total effect of training on pay."
      ],
      question: "Which choice addresses the confounding described here while preserving the promotion route?",
      choices: [
        "Adjust for later occupation only, since it predicts pay.",
        "Adjust for baseline ability and for later occupation to estimate the total effect.",
        "Adjust for baseline ability and leave later occupation free to change with training."
      ],
      answer: 2,
      hint: "Place ability, training, promotion and pay in time order. Which variable can influence both training and pay? Which one can training itself change?",
      solution: [
        "At a given training level, higher ability predicts higher pay. Higher ability also predicts more training. Omitting ability gives the training coefficient credit for some of the pay difference associated with ability. The bias is upward in this example.",
        "Training can increase pay by helping a worker become a supervisor. Holding later occupation fixed removes this route from the comparison. It would answer a different question from the total effect.",
        "A causal comparison after adjusting for ability also requires comparable workers at different training levels and adequate control of other confounders."
      ],
      extra: {
        question: "In a randomised training offer, adding last year’s earnings changes the offer estimate from 5 to 4 and its standard error from 2 to 1. What is the adjusted approximate 95% interval?",
        solution: "The adjusted interval is 4 ± 2 × 1 = [2, 6]. Last year’s earnings precede the offer. They can explain variation in later earnings, reduce the standard error and account for chance differences between assignment groups. Both models target the effect of the offer."
      }
    },
    {
      title: "Which team gained more from the offer?",
      body: [
        "A cinema randomly offers a popcorn voucher within its returning-member and new-member groups. The table reports mean spending in dollars.",
        "Fit spending = b₀ + b₁ Offer + b₂ New + b₃ (Offer × New). Each indicator equals one when its label applies and zero otherwise."
      ],
      table: { headers: ["Membership", "No offer", "Offer"], rows: [["Returning", "$24", "$28"], ["New", "$16", "$26"]] },
      question: "Find the two within-group offer effects. Then subtract the returning-member effect from the new-member effect to find the interaction.",
      fields: [
        { label: "Returning members ($)", value: 4, tolerance: 0.001 },
        { label: "New members ($)", value: 10, tolerance: 0.001 },
        { label: "Interaction ($)", value: 6, tolerance: 0.001 }
      ],
      hint: "Subtract within each row before comparing rows. For new members, switching Offer from zero to one also switches Offer × New from zero to one.",
      solution: [
        "Returning members spend 28 − 24 = $4 more with the offer, so b₁ = 4. New members spend 26 − 16 = $10 more. Their offer effect is b₁ + b₃.",
        "The interaction is 10 − 4 = $6. It measures how much larger the offer effect is for new members. Equal offer effects therefore mean H₀: b₃ = 0.",
        "The intercept is 24. Without an offer, new members spend 16 − 24 = −$8 relative to returning members, giving b₂ = −8. You can recover the new-member mean with an offer as 24 + 4 − 8 + 6 = $26."
      ],
      extra: {
        question: "Among customers who received vouchers, new members spent $26 and returning members spent $28. Does the −$2 gap measure the causal effect of becoming a new member?",
        solution: "Membership was already determined when the voucher lottery took place. The −$2 describes a difference between two groups of customers. Random assignment within each group supports the within-row offer effects of $4 and $10."
      }
    },
    {
      title: "Can three cats have four coefficients?",
      body: [
        "Mochi, Nori and Miso each had their playtime recorded on two days. Fit a separate indicator for each cat with no intercept. Every row in the dataset belongs to exactly one cat."
      ],
      table: { headers: ["Cat", "Day 1 (min)", "Day 2 (min)"], rows: [["Mochi", "32", "48"], ["Nori", "49", "61"], ["Miso", "64", "76"]] },
      question: "Which coefficient does OLS assign to each cat in the no-intercept regression?",
      fields: [
        { label: "Mochi (min/day)", value: 40, tolerance: 0.001 },
        { label: "Nori (min/day)", value: 55, tolerance: 0.001 },
        { label: "Miso (min/day)", value: 70, tolerance: 0.001 }
      ],
      hint: "For a Mochi observation, the other two indicators are zero. Choose the single prediction that minimises squared error for Mochi’s two days. Repeat for each cat.",
      solution: [
        "Each coefficient is a within-cat mean. Mochi averages (32 + 48)/2 = 40 minutes, Nori averages 55 minutes and Miso averages 70 minutes.",
        "The three indicator columns sum to one in every row. An intercept is also a column of ones, so adding it leaves four coefficients that the data cannot determine separately.",
        "To use an intercept, choose Mochi as the reference and omit its indicator. The intercept is 40. Nori’s coefficient is 55 − 40 = 15 and Miso’s is 70 − 40 = 30. Each fitted mean stays the same."
      ],
      extra: {
        question: "Suppose the variances of the Nori and Miso coefficient estimates are 9 and 16, and their covariance is 8. What are the estimated Nori-minus-Miso difference and its standard error?",
        solution: "The difference is 15 − 30 = −15 minutes. Its variance is 9 + 16 − 2 × 8 = 9, so its standard error is 3 minutes. With Miso as the reference, Nori’s coefficient would report that same −15-minute difference directly."
      }
    },
    {
      title: "What does an invitation identify?",
      body: [
        "A random half of the students receive an invitation to a revision session. Everyone chooses whether to attend and takes the same mock exam. An invitation can affect scores only through attendance, nobody is discouraged from attending by an invitation, and there are no spillovers.",
        "Think of three types: students who would always attend, students who would never attend, and students who attend only when invited (compliers). Estimate each type per 100 students, then compare the changes in attendance and scores."
      ],
      table: { headers: ["Group", "Students", "Attended", "Mean score / 20"], rows: [["Uninvited", "100", "25", "8"], ["Invited", "100", "50", "9"]] },
      question: "Use invited minus uninvited throughout. Enter attendance as a proportion and both outcome effects in exam points.",
      fields: [
        { label: "Always-takers per 100", value: 25, tolerance: 0.001 },
        { label: "Never-takers per 100", value: 50, tolerance: 0.001 },
        { label: "Compliers per 100", value: 25, tolerance: 0.001 },
        { label: "First stage (proportion)", value: 0.25, tolerance: 0.0005 },
        { label: "Invitation effect (points)", value: 1, tolerance: 0.001 },
        { label: "Wald estimate (points)", value: 4, tolerance: 0.001 }
      ],
      hint: "Who attends even without an invitation? Who stays home even with one? For the Wald ratio, divide the change in mean score by the change in the attendance rate.",
      solution: [
        "With no defiers, the uninvited attendance rate estimates the share who always attend, 25%. Among invited students, 50% stay home, estimating the never-taker share. The remaining 25% are compliers.",
        "The invitation raises attendance by 0.50 − 0.25 = 0.25 and the mean score by 9 − 8 = 1 point. That one-point difference is the intention-to-treat effect (ITT) of the invitation.",
        "Under the stated assumptions, the score change comes through the quarter of students whose attendance changes. The Wald estimate is 1/0.25 = 4 exam points, the average effect of attending for those compliers. The lottery does not change attendance for always-takers or never-takers, so this ratio cannot recover either group’s attendance effect."
      ],
      extra: {
        question: "In the Oregon Medicaid lottery, selection gave people a chance to apply for coverage. It raised coverage by 0.247, and the estimated coverage effect for those induced to gain coverage was 0.41 additional emergency-department visits per person over about 18 months. What was the implied effect of the offer?",
        solution: "Multiply the first stage by the IV estimate: 0.247 × 0.41 ≈ 0.101 additional visits per person offered the opportunity. The 0.41 refers to people whose coverage changed because of the lottery. The smaller 0.101 averages over everyone offered the opportunity. Source: Taubman et al., Science (2014)."
      }
    },
    {
      title: "The invitation now includes a practice sheet",
      body: [
        "Keep the invitation lottery, but add a practice sheet that improves exam scores even for students who skip the session. The invited-minus-uninvited score gap remains +1 point and the attendance gap remains 0.25.",
        "The ratio still comes out to 4. Think about how a student who stays home can now benefit from being invited."
      ],
      question: "Which effect does the one-point mean score difference identify?",
      choices: [
        "The effect of attending the session for every student.",
        "The average effect of offering the whole package, including the practice sheet.",
        "The effect of attending for the students who attend because of the invitation."
      ],
      answer: 1,
      hint: "The lottery determines who gets both the invitation and the sheet. Could the lottery affect a score while leaving that student’s attendance unchanged?",
      solution: [
        "Random assignment still identifies the average effect of the package, +1 point. The sheet introduces a route from invitation to score that bypasses attendance. This violates the exclusion restriction.",
        "Dividing 1 by 0.25 gives the same arithmetic result as before, but the numerator now includes learning from the sheet. We cannot attribute the entire four points to attending the session.",
        "Independence is a separate condition. If motivated students requested invitations and motivation affected future scores, invitation status could be associated with potential scores even without a practice sheet."
      ],
      extra: {
        question: "In a follow-up with one instrument, the first-stage estimate is 0.20 with standard error 0.05. Find t and the equivalent F for testing a zero first stage. Can this resolve the exclusion problem?",
        solution: "t = 0.20/0.05 = 4. With one restriction and the same variance estimate, F = t² = 16. This supports a relationship between the offer and attendance. The first-stage regression contains no test of whether the practice sheet also raises exam scores directly."
      }
    },
    {
      title: "Do two valid instruments have to agree?",
      body: [
        "A transport benefit encourages training among workers who live far away. A fee waiver encourages workers who are short of cash. Both instruments are valid. They give log-pay estimates of 0.08 and 0.04 per extra year of training.",
        "Suppose the difference persists even with a very large sample. Consider whose training choices each offer changes. Then allow for sampling uncertainty: the transport estimate has standard error 0.03."
      ],
      question: "Use two standard errors to find the approximate 95% interval for the transport estimate. How could both instruments give different underlying returns?",
      fields: [
        { label: "Lower 95% limit (log points)", value: 0.02, tolerance: 0.0005 },
        { label: "Upper 95% limit (log points)", value: 0.14, tolerance: 0.0005 }
      ],
      hint: "Use 0.08 as the centre. A worker who cannot reach the training centre might respond to the travel benefit even if they could already afford tuition.",
      solution: [
        "The interval is 0.08 ± 2 × 0.03 = [0.02, 0.14] log points per extra year.",
        "The two offers may change training for different workers or induce different years of training. If gains vary across workers or years, these offers identify different average returns at the margins they change.",
        "Suppose OLS estimates 0.06. Seeing it inside the transport interval does not establish equality of the two returns. A formal comparison would need the uncertainty of the difference between estimates."
      ],
      extra: {
        question: "On the same sample and with the same regressors, OLS has a higher training R² than IV. Does that settle which estimate has a causal interpretation?",
        solution: "OLS chooses coefficients to minimise the in-sample sum of squared residuals, giving it a fit advantage by construction. If unobserved ability affects training and pay, OLS can fit well while its slope also captures differences in ability. A causal IV interpretation depends on the instrument and its assumptions."
      }
    },
    {
      title: "Which cutoff belongs to this test?",
      written: "A classmate says, ‘−2.2 is below −1.6, so reject the unit root.’ In two sentences, explain which cutoff applies and give your decision.",
      body: [
        "A bookshop tests for a unit root in log sales. The Dickey–Fuller statistic is −2.2. The 5% Dickey–Fuller cutoff supplied for this regression with an intercept is −2.9. The ordinary one-sided cutoff is −1.6.",
        "A classmate says, “−2.2 is below −1.6, so reject the unit root.” Write a two-sentence reply giving the appropriate cutoff and your 5% decision."
      ],
      question: "Locate the statistic by subtracting each cutoff from −2.2. A positive difference places the statistic to the right of that cutoff.",
      fields: [
        { label: "Statistic minus DF cutoff", value: 0.7, tolerance: 0.001 },
        { label: "Statistic minus ordinary cutoff", value: -0.6, tolerance: 0.001 }
      ],
      hint: "Under the unit-root null, the lagged level is nonstationary. Use the cutoff for that null distribution and this regression specification. The rejection region is in the left tail.",
      solution: [
        "The distances are −2.2 − (−2.9) = +0.7 and −2.2 − (−1.6) = −0.6. Using the ordinary cutoff would reverse the decision.",
        "A possible two-sentence reply: “Under the unit-root null the test statistic has a Dickey–Fuller distribution, so we use the supplied cutoff of −2.9. Since −2.2 lies to its right, we fail to reject a unit root at 5%.”",
        "Failure to reject leaves a unit root compatible with the data. For a simple random walk, today’s log sales equal yesterday’s log sales plus a white-noise shock. The first difference then equals the shock and is stationary."
      ],
      extra: {
        question: "Two price series each have a unit root, but the difference between them is stationary. What does that tell you about their long-run relationship?",
        solution: "They are cointegrated: a linear combination of the two I(1) series is I(0). Each price can wander over time, while their difference fluctuates around a stable level. A high R² from regressing one price on the other would not, by itself, establish this property."
      }
    }
  ]
};
