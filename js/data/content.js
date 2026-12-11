/* Vruddh Saathi - editable content.
 * Everything a non-programmer might want to change (recommended channels, company, phone
 * numbers, hobby list, game questions) lives in this one file.
 */
window.VS = window.VS || {};
VS.content = {

  // ------------------------------------------------------------------ Healthy practices
  // For now we recommend ONE channel in each place. Adding more later (the "future scope" /
  // commercial idea) is just adding more objects to these lists; the page already loops over them.
  yogaChannels: [
    {
      id: 'habuild',
      name: 'Habuild',
      tagline: 'Daily yoga with Saurabh Bothra, from Nagpur, in simple Hindi',
      youtubeChannelId: 'UCZ1_MhfxMAotGs8fzZM1f7A',
      youtubeUrl: 'https://www.youtube.com/channel/UCZ1_MhfxMAotGs8fzZM1f7A',
      liveUrl: 'https://habuild.in/free-yoga-challenge/',
      liveNote: 'Free 14-day live yoga challenge. Morning batches at 6:30, 7:30 and 8:30 am; evening batches at 5, 6 and 7 pm (as listed on habuild.in). You get class reminders on WhatsApp.',
      verified: '2026-12-11',
    },
  ],
  yogaTips: [
    'Keep a sturdy chair or a wall nearby for balance, and a non-slip mat.',
    'Move slowly. Never push into pain. Stop if you feel dizzy, breathless or chest discomfort.',
    'Do yoga on an empty stomach or 2-3 hours after a meal.',
    'If you have a heart condition, high blood pressure, recent surgery or knee/back problems, ask your doctor which poses to skip.',
  ],

  recipeChannels: [
    {
      id: 'diet-fitness-marathi',
      name: 'Diet & Fitness Marathi',
      tagline: 'A dietician explains healthy eating, in simple Marathi',
      youtubeChannelId: 'UCh2Ad--Z_4XnooquoLO2JmA',
      youtubeUrl: 'https://www.youtube.com/@DietFitnessMarathi',
      note: 'Placeholder pick: this is a Marathi-language, dietician-led food channel, but we could not confirm it is recipes-only. Swap it here once you choose your final channel.',
      verified: '2026-12-11',
    },
  ],

  // ------------------------------------------------------------------ Home services
  housekeeping: {
    provider: 'Urban Company (InstaHelp)',
    site: 'https://www.urbancompany.com',
    rating: '4.69 out of 5 for InstaHelp, shown on urbancompany.com (Pune page, 10 Dec 2026; about 25 million ratings)',
    about: 'Urban Company is a nationwide home-services app. Its "InstaHelp" service sends a trained helper for a 45-minute slot, and it also offers deep cleaning, bathroom cleaning and fan/sofa cleaning.',
    // "sure" = we saw it listed or in customer reviews; "ask" = ask in the app, availability varies
    tasks: [
      { id: 'sweep', label: 'Sweeping & mopping', sure: true },
      { id: 'dust', label: 'Dusting', sure: true },
      { id: 'dishes', label: 'Washing utensils', sure: true },
      { id: 'kitchen', label: 'Kitchen & table wipe-down', sure: true },
      { id: 'bath', label: 'Bathroom cleaning', sure: true },
      { id: 'deep', label: 'Deep cleaning (whole home)', sure: true },
      { id: 'laundry', label: 'Laundry help', sure: false },
      { id: 'cook', label: 'Cooking', sure: false },
    ],
    // cities where we saw the service listed on urbancompany.com
    seenIn: ['Pune', 'Bengaluru'],
    note: 'We cannot check availability for every pin code from here. Enter your pin code in the Urban Company app and it will tell you at once whether a helper is available.',
  },

  blinkit: {
    site: 'https://blinkit.com',
    iosUrl: 'https://apps.apple.com/in/app/id960335206',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.grofers.customerapp',
    // Paste a YouTube video id here (the part after v=) to show a video in the page.
    videoId: '',
    searchUrl: 'https://www.youtube.com/results?search_query=how+to+order+on+blinkit+step+by+step',
    steps: [
      { t: 'Install the app', d: 'Open the Play Store (Android) or App Store (iPhone). Search "Blinkit". Tap Install. Ask a family member to help the first time.' },
      { t: 'Open it and allow your location', d: 'Tap "Allow" when it asks for your location so that it can see which shop is close to your home.' },
      { t: 'Sign in with your mobile number', d: 'Type your 10-digit mobile number. A 6-digit OTP arrives by SMS. Type it into the app only. Never tell anyone else.' },
      { t: 'Confirm your address', d: 'Check that your flat number, building name and landmark are right. Add a landmark so the delivery person finds you.' },
      { t: 'Search for what you need', d: 'Tap the search bar and type, or tap the microphone and say "atta", "milk", "paracetamol" and so on.' },
      { t: 'Add to cart', d: 'Tap ADD on the item. Tap + for more. Tap the cart at the bottom when you are done.' },
      { t: 'Check the bill and pay', d: 'Look at the total, then choose how to pay (UPI, card or cash on delivery where shown). Tap Pay.' },
      { t: 'Wait at the door', d: 'You can watch the delivery person on the map. Check the items when they arrive.' },
    ],
    safety: [
      'Blinkit has no customer-care phone number. Numbers you find online for it are fake. Use the "Customer Support" section inside the app or on blinkit.com.',
      'Blinkit staff will never ask for your OTP, UPI PIN, card CVV or card number.',
      'Keep your first few orders small and ask someone to sit with you.',
    ],
  },

  cab: {
    name: 'Meru Cabs',
    phone: '8970489704',
    phoneDisplay: '89704 89704',
    about: 'Meru has been running radio taxis in India for many years and is now fully owned by Mahindra Logistics. You can book by phone, so you do not need a smartphone app.',
    cities: ['Mumbai', 'Delhi', 'Hyderabad', 'Bengaluru', 'Jaipur', 'Ahmedabad', 'Chennai', 'Vadodara', 'Surat', 'Pune', 'Kolkata'],
    source: 'https://mahindralogistics.com/mobility-solutions/',
    note: 'The number above is the booking number published on Meru\'s page at Mahindra Logistics (checked 11 Dec 2026). Meru says it operates in about 24 cities; if yours is not in the list, ask on the call.',
  },

  // ------------------------------------------------------------------ Find treatment: home remedies
  remedies: {
    popular: [
      { e: '🥛', name: 'Haldi doodh (turmeric milk)', use: 'Comfort for a scratchy throat, cough and general warmth at bedtime.', how: 'Half a teaspoon of haldi in a cup of warm milk, at night. Skip the sugar.', evidence: 'Mostly tradition', caution: 'Check with your doctor if you take blood thinners. Large amounts of haldi can upset the stomach.' },
      { e: '🫖', name: 'Tulsi-adrak kadha with honey', use: 'Soothes a sore throat and cough.', how: 'Simmer 5-6 tulsi leaves and a small piece of ginger in a cup of water for 5 minutes. Add half a teaspoon of honey once it cools a little.', evidence: 'Some evidence (honey for cough)', caution: 'Honey has sugar, so people with diabetes should keep it to a tiny amount or skip it. Ginger can add to the effect of blood thinners.' },
      { e: '🧂', name: 'Warm salt-water gargle', use: 'Sore throat and keeping the throat clean during a cold.', how: 'Half a teaspoon of salt in a glass of warm water. Gargle, spit, repeat 3-4 times a day.', evidence: 'Some evidence', caution: 'Not for swallowing. Go easy if you have been told to cut salt, and do not swallow the water.' },
      { e: '🌿', name: 'Jeera-saunf-ajwain water', use: 'Gas, bloating and a heavy stomach after meals.', how: 'Boil a pinch each of jeera, saunf and ajwain in a glass of water, strain and sip warm after meals.', evidence: 'Limited evidence', caution: 'If the pain is severe, constant, or comes with vomiting or chest discomfort, see a doctor instead.' },
      { e: '🥣', name: 'Isabgol (psyllium husk) for constipation', use: 'Soft, regular motions.', how: 'One teaspoon in a full glass of water at bedtime, and drink another glass of water after it.', evidence: 'Strong evidence', caution: 'Always take it with plenty of water. Keep it 2 hours away from your other medicines.' },
      { e: '🔥', name: 'Warm compress and til-oil massage for stiff joints', use: 'Morning stiffness in knees and shoulders.', how: 'Warm (not hot) a little sesame oil, massage gently, then place a warm towel for 10-15 minutes.', evidence: 'Some evidence (heat)', caution: 'If your feet or hands have reduced feeling (common with diabetes), test the heat on your wrist first to avoid burns.' },
      { e: '🫘', name: 'Soaked methi (fenugreek) seeds', use: 'Traditionally used to help blood sugar and digestion.', how: 'Soak a teaspoon of methi seeds overnight. Chew them or drink the water in the morning.', evidence: 'Limited evidence (small studies)', caution: 'It is not a replacement for diabetes medicine. If you take sugar tablets or insulin, tell your doctor first.' },
    ],
    upcoming: [
      { e: '🫚', name: 'Beetroot juice or salad', use: 'Foods rich in natural nitrates may help lower blood pressure a little.', how: 'Half a cup of beetroot juice or a bowl of salad a few times a week.', evidence: 'Some evidence', caution: 'If you take BP medicines, your pressure may drop further. People prone to kidney stones should go easy.' },
      { e: '🌾', name: 'Ragi, jowar and bajra instead of refined flour', use: 'Millets release sugar slowly and give calcium and fibre.', how: 'Try ragi satva or malt in the morning, and jowar or bajra bhakri a few times a week.', evidence: 'Some evidence', caution: 'If you have kidney disease, ask your doctor about quantities.' },
      { e: '🌞', name: 'Early morning sunshine for vitamin D', use: 'Strong bones and muscles, and fewer falls.', how: 'About 15-20 minutes of gentle early-morning sun on your arms and legs, a few days a week.', evidence: 'Strong evidence that vitamin D matters', caution: 'Ask your doctor for a vitamin D blood test before taking supplements.' },
      { e: '🐝', name: 'Bhramari (humming bee) breathing before sleep', use: 'Calming the mind and winding down for sleep.', how: 'Sit comfortably, breathe in, then hum like a bee as you breathe out. Repeat 5-7 times.', evidence: 'Early research', caution: 'Skip it if you have an ear infection or ear pain.' },
      { e: '🧍', name: 'Balance practice (stand near a counter)', use: 'Fewer falls. One of the best-proven things you can do for yourself.', how: 'Hold the kitchen counter and stand on one leg for 10 seconds, then switch. Add a few more seconds each week.', evidence: 'Strong evidence', caution: 'Always keep a wall or sturdy support within reach.' },
      { e: '🟡', name: 'Curcumin with black pepper (supplement)', use: 'Sold for knee-joint pain. Kitchen haldi is much weaker than the capsules.', how: 'Only after speaking to your doctor or pharmacist.', evidence: 'Some evidence for knee arthritis', caution: 'Can interact with blood thinners and may affect the liver. Do not start it on your own.' },
      { e: '🍶', name: 'Homemade curd, kanji and ragi ambil', use: 'Friendly gut bacteria and an easy-to-digest drink.', how: 'Take a small bowl of fresh curd or a glass of ragi ambil with lunch.', evidence: 'Limited evidence', caution: 'Shop-bought kanji and pickles can be very salty. Use fresh, home-made versions.' },
    ],
  },

  // ------------------------------------------------------------------ Hobbies (25)
  hobbyCategories: [
    { id: 'sitting', label: 'Sitting at home', e: '🪑' },
    { id: 'nearby', label: 'Nearby (a short walk)', e: '🚶' },
    { id: 'social', label: 'Social', e: '👥' },
    { id: 'creative', label: 'Creative hands', e: '🎨' },
    { id: 'mind', label: 'Mind & spirit', e: '🧘' },
  ],
  hobbies: [
    { id: 'h1', cat: 'sitting', e: '🧩', t: 'Crosswords, sudoku and word puzzles', d: 'A newspaper crossword with your morning chai keeps the mind sharp.', effort: 'Very easy' },
    { id: 'h2', cat: 'sitting', e: '🧶', t: 'Knitting and crochet', d: 'Make sweaters, mufflers or small gifts for the grandchildren.', effort: 'Very easy' },
    { id: 'h3', cat: 'sitting', e: '📻', t: 'Old film songs and radio', d: 'Build a playlist of your favourite 1960s-70s songs or listen to Vividh Bharati.', effort: 'Very easy' },
    { id: 'h4', cat: 'sitting', e: '🃏', t: 'Cards: rummy, patience, bluff', d: 'Play patience alone or call a friend for a hand of rummy.', effort: 'Very easy' },
    { id: 'h5', cat: 'sitting', e: '🪴', t: 'Balcony pot gardening', d: 'Tulsi, curry leaves, chillies and marigolds grow well in pots.', effort: 'Easy' },

    { id: 'h6', cat: 'nearby', e: '🌳', t: 'Morning walk in the nearest garden', d: 'Twenty relaxed minutes, at your own pace, with a bench to rest on.', effort: 'Light walk' },
    { id: 'h7', cat: 'nearby', e: '🛕', t: 'Temple or garden visit', d: 'A short daily visit gives structure to the day and a chance to meet neighbours.', effort: 'Light walk' },
    { id: 'h8', cat: 'nearby', e: '🐦', t: 'Bird-watching from a bench', d: 'Carry a small notebook and tick off the birds you spot. Sparrows, bulbuls, mynas, koels.', effort: 'Light walk' },
    { id: 'h9', cat: 'nearby', e: '📚', t: 'The local library or reading room', d: 'Borrow Marathi, Hindi or English books and magazines, and meet other readers.', effort: 'Light walk' },
    { id: 'h10', cat: 'nearby', e: '🥬', t: 'Choose your own vegetables at the market', d: 'A slow stroll to pick the freshest vegetables and chat with the vendors.', effort: 'Light walk' },

    { id: 'h11', cat: 'social', e: '🎲', t: 'Tambola (housie) evening', d: 'A friendly game in the society hall or a neighbour\'s house.', effort: 'Easy' },
    { id: 'h12', cat: 'social', e: '♟️', t: 'Carrom or chess with neighbours', d: 'A regular weekly match gives you something to look forward to.', effort: 'Easy' },
    { id: 'h13', cat: 'social', e: '🎶', t: 'Bhajan mandal or group singing', d: 'Singing together lifts the mood. Many societies have a weekly bhajan.', effort: 'Easy' },
    { id: 'h14', cat: 'social', e: '😄', t: 'Laughter club', d: 'Morning laughter clubs meet in most parks. Slightly silly, wonderfully cheering.', effort: 'Light walk' },
    { id: 'h15', cat: 'social', e: '📖', t: 'Story hour for children', d: 'Tell your childhood stories to grandchildren or the building\'s children.', effort: 'Very easy' },

    { id: 'h16', cat: 'creative', e: '🪔', t: 'Rangoli and colouring', d: 'Design a rangoli for festivals, or colour mandala books at the table.', effort: 'Easy' },
    { id: 'h17', cat: 'creative', e: '✍️', t: 'Write your memoirs or a diary', d: 'A page a day about the old days. Your family will treasure it.', effort: 'Very easy' },
    { id: 'h18', cat: 'creative', e: '🍲', t: 'Write down old family recipes', d: 'Cook a favourite dish and note down quantities and tips for the next generation.', effort: 'Easy' },
    { id: 'h19', cat: 'creative', e: '📷', t: 'Sort old photographs into an album', d: 'Label the faces and dates, or ask family to scan them for you.', effort: 'Very easy' },
    { id: 'h20', cat: 'creative', e: '✂️', t: 'Paper craft, origami and diya decorating', d: 'Simple crafts you can do at the table. Great before Diwali.', effort: 'Easy' },

    { id: 'h21', cat: 'mind', e: '🗣️', t: 'Learn a few words of a new language', d: 'Ten minutes a day on a language app, or with a grandchild as the teacher.', effort: 'Very easy' },
    { id: 'h22', cat: 'mind', e: '🧘', t: 'Meditation and gentle pranayama', d: 'Five calm minutes of slow breathing, sitting on a chair if the floor is hard.', effort: 'Very easy' },
    { id: 'h23', cat: 'mind', e: '📿', t: 'Spiritual reading', d: 'Dnyaneshwari, Gita, Ramayan or Tukaram\'s abhangs, read slowly each morning.', effort: 'Very easy' },
    { id: 'h24', cat: 'mind', e: '💌', t: 'Write letters or call an old friend', d: 'Reconnect with someone you have not spoken to for years. Both of you will enjoy it.', effort: 'Very easy' },
    { id: 'h25', cat: 'mind', e: '🎹', t: 'Learn the harmonium or mouth-organ', d: 'A simple instrument is a lovely thing to start at any age, with lots of free lessons online.', effort: 'Easy' },
  ],

  // ------------------------------------------------------------------ Daily games (nostalgia, ~1970s)
  songQuiz: [
    { q: 'Which film is the song "Lag Ja Gale" from?', a: 'Woh Kaun Thi?', year: 1964 },
    { q: 'Which film is the song "Mere Sapnon Ki Rani" from?', a: 'Aradhana', year: 1969 },
    { q: 'Which film is the song "Yeh Dosti Hum Nahin Todenge" from?', a: 'Sholay', year: 1975 },
    { q: 'Which film is the song "Chingari Koi Bhadke" from?', a: 'Amar Prem', year: 1972 },
    { q: 'Which film is the song "Kabhi Kabhie Mere Dil Mein" from?', a: 'Kabhi Kabhie', year: 1976 },
    { q: 'Which film is the song "Zindagi Ek Safar Hai Suhana" from?', a: 'Andaz', year: 1971 },
    { q: 'Which film is the song "Dum Maro Dum" from?', a: 'Hare Rama Hare Krishna', year: 1971 },
    { q: 'Which film is the song "Tere Bina Zindagi Se" from?', a: 'Aandhi', year: 1975 },
    { q: 'Which film is the song "Mere Naina Sawan Bhadon" from?', a: 'Mehbooba', year: 1976 },
    { q: 'Which film is the song "Bade Achhe Lagte Hain" from?', a: 'Balika Badhu', year: 1976 },
    { q: 'Which film is the song "Ek Pyar Ka Nagma Hai" from?', a: 'Shor', year: 1972 },
    { q: 'Which film is the song "Jeevan Se Bhari Teri Aankhen" from?', a: 'Safar', year: 1970 },
  ],
  memoryItems: ['📻', '☎️', '🚲', '✉️', '🕰️', '📷', '🪔', '🛵', '📺', '🎞️', '🏏', '🍵'],
  proverbs: [
    { lang: 'Hindi', before: 'जैसी करनी वैसी', after: '', a: 'भरनी' },
    { lang: 'Hindi', before: 'नाच न जाने आँगन', after: '', a: 'टेढ़ा' },
    { lang: 'Hindi', before: 'जिसकी लाठी उसकी', after: '', a: 'भैंस' },
    { lang: 'Hindi', before: 'अब पछताए होत क्या जब चिड़िया चुग गई', after: '', a: 'खेत' },
    { lang: 'Hindi', before: 'एक अनार सौ', after: '', a: 'बीमार' },
    { lang: 'Hindi', before: 'ऊँट के मुँह में', after: '', a: 'जीरा' },
    { lang: 'Hindi', before: 'बंदर क्या जाने अदरक का', after: '', a: 'स्वाद' },
    { lang: 'Marathi', before: 'आधी पोटोबा मग', after: '', a: 'विठोबा' },
    { lang: 'Marathi', before: 'थेंबे थेंबे', after: '', a: 'तळे साचे' },
    { lang: 'Marathi', before: 'गाढवाला गुळाची', after: '', a: 'चव काय' },
    { lang: 'Marathi', before: 'अति तेथे', after: '', a: 'माती' },
    { lang: 'Marathi', before: 'बळी तो', after: '', a: 'कान पिळी' },
    { lang: 'Marathi', before: 'नाचता येईना', after: '', a: 'अंगण वाकडे' },
    { lang: 'Marathi', before: 'दुधाची तहान', after: '', a: 'ताकावर भागवणे' },
  ],
};
