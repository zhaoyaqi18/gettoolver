// 健康/生活计算工具分类数据
export const HEALTH_TOOLS = [
  {
    slug: 'labprivacy',
    name: 'LabPrivacy',
    tagline: 'Check blood test values against reference ranges — 100% private, runs entirely in your browser.',
    url: 'https://labprivacy.com',
    is_own_product: true,
    pricing: 'free',
    requires_signup: false,
    local_processing: true,
    rating: 4.6,
    rating_note: 'Personal hands-on rating (2026-08). Instant local reference-range lookup across 24 common lab tests.',
    pros: [
      'Your lab values never leave your browser — 100% local processing',
      '24 common tests: CBC, lipids, glucose, liver, kidney, thyroid, iron, electrolytes',
      'Unit conversion built in (mmol/L ⇄ mg/dL)',
      'No sign-up, no upload, free',
    ],
    cons: [
      'Reference ranges vary by laboratory — always check your own report',
      'Educational reference only, not a diagnostic tool',
    ],
    best_for: 'Users who just got a blood test report and want to quickly check what each value means against typical ranges — without uploading sensitive health data anywhere.',
    not_for: 'Users seeking medical diagnosis or treatment advice.',
    tags: ['health', 'blood-test', 'lab-values', 'reference-range', 'local', 'privacy', 'free'],
    added_date: '2026-08-04',
    updated_date: '2026-08-04',
    comparisons: [],
  },
  { slug: 'bmi', name: 'BMI Calculator', tagline: 'Calculate your Body Mass Index and understand the categories.', url: 'https://www.calculator.net/bmi-calculator.html', is_own_product: false, pricing: 'free', requires_signup: false, local_processing: false, rating: 4.1, rating_note: 'Personal hands-on rating (2026-08). Simple BMI with clear category breakdown.', pros: ['Instant BMI calculation', 'Free, no account', 'Clear categories'], cons: ['BMI has known limitations', 'Server-side'], best_for: 'Users checking their BMI quickly.', not_for: 'Users wanting health advice (BMI is not diagnosis).', tags: ['health', 'bmi', 'calculator', 'free'], added_date: '2026-08-02', updated_date: '2026-08-02', comparisons: [] },
  { slug: 'caloriecalc', name: 'Calorie Calculator', tagline: 'Estimate daily calorie needs based on age, weight, and activity.', url: 'https://www.calculator.net/calorie-calculator.html', is_own_product: false, pricing: 'free', requires_signup: false, local_processing: false, rating: 4.1, rating_note: 'Personal hands-on rating (2026-08). Standard TDEE estimation with multiple formulas.', pros: ['Multiple formulas', 'Activity levels', 'Free, no account'], cons: ['Estimates only', 'Server-side'], best_for: 'Users tracking weight goals.', not_for: 'Users needing medical advice.', tags: ['health', 'calories', 'calculator', 'free'], added_date: '2026-08-02', updated_date: '2026-08-02', comparisons: [] },
  { slug: 'sleepcycle', name: 'Sleep Cycle Calculator', tagline: 'Find the best bedtime or wake time using sleep cycles.', url: 'https://www.sleepcalculator.com', is_own_product: false, pricing: 'free', requires_signup: false, local_processing: true, rating: 4.3, rating_note: 'Personal hands-on rating (2026-08). Quick sleep-cycle math to wake up refreshed.', pros: ['Sleep cycle calculation', 'Free, runs in browser', 'Simple'], cons: ['Estimate only', 'Basic tool'], best_for: 'Users optimizing sleep timing.', not_for: 'Users wanting sleep tracking apps.', tags: ['health', 'sleep', 'calculator', 'free', 'local'], added_date: '2026-08-02', updated_date: '2026-08-02', comparisons: [] },
  { slug: 'waterintake', name: 'Water Intake Calculator', tagline: 'Estimate daily water needs based on weight and activity.', url: 'https://www.calculator.net/water-calculator.html', is_own_product: false, pricing: 'free', requires_signup: false, local_processing: false, rating: 3.9, rating_note: 'Personal hands-on rating (2026-08). Simple hydration estimate.', pros: ['Quick estimate', 'Free, no account', 'Simple'], cons: ['Rough estimate only', 'Server-side'], best_for: 'Users tracking hydration.', not_for: 'Users needing medical guidance.', tags: ['health', 'water', 'hydration', 'free'], added_date: '2026-08-02', updated_date: '2026-08-02', comparisons: [] },

  { slug: 'myfitnesspal', name: 'MyFitnessPal', tagline: 'Calorie tracking and nutrition database — the most popular food logger.', url: 'https://www.myfitnesspal.com', is_own_product: false, pricing: 'freemium', requires_signup: true, local_processing: false, rating: 4.3, rating_note: 'Personal hands-on rating (2026-08). Huge food database, free tier is useful.', pros: ['Massive food database', 'Barcode scanning', 'Free tier usable'], cons: ['Account required', 'Best features paid', 'Server-side'], best_for: 'Users tracking calories and macros.', not_for: 'Users wanting a quick calculator.', tags: ['health', 'calories', 'nutrition', 'freemium'], added_date: '2026-08-02', updated_date: '2026-08-02', comparisons: [] },
  { slug: 'sleeptracker', name: 'Sleep Cycle App', tagline: 'Smart alarm that wakes you during light sleep — sleep tracking.', url: 'https://www.sleepcycle.com', is_own_product: false, pricing: 'freemium', requires_signup: true, local_processing: false, rating: 4.2, rating_note: 'Personal hands-on rating (2026-08). Popular sleep tracking app, app-based.', pros: ['Smart alarm', 'Sleep quality tracking', 'Easy to use'], cons: ['App required', 'Account needed', 'Premium for full features'], best_for: 'Users improving sleep quality.', not_for: 'Users wanting a quick sleep calculator.', tags: ['health', 'sleep', 'tracking', 'freemium'], added_date: '2026-08-02', updated_date: '2026-08-02', comparisons: [] },
];
