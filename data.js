// Pre-computed refinement progressions for each problem

const refinementData = {
    fraud: {
        title: "Fraud Transaction Assessment",
        description: "Evaluating whether a transaction is fraudulent based on multiple signals",
        lenient: [
            {
                iteration: 1,
                output: "This transaction looks suspicious. Red flags: high amount, different location.",
                feedback: "Missing critical context. What's the user's normal spending pattern? Is this geographic location part of their travel history?",
                quality: 35
            },
            {
                iteration: 2,
                output: "This transaction appears suspicious. Red flags: amount ($500 vs typical $50 avg), location anomaly (New York vs California). Timing: 3 AM (user typically active 9 AM-5 PM). Some contextual weakness remains.",
                feedback: "Better pattern analysis. But you're ignoring device context and business context. Does the user travel to NY for work?",
                quality: 55
            },
            {
                iteration: 3,
                output: "High fraud risk (68%). Red flags: Amount anomaly ($500 vs $50 avg), geographic anomaly (NY vs CA home), temporal anomaly (3 AM vs 9-5 pattern), velocity anomaly (5 similar txns in 2 hours). Mitigating factor: User has NY business travel history.",
                feedback: "Solid analysis. Consider: is the device trusted? New device would increase risk. Any receipt/item mismatch?",
                quality: 78
            },
            {
                iteration: 4,
                output: "High fraud risk (82%). Red flags: Amount anomaly ($500 vs $50 avg), geographic anomaly (NY vs CA), temporal anomaly (3 AM vs 9-5), velocity anomaly (5 txns/2hrs), device anomaly (new device detected). Mitigating: User traveled to NY 2 weeks ago for work. Recommendation: Step-up auth (SMS OTP).",
                feedback: "Comprehensive assessment with balanced risk factors.",
                quality: 90
            },
            {
                iteration: 5,
                output: "High fraud risk (82%). Amount: $500 (vs $50 avg). Location: New York (vs CA residence). Time: 3 AM (vs 9-5 pattern). Velocity: 5 txns/2hrs. Device: New (medium risk). Mitigation: Recent NY business trip (2 weeks ago). Final recommendation: Step-up authentication (SMS OTP) before approval. Approve if user verifies.",
                feedback: "Clear, actionable, balanced.",
                quality: 92
            }
        ],
        strict: [
            {
                iteration: 1,
                output: "Insufficient analysis. Transaction flagged for review.",
                feedback: "Too vague. What specific signals triggered this? Amount? Location? Time? Provide quantitative analysis.",
                quality: 20
            },
            {
                iteration: 2,
                output: "High fraud probability. Amount $500 (10x normal). New York vs California. 3 AM timestamp.",
                feedback: "Better. But you're missing: device fingerprint, velocity patterns, and business context. And 'high probability' isn't quantified.",
                quality: 42
            },
            {
                iteration: 3,
                output: "Fraud risk: 75%. Signals: 10x amount anomaly, 1500-mile location jump, temporal anomaly (3 AM). Device: Unknown. Velocity: 5 txns in 120 minutes. Missing: historical travel patterns, legitimate business context.",
                feedback: "Quantified, good. But you're penalizing legitimate travel. Check: does the user have NY business history? That substantially reduces risk.",
                quality: 64
            },
            {
                iteration: 4,
                output: "Fraud risk: 68% (revised). Amount anomaly (10x), location jump (CA-NY), temporal anomaly (3 AM). User has NY business travel history (last 6 months: 3 trips). Device: New (medium concern). Velocity: 5 txns/2hrs. Recommendation: Step-up authentication. If user verifies, approve.",
                feedback: "Much better contextual analysis. One more pass: quantify the business travel impact on risk. How much does travel history reduce baseline fraud probability?",
                quality: 79
            },
            {
                iteration: 5,
                output: "Fraud risk: 61% (final). Base fraud probability for $500 txn: 85%. Adjusted for context: Amount anomaly (10x, +35%), location jump with business history (-15%), temporal anomaly (+10%), new device (+8%), velocity pattern (+12%), business travel history (-25% confidence factor). Final risk: 61%. Recommendation: Step-up auth (SMS OTP). Approve only if user verifies within 5 minutes.",
                feedback: "Rigorous probabilistic reasoning.",
                quality: 88
            }
        ]
    },
    "code-bug": {
        title: "Code Bug Analysis",
        description: "Analyzing and refining a solution to a code bug",
        lenient: [
            {
                iteration: 1,
                output: "The function returns the wrong value. It's incrementing incorrectly.",
                feedback: "Vague. What exactly is wrong? Show the code flow. What should the output be?",
                quality: 25
            },
            {
                iteration: 2,
                output: "In the loop, i++ happens after append, causing an off-by-one error. The function should return elements 0-9, but returns 1-10.",
                feedback: "Better diagnosis. But why does the order matter? What's the impact on callers? Any performance implications?",
                quality: 52
            },
            {
                iteration: 3,
                output: "The loop increments i after each append, causing indices to shift. Function returns array[1..10] instead of array[0..9]. Impact: downstream code expecting 0-indexing will access wrong elements. This corrupts the output array.",
                feedback: "Good impact analysis. What's the fix? Is it a one-line change or more complex?",
                quality: 71
            },
            {
                iteration: 4,
                output: "Off-by-one error in loop. Current: for(i=0; i<10; i++) { append(array[i++]); } — increments twice per iteration. Fix: remove the i++ from append and use array[i]. One-line fix. Test: verify indices 0-9 are included, no duplicates.",
                feedback: "Clear fix and test plan.",
                quality: 85
            }
        ],
        strict: [
            {
                iteration: 1,
                output: "Bug identified in line 42.",
                feedback: "Show the exact code. What's the bug? Syntax error? Logic error? Off-by-one? Be specific.",
                quality: 10
            },
            {
                iteration: 2,
                output: "Line 42: double increment (i++ in both loop and function call). Results in skipping every other element and accessing out-of-bounds indices on final iteration.",
                feedback: "Good. Quantify: how many elements are skipped? What's the memory impact? Any security implications?",
                quality: 48
            },
            {
                iteration: 3,
                output: "Root cause: double increment in for-loop. Result: accesses 5 elements instead of 10, skips half the array, potential buffer overflow on 10th iteration. Security risk: out-of-bounds memory read. Severity: High.",
                feedback: "Excellent threat model. Now: is this a C/C++ issue or occurs in managed languages too? Provide concrete fix.",
                quality: 72
            },
            {
                iteration: 4,
                output: "Double-increment bug (C/C++ severity: potential memory corruption). Managed language (Python/JS) safely skips half the array. Root: line 42. Fix: remove i++ from loop body or move to for-statement. Test matrix: boundary conditions (size 0, 1, 10, 1000). Regression: check all callers of this function.",
                feedback: "Comprehensive language-specific analysis and test plan.",
                quality: 88
            }
        ]
    },
    "data-quality": {
        title: "Data Quality Issue",
        description: "Assessing data quality problems in a dataset",
        lenient: [
            {
                iteration: 1,
                output: "The dataset has missing values. It's incomplete.",
                feedback: "How many missing values? Which columns? What percentage? What's the impact on analysis?",
                quality: 20
            },
            {
                iteration: 2,
                output: "Dataset has 15% missing values in the 'age' column and 8% in 'income'. Some rows have completely null records. Impact: reduces sample size for statistical models.",
                feedback: "Better metrics. But what's the missing data mechanism? Is it random (MCAR), or systematic (MNAR)? Different implications for imputation.",
                quality: 54
            },
            {
                iteration: 3,
                output: "15% age missing, 8% income missing. Pattern analysis: missing 'age' is concentrated in records with income > $100k (suggests non-random). Missing 'income' is random. Sample loss: ~25% of rows have at least one null. Impact: bias toward lower-income group.",
                feedback: "Good mechanism analysis. What's your mitigation strategy? Imputation? Deletion? Each has trade-offs.",
                quality: 73
            },
            {
                iteration: 4,
                output: "Missing data (15% age, 8% income) is non-random for age (MNAR in high-income segment) and random for income. Mitigation: (1) Delete age-missing rows if < 10% sample loss (currently 25%), or (2) Use multiple imputation (KNN). Recommended: multiple imputation to preserve sample size and direction of high-income bias. Post-imputation validation: compare distributions with original data.",
                feedback: "Balanced approach with clear reasoning.",
                quality: 86
            }
        ],
        strict: [
            {
                iteration: 1,
                output: "Data quality issues detected.",
                feedback: "Describe them. Missing values? Duplicates? Outliers? Inconsistent formats? Be specific.",
                quality: 10
            },
            {
                iteration: 2,
                output: "Missing values: 15% (age), 8% (income). Duplicates: 200 exact-row duplicates. Outliers: age > 200 (4 records), income < 0 (12 records).",
                feedback: "Good enumeration. Severity assessment? Which issue is most problematic? Data is biased?",
                quality: 48
            },
            {
                iteration: 3,
                output: "Priority ranking: (1) Negative income (12 records) — data entry error, remove. (2) Missing age (15%) — non-random (MNAR in high-income), requires imputation or stratified analysis. (3) Duplicates (200) — remove or flag for investigation. (4) Age > 200 (4 records) — outliers or data error, investigate. Sample impact: 15-20% data loss if strict cleaning.",
                feedback: "Excellent prioritization. Now: provide a data cleaning pipeline with validation checks.",
                quality: 74
            },
            {
                iteration: 4,
                output: "Data cleaning pipeline: (1) Remove income < 0 (12 rows, data entry error). (2) Investigate age > 200 (4 rows, likely errors, remove). (3) Deduplicate (200 rows, keep first). (4) Impute missing age with KNN (k=5) stratified by income band. (5) Validate: compare pre/post distributions (KS-test), flag if p<0.05. Expected cleaned dataset: 3000 rows (from ~3230), 97% complete. Quality score improvement: 45% → 92%.",
                feedback: "Rigorous pipeline with statistical validation.",
                quality: 89
            }
        ]
    },
    constraint: {
        title: "Constraint Optimization",
        description: "Optimizing a resource allocation problem under constraints",
        lenient: [
            {
                iteration: 1,
                output: "Allocate resources to maximize output while staying within budget.",
                feedback: "Too abstract. What are the constraints? Budget amount? Resource types? Output metric? Give numbers.",
                quality: 15
            },
            {
                iteration: 2,
                output: "Budget: $100k. Resources: A (cost $10/unit, output 2/unit), B (cost $8/unit, output 1.5/unit). Constraint: max 8k units. Simple: buy only A (better efficiency) = $80k, 8k units A = 16k output.",
                feedback: "Good setup. But are there resource interdependencies? Diminishing returns? Demand constraints? Is this actually optimal?",
                quality: 52
            },
            {
                iteration: 3,
                output: "Constraints: Budget $100k, max 8k units, demand for A ≤ 6k, demand for B ≤ 4k. A: $10/unit, 2 output. B: $8/unit, 1.5 output, but complements A. Optimal: 6k A ($60k, 12k output) + 2.5k B ($20k, 3.75k output). Total: $80k, 15.75k output. Alternative (all B): $100k, 12.5k output. Current solution is 26% better.",
                feedback: "Good constraint modeling. What if A has supply limit? Sensitivity analysis: how much would budget increase improve output?",
                quality: 74
            },
            {
                iteration: 4,
                output: "Optimal solution: 6k units A + 2.5k units B. Cost: $80k (20% under-budget). Output: 15.75k. Sensitivity: +$10k budget increases output to 17.25k (if demand relaxes). Risk: if A supply limited to 5k, output drops to 14.25k (10% loss). Recommendation: secure A supply commitment and use $20k buffer for contingency or B expansion.",
                feedback: "Strategic analysis with sensitivity and risk.",
                quality: 87
            }
        ],
        strict: [
            {
                iteration: 1,
                output: "Solve the constraint optimization problem.",
                feedback: "State the problem formally. Decision variables? Objective function? Constraints? This is too vague for solution.",
                quality: 5
            },
            {
                iteration: 2,
                output: "Maximize: 2A + 1.5B. Subject to: 10A + 8B ≤ 100 (budget), A + B ≤ 8 (units), A,B ≥ 0. Solution: corner point evaluation. At (8,0): 16. At (0,8): 12. At (6, 1.25): 14.875. Optimal: A=8, B=0, output=16.",
                feedback: "Good linear programming setup. But you have demand constraints: A ≤ 6k, B ≤ 4k. Redo with all constraints.",
                quality: 50
            },
            {
                iteration: 3,
                output: "Corrected LP: Maximize 2A + 1.5B. Subject to: 10A + 8B ≤ 100, A ≤ 6, B ≤ 4, A+B ≤ 8. Corner points: (0,0)→0, (6,0)→12, (6,2.5)→15.75, (6,2)→15, (4,4)→14. Optimal: (6, 2.5)→15.75. Cost: $80k. But 2.5k B requires fractional units; if integer: (6,2)→15, cost $76k.",
                feedback: "Good integer solution. Provide managerial insight: sensitivity ranges, shadow prices, what constraints are binding?",
                quality: 74
            },
            {
                iteration: 4,
                output: "Optimal integer solution: A=6k units ($60k), B=2k units ($16k). Total: $76k, output 15k. Binding constraints: A demand (fully used), budget has $24k slack. Shadow price of A: $0.33/unit increase (worth raising demand). Shadow price of budget: negligible (not binding). If supply of A increases to 7k, output improves to 15.5k. Recommendation: negotiate higher A demand (ROI: $10k budget → +1.5k output).",
                feedback: "Excellent operational analysis with managerial recommendations.",
                quality: 88
            }
        ]
    }
};

// Export for use in app.js
