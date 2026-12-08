const FORM_ENDPOINT = "";

const messages = {
  pageTitle: ["Discover Darjeeling | West Bengal", "दार्जिलिंग की खोज | पश्चिम बंगाल", "দার্জিলিং ভ্রমণ | পশ্চিমবঙ্গ", "दार्जिलिङ भ्रमण | पश्चिम बङ्गाल"],
  metaDescription: [
    "Explore Darjeeling, West Bengal: Himalayan views, tea gardens, the heritage railway, local food and ideas for your visit.",
    "दार्जिलिंग, पश्चिम बंगाल की यात्रा करें: हिमालयी दृश्य, चाय बागान, विरासत रेल, स्थानीय भोजन और यात्रा के सुझाव।",
    "দার্জিলিং, পশ্চিমবঙ্গ ঘুরে দেখুন: হিমালয়ের দৃশ্য, চা-বাগান, ঐতিহ্যবাহী রেল, স্থানীয় খাবার ও ভ্রমণের পরিকল্পনা।",
    "दार्जिलिङ, पश्चिम बङ्गाल घुम्नुहोस्: हिमाली दृश्य, चिया बगान, सम्पदा रेल, स्थानीय खाना र यात्राका सुझाव।"
  ],
  skip: ["Skip to content", "मुख्य सामग्री पर जाएँ", "মূল বিষয়বস্তুতে যান", "मुख्य सामग्रीमा जानुहोस्"],
  mainNavigation: ["Main navigation", "मुख्य नेविगेशन", "প্রধান নেভিগেশন", "मुख्य नेभिगेसन"],
  toggleNavigation: ["Toggle navigation", "नेविगेशन खोलें या बंद करें", "নেভিগেশন দেখান বা লুকান", "नेभिगेसन खोल्नुहोस् वा बन्द गर्नुहोस्"],
  navAbout: ["About", "परिचय", "পরিচিতি", "परिचय"],
  navAttractions: ["Attractions", "दर्शनीय स्थल", "দর্শনীয় স্থান", "घुम्ने ठाउँ"],
  navPlanner: ["Itinerary", "यात्रा योजना", "ভ্রমণ পরিকল্পনা", "यात्रा योजना"],
  navFood: ["Food", "भोजन", "খাবার", "खाना"],
  navThings: ["Things to do", "गतिविधियाँ", "করণীয়", "गर्न सकिने काम"],
  navCulture: ["Culture", "संस्कृति", "সংস্কৃতি", "संस्कृति"],
  navGuide: ["Visitor guide", "यात्रा मार्गदर्शिका", "ভ্রমণ নির্দেশিকা", "यात्रा मार्गदर्शिका"],
  navPlan: ["Plan a visit", "यात्रा की योजना", "ভ্রমণের পরিকল্পনা", "यात्राको योजना"],
  languageLabel: ["Language", "भाषा", "ভাষা", "भाषा"],
  heroEyebrow: ["West Bengal, India", "पश्चिम बंगाल, भारत", "পশ্চিমবঙ্গ, ভারত", "पश्चिम बङ्गाल, भारत"],
  heroTitle: ["Darjeeling, where the mountains meet the tea gardens", "दार्जिलिंग, जहाँ पहाड़ चाय बागानों से मिलते हैं", "দার্জিলিং, যেখানে পাহাড় মিশেছে চা-বাগানে", "दार्जिलिङ, जहाँ पहाड र चिया बगान भेटिन्छन्"],
  heroLead: [
    "Discover Himalayan views, hillside walks, local flavours and the heritage Darjeeling Himalayan Railway.",
    "हिमालयी दृश्यों, पहाड़ी रास्तों, स्थानीय स्वादों और दार्जिलिंग हिमालयन रेलवे की विरासत को जानें।",
    "হিমালয়ের দৃশ্য, পাহাড়ি পথে হাঁটা, স্থানীয় স্বাদ ও দার্জিলিং হিমালয়ান রেলওয়ের ঐতিহ্য আবিষ্কার করুন।",
    "हिमाली दृश्य, डाँडाका बाटा, स्थानीय स्वाद र दार्जिलिङ हिमालयन रेलवेको सम्पदा चिनौँ।"
  ],
  heroExplore: ["Explore Darjeeling", "दार्जिलिंग देखें", "দার্জিলিং ঘুরে দেখুন", "दार्जिलिङ घुम्नुहोस्"],
  heroPlan: ["Plan your visit", "अपनी यात्रा की योजना बनाएँ", "আপনার ভ্রমণের পরিকল্পনা করুন", "आफ्नो यात्राको योजना बनाउनुहोस्"],
  altHero: ["Darjeeling Himalayan Railway toy train", "दार्जिलिंग हिमालयन रेलवे की टॉय ट्रेन", "দার্জিলিং হিমালয়ান রেলওয়ের টয় ট্রেন", "दार्जिलिङ हिमालयन रेलवेको खेलौना रेल"],
  introTitle: ["Get to know Darjeeling", "दार्जिलिंग को जानें", "দার্জিলিংকে জানুন", "दार्जिलिङलाई चिन्नुहोस्"],
  introHeading: ["A Himalayan hill town with a remarkable heritage", "समृद्ध विरासत वाला हिमालयी पहाड़ी शहर", "সমৃদ্ধ ঐতিহ্যের হিমালয় পাদদেশের শহর", "समृद्ध सम्पदा भएको हिमाली पहाडी सहर"],
  introCopy: [
    "Set in the hills of West Bengal, Darjeeling is known for its tea, mountain scenery and the Darjeeling Himalayan Railway, a UNESCO World Heritage Site. Its neighbourhoods, monasteries and markets reflect a rich mix of Himalayan cultures.",
    "पश्चिम बंगाल की पहाड़ियों में स्थित दार्जिलिंग अपनी चाय, पर्वतीय दृश्यों और यूनेस्को विश्व धरोहर दार्जिलिंग हिमालयन रेलवे के लिए प्रसिद्ध है। इसके मोहल्ले, मठ और बाज़ार हिमालयी संस्कृतियों की विविधता दिखाते हैं।",
    "পশ্চিমবঙ্গের পাহাড়ে অবস্থিত দার্জিলিং চা, পাহাড়ি দৃশ্য এবং ইউনেস্কো বিশ্ব ঐতিহ্যবাহী দার্জিলিং হিমালয়ান রেলওয়ের জন্য পরিচিত। এখানকার পাড়া, মঠ ও বাজারে হিমালয়ের নানা সংস্কৃতির ছাপ রয়েছে।",
    "पश्चिम बङ्गालका डाँडामा रहेको दार्जिलिङ चिया, हिमाली दृश्य र युनेस्को विश्व सम्पदा दार्जिलिङ हिमालयन रेलवेको लागि प्रसिद्ध छ। यहाँका बस्ती, गुम्बा र बजारमा हिमाली संस्कृतिको विविधता देखिन्छ।"
  ],
  factRegion: ["Region: West Bengal, India", "क्षेत्र: पश्चिम बंगाल, भारत", "অঞ্চল: পশ্চিমবঙ্গ, ভারত", "क्षेत्र: पश्चिम बङ्गाल, भारत"],
  factKnown: ["Known for: Darjeeling tea and the Himalayan railway", "प्रसिद्ध: दार्जिलिंग चाय और हिमालयन रेलवे", "পরিচিত: দার্জিলিং চা ও হিমালয়ান রেল", "प्रसिद्ध: दार्जिलिङ चिया र हिमालयन रेलवे"],
  factLanguages: ["Languages heard locally: Nepali, Bengali, Hindi and English", "स्थानीय भाषाएँ: नेपाली, बंगाली, हिंदी और अंग्रेज़ी", "স্থানীয় ভাষা: নেপালি, বাংলা, হিন্দি ও ইংরেজি", "स्थानीय भाषा: नेपाली, बङ्गाली, हिन्दी र अङ्ग्रेजी"],
  factWeather: ["Travel note: Mountain weather and visibility can change quickly; check local conditions before setting out.", "यात्रा सुझाव: पहाड़ों का मौसम और दृश्यता जल्दी बदल सकती है; निकलने से पहले स्थानीय स्थिति जाँचें।", "ভ্রমণ পরামর্শ: পাহাড়ের আবহাওয়া ও দৃশ্যমানতা দ্রুত বদলাতে পারে; বেরোনোর আগে স্থানীয় পরিস্থিতি জেনে নিন।", "यात्रा सुझाव: पहाडको मौसम र दृश्यता छिट्टै बदलिन सक्छ; निस्कनुअघि स्थानीय अवस्था बुझ्नुहोस्।"],
  altTea: ["Tea plants growing on a Darjeeling hillside", "दार्जिलिंग की पहाड़ी पर उगते चाय के पौधे", "দার্জিলিংয়ের পাহাড়ে বেড়ে ওঠা চা-গাছ", "दार्जिलिङको डाँडामा उम्रिएका चियाका बोट"],
  teaLandscapeTitle: ["A landscape shaped by tea", "चाय से बना परिदृश्य", "চায়ে গড়া পাহাড়ি দৃশ্য", "चियाले बनेको परिदृश्य"],
  teaLandscapeCopy: ["Tea gardens cover the surrounding slopes. Ask before entering an estate, as visitor access and tours vary.", "आसपास की ढलानों पर चाय बागान हैं। किसी बागान में जाने से पहले पूछें, क्योंकि आगंतुकों की पहुँच और भ्रमण की सुविधा अलग-अलग होती है।", "আশপাশের ঢালে চা-বাগান রয়েছে। বাগানে ঢোকার আগে জেনে নিন, কারণ দর্শনার্থীদের প্রবেশ ও ভ্রমণের সুযোগ ভিন্ন হতে পারে।", "वरपरका भिरालामा चिया बगान छन्। बगानमा पस्नुअघि सोध्नुहोस्, किनकि आगन्तुकको पहुँच र भ्रमणको व्यवस्था फरक हुन सक्छ।"],
  placesTitle: ["Places to explore", "घूमने की जगहें", "ঘোরার জায়গা", "घुम्ने ठाउँहरू"],
  placesIntro: ["A few well-loved sights to help shape your itinerary. Opening arrangements and access can change, so check locally before travelling.", "यात्रा योजना बनाने के लिए कुछ लोकप्रिय जगहें। खुलने का समय और पहुँच बदल सकती है, इसलिए जाने से पहले स्थानीय जानकारी लें।", "ভ্রমণ পরিকল্পনার জন্য কয়েকটি জনপ্রিয় জায়গা। খোলার সময় ও প্রবেশের নিয়ম বদলাতে পারে, তাই যাওয়ার আগে স্থানীয়ভাবে জেনে নিন।", "यात्रा योजना बनाउन केही लोकप्रिय ठाउँहरू। खुल्ने समय र पहुँच बदलिन सक्छ, त्यसैले जानुअघि स्थानीय जानकारी लिनुहोस्।"],
  searchLabel: ["Search places", "जगहें खोजें", "জায়গা খুঁজুন", "ठाउँ खोज्नुहोस्"],
  searchPlaceholder: ["Search by name or interest", "नाम या रुचि से खोजें", "নাম বা আগ্রহ দিয়ে খুঁজুন", "नाम वा रुचिले खोज्नुहोस्"],
  filterLabel: ["Filter by interest", "रुचि के अनुसार छाँटें", "আগ্রহ অনুযায়ী বাছুন", "रुचिअनुसार छान्नुहोस्"],
  filterAll: ["All interests", "सभी रुचियाँ", "সব আগ্রহ", "सबै रुचि"],
  filterViews: ["Mountain views", "पहाड़ी दृश्य", "পাহাড়ি দৃশ্য", "पहाडी दृश्य"],
  filterHeritage: ["Railway and heritage", "रेलवे और विरासत", "রেল ও ঐতিহ্য", "रेलवे र सम्पदा"],
  filterTea: ["Tea", "चाय", "চা", "चिया"],
  filterCulture: ["Culture", "संस्कृति", "সংস্কৃতি", "संस्कृति"],
  filterWalking: ["Walks", "पैदल यात्रा", "হাঁটা", "पैदल यात्रा"],
  savedOnly: ["Show saved places only", "केवल सहेजी जगहें दिखाएँ", "শুধু সংরক্ষিত জায়গা দেখান", "सुरक्षित ठाउँहरू मात्र देखाउनुहोस्"],
  placeMountain: ["Mountain viewpoints", "पहाड़ी दृश्य स्थल", "পাহাড়ি দৃশ্যপথ", "पहाडी दृश्यावलोकन स्थल"],
  placeMountainCopy: ["On clear days, viewpoints around Darjeeling offer sweeping Himalayan panoramas. Tiger Hill is a well-known sunrise destination; visibility depends on the weather.", "साफ़ दिनों में दार्जिलिंग के आसपास के दृश्य स्थलों से हिमालय का विस्तृत नज़ारा दिखता है। टाइगर हिल सूर्योदय देखने की प्रसिद्ध जगह है; दृश्यता मौसम पर निर्भर करती है।", "আকাশ পরিষ্কার থাকলে দার্জিলিংয়ের আশপাশের দর্শনীয় স্থান থেকে হিমালয়ের বিস্তৃত দৃশ্য দেখা যায়। টাইগার হিল সূর্যোদয়ের জন্য পরিচিত; দৃশ্যমানতা আবহাওয়ার ওপর নির্ভর করে।", "मौसम सफा हुँदा दार्जिलिङ वरपरका दृश्यावलोकन स्थलबाट हिमालको फराकिलो दृश्य देखिन्छ। टाइगर हिल सूर्योदयका लागि प्रसिद्ध छ; दृश्यता मौसममा निर्भर हुन्छ।"],
  altMountain: ["View of the Kanchenjunga mountain range", "कंचनजंघा पर्वत श्रृंखला का दृश्य", "কাঞ্চনজঙ্ঘা পর্বতশ্রেণির দৃশ্য", "कञ्चनजङ्घा हिमशृङ्खलाको दृश्य"],
  placeBatasia: ["Batasia Loop", "बतासिया लूप", "বাতাসিয়া লুপ", "बतासिया लुप"],
  placeBatasiaCopy: ["See the railway negotiate a spiral loop on the hillside, with gardens and mountain scenery surrounding the track.", "पहाड़ी पर रेलवे को घुमावदार लूप से गुजरते देखें; पटरियों के आसपास बगीचे और पहाड़ी दृश्य हैं।", "পাহাড়ি ঢালে রেলপথের সর্পিল বাঁক দেখুন; চারপাশে বাগান ও পাহাড়ি দৃশ্য রয়েছে।", "डाँडामा रेलले घुमाउरो लुप पार गरेको हेर्नुहोस्; ट्र्याक वरिपरि बगैँचा र पहाडी दृश्य छन्।"],
  altBatasia: ["Batasia Loop railway landscape", "बतासिया लूप का रेल दृश्य", "বাতাসিয়া লুপের রেলপথের দৃশ্য", "बतासिया लुप रेलमार्गको दृश्य"],
  placeRailway: ["Darjeeling Himalayan Railway", "दार्जिलिंग हिमालयन रेलवे", "দার্জিলিং হিমালয়ান রেলওয়ে", "दार्जिलिङ हिमालयन रेलवे"],
  placeRailwayCopy: ["Learn about the historic narrow-gauge railway and check current services and ticket availability before planning a ride.", "ऐतिहासिक नैरो-गेज रेलवे के बारे में जानें और यात्रा की योजना बनाने से पहले मौजूदा सेवा व टिकट उपलब्धता जाँचें।", "ঐতিহাসিক ন্যারো-গেজ রেলপথ সম্পর্কে জানুন এবং যাত্রার পরিকল্পনার আগে বর্তমান পরিষেবা ও টিকিটের খোঁজ নিন।", "ऐतिहासिक साँघुरो गेजको रेलबारे जान्नुहोस् र यात्रा योजना बनाउनुअघि हालको सेवा तथा टिकट उपलब्धता जाँच्नुहोस्।"],
  altRailway: ["Heritage train on a Darjeeling hillside", "दार्जिलिंग की पहाड़ी पर विरासत रेल", "দার্জিলিংয়ের পাহাড়ে ঐতিহ্যবাহী ট্রেন", "दार्जिलिङको डाँडामा सम्पदा रेल"],
  placeTea: ["Tea gardens", "चाय बागान", "চা-বাগান", "चिया बगान"],
  placeTeaCopy: ["Take in the rolling tea-covered hills and learn about the region's tea-growing heritage. Confirm tour access with an estate in advance.", "चाय से ढकी पहाड़ियों को देखें और क्षेत्र की चाय परंपरा जानें। बागान भ्रमण की अनुमति पहले से पक्की करें।", "চা-ঢাকা পাহাড় দেখুন এবং এলাকার চা-চাষের ঐতিহ্য জানুন। বাগান ভ্রমণের অনুমতি আগে থেকে নিশ্চিত করুন।", "चियाले ढाकिएका डाँडा हेर्नुहोस् र क्षेत्रको चिया खेतीको सम्पदा बुझ्नुहोस्। बगान भ्रमणको अनुमति पहिले नै पक्का गर्नुहोस्।"],
  altTeaGarden: ["Tea estate landscape near Darjeeling", "दार्जिलिंग के पास चाय बागान का दृश्य", "দার্জিলিংয়ের কাছে চা-বাগানের দৃশ্য", "दार्जिलिङ नजिकको चिया बगानको दृश्य"],
  placeMonastery: ["Monastery visits", "मठों की यात्रा", "মঠ ভ্রমণ", "गुम्बा भ्रमण"],
  placeMonasteryCopy: ["Explore the area's Buddhist heritage respectfully. Dress modestly, follow posted guidance and ask before taking photographs.", "क्षेत्र की बौद्ध विरासत का सम्मानपूर्वक अनुभव करें। सादे कपड़े पहनें, निर्देशों का पालन करें और तस्वीर लेने से पहले पूछें।", "এলাকার বৌদ্ধ ঐতিহ্যকে সম্মান করে ঘুরে দেখুন। শালীন পোশাক পরুন, নির্দেশ মেনে চলুন এবং ছবি তোলার আগে অনুমতি নিন।", "क्षेत्रको बौद्ध सम्पदाको सम्मानपूर्वक अवलोकन गर्नुहोस्। सभ्य पहिरन लगाउनुहोस्, निर्देशन पालना गर्नुहोस् र फोटो खिच्नुअघि सोध्नुहोस्।"],
  altMonastery: ["Monastery in the Darjeeling hills", "दार्जिलिंग की पहाड़ियों में मठ", "দার্জিলিংয়ের পাহাড়ে মঠ", "दार्जिलिङका डाँडामा गुम्बा"],
  placeTown: ["Town walks", "शहर में पैदल भ्रमण", "শহরে হাঁটা", "सहरमा पैदल घुमफिर"],
  placeTownCopy: ["Explore the town on foot, from its viewpoints and heritage buildings to busy local markets. Allow extra time for steep streets.", "दृश्य स्थलों और विरासत इमारतों से लेकर स्थानीय बाज़ारों तक शहर को पैदल देखें। खड़ी सड़कों के लिए अतिरिक्त समय रखें।", "দর্শনীয় স্থান ও ঐতিহ্যবাহী ভবন থেকে ব্যস্ত বাজার—পায়ে হেঁটে শহর ঘুরুন। খাড়া রাস্তার জন্য বাড়তি সময় রাখুন।", "दृश्यावलोकन स्थल र सम्पदा भवनदेखि व्यस्त स्थानीय बजारसम्म सहर पैदल घुम्नुहोस्। उकालो सडकका लागि थप समय राख्नुहोस्।"],
  altTown: ["Hills and scenery around Darjeeling", "दार्जिलिंग के आसपास की पहाड़ियाँ और दृश्य", "দার্জিলিংয়ের আশপাশের পাহাড় ও দৃশ্য", "दार्जिलिङ वरपरका डाँडा र दृश्य"],
  viewPhoto: ["View photo", "तस्वीर देखें", "ছবি দেখুন", "तस्बिर हेर्नुहोस्"],
  savePlace: ["Save place", "जगह सहेजें", "জায়গা সংরক্ষণ করুন", "ठाउँ सुरक्षित गर्नुहोस्"],
  removeSaved: ["Remove saved place", "सहेजी जगह हटाएँ", "সংরক্ষিত জায়গা সরান", "सुरक्षित ठाउँ हटाउनुहोस्"],
  resultsCount: ["Showing {visible} of {total} places.", "{total} में से {visible} जगहें दिखाई जा रही हैं।", "{total}টির মধ্যে {visible}টি জায়গা দেখানো হচ্ছে।", "{total} मध्ये {visible} ठाउँ देखाइँदै छन्।"],
  noMatches: ["No places match these filters.", "इन फ़िल्टर से कोई जगह नहीं मिली।", "এই বাছাইয়ের সঙ্গে মেলে এমন জায়গা নেই।", "यी छनोटसँग मिल्ने ठाउँ भेटिएन।"],
  favoritesSaved: ["Place saved to this browser.", "जगह इस ब्राउज़र में सहेजी गई।", "জায়গাটি এই ব্রাউজারে সংরক্ষিত হয়েছে।", "ठाउँ यो ब्राउजरमा सुरक्षित भयो।"],
  favoritesRemoved: ["Place removed from saved places.", "जगह सहेजी सूची से हटा दी गई।", "সংরক্ষিত তালিকা থেকে জায়গাটি সরানো হয়েছে।", "सुरक्षित सूचीबाट ठाउँ हटाइयो।"],
  storageError: ["Browser storage is unavailable; saved places and language preference may not persist.", "ब्राउज़र स्टोरेज उपलब्ध नहीं है; सहेजी जगहें और भाषा की पसंद याद नहीं रह सकती।", "ব্রাউজার স্টোরেজ পাওয়া যাচ্ছে না; সংরক্ষিত জায়গা ও ভাষার পছন্দ মনে নাও থাকতে পারে।", "ब्राउजर भण्डारण उपलब्ध छैन; सुरक्षित ठाउँ र भाषा प्राथमिकता कायम नहुन सक्छ।"],
  plannerTitle: ["Build a starter itinerary", "शुरुआती यात्रा योजना बनाएँ", "প্রাথমিক ভ্রমণ পরিকল্পনা তৈরি করুন", "प्रारम्भिक यात्रा योजना बनाउनुहोस्"],
  plannerIntro: ["Choose how long you have and what interests you. This flexible idea list is not a timed tour; check access and transport locally.", "अपनी उपलब्ध अवधि और रुचियाँ चुनें। यह लचीले सुझावों की सूची है, समयबद्ध टूर नहीं; पहुँच और परिवहन की जानकारी स्थानीय रूप से जाँचें।", "আপনার হাতে কত সময় এবং কী ভালো লাগে তা বেছে নিন। এটি নমনীয় ধারণার তালিকা, সময়সূচিভিত্তিক ভ্রমণ নয়; প্রবেশ ও যাতায়াতের তথ্য স্থানীয়ভাবে জেনে নিন।", "आफूसँग भएको समय र रुचि छान्नुहोस्। यो लचिलो सुझाव सूची हो, समयतालिकासहितको भ्रमण होइन; पहुँच र यातायातको जानकारी स्थानीय रूपमा बुझ्नुहोस्।"],
  tripLength: ["Trip length", "यात्रा की अवधि", "ভ্রমণের সময়কাল", "यात्राको अवधि"],
  oneDay: ["1 day", "1 दिन", "১ দিন", "१ दिन"],
  twoDays: ["2 days", "2 दिन", "২ দিন", "२ दिन"],
  threeDays: ["3 days", "3 दिन", "৩ দিন", "३ दिन"],
  interestLabel: ["Interests", "रुचियाँ", "আগ্রহ", "रुचि"],
  interestViews: ["Views", "दृश्य", "দৃশ্য", "दृश्य"],
  interestHeritage: ["Heritage", "विरासत", "ঐতিহ্য", "सम्पदा"],
  interestTea: ["Tea", "चाय", "চা", "चिया"],
  interestCulture: ["Culture and walks", "संस्कृति और पैदल भ्रमण", "সংস্কৃতি ও হাঁটা", "संस्कृति र पैदल घुमफिर"],
  buildItinerary: ["Build itinerary", "यात्रा योजना बनाएँ", "ভ্রমণ পরিকল্পনা তৈরি করুন", "यात्रा योजना बनाउनुहोस्"],
  plannerNoPlaces: ["Choose at least one interest to build your plan.", "योजना बनाने के लिए कम से कम एक रुचि चुनें।", "পরিকল্পনা তৈরি করতে অন্তত একটি আগ্রহ বেছে নিন।", "योजना बनाउन कम्तीमा एउटा रुचि छान्नुहोस्।"],
  dayTitle: ["Day {day}", "दिन {day}", "{day} দিন", "{day} दिन"],
  plannerReady: ["A flexible outline with {count} places across {days} day(s). Check travel times and access locally.", "{days} दिन में {count} जगहों की लचीली योजना। यात्रा समय और पहुँच स्थानीय रूप से जाँचें।", "{days} দিনে {count}টি জায়গার নমনীয় পরিকল্পনা। যাতায়াতের সময় ও প্রবেশের তথ্য স্থানীয়ভাবে জেনে নিন।", "{days} दिनमा {count} ठाउँको लचिलो योजना। यात्रा समय र पहुँच स्थानीय रूपमा बुझ्नुहोस्।"],
  foodTitle: ["Local food and cafés", "स्थानीय भोजन और कैफ़े", "স্থানীয় খাবার ও ক্যাফে", "स्थानीय खाना र क्याफे"],
  foodIntro: ["Use these local flavours as a starting point and check current café information in town.", "स्थानीय स्वादों से शुरुआत करें और शहर में कैफ़े की मौजूदा जानकारी जाँचें।", "স্থানীয় স্বাদের ধারণা নিন এবং শহরের ক্যাফের বর্তমান তথ্য জেনে নিন।", "स्थानीय स्वादबाट सुरु गर्नुहोस् र सहरका क्याफेको हालको जानकारी बुझ्नुहोस्।"],
  foodTeaTitle: ["Darjeeling tea", "दार्जिलिंग चाय", "দার্জিলিং চা", "दार्जिलिङ चिया"],
  foodTeaCopy: ["Try a cup from the region and ask about its estate and harvest. Tea tastings and shop hours vary by location.", "क्षेत्र की चाय चखें और उसके बागान व तुड़ाई के बारे में पूछें। चाय चखने और दुकानों के समय जगह के अनुसार अलग होते हैं।", "এলাকার চা চেখে দেখুন এবং বাগান ও তোলার সময় সম্পর্কে জিজ্ঞেস করুন। চা-চেখে দেখা ও দোকানের সময় জায়গাভেদে বদলায়।", "क्षेत्रको चिया चाख्नुहोस् र बगान तथा टिपाइबारे सोध्नुहोस्। चिया चाख्ने र पसल खुल्ने समय ठाउँअनुसार फरक हुन्छ।"],
  foodMomoTitle: ["Momos and thukpa", "मोमो और थुकपा", "মোমো ও থুকপা", "मोमो र थुक्पा"],
  foodMomoCopy: ["Look for these comforting dumplings and noodle soup at local cafés and eateries; fillings and preparation differ.", "स्थानीय कैफ़े और भोजनालयों में ये स्वादिष्ट पकौड़ी और नूडल सूप देखें; भरावन और बनाने का तरीका अलग हो सकता है।", "স্থানীয় ক্যাফে ও খাবারের দোকানে এই সুস্বাদু মোমো ও নুডল স্যুপ খুঁজুন; পুর ও রান্নার ধরন ভিন্ন হতে পারে।", "स्थानीय क्याफे र भोजनालयमा यी स्वादिला मःमः र चाउचाउको सुप खोज्नुहोस्; भर्ने सामग्री र बनाउने तरिका फरक हुन सक्छ।"],
  foodCafeTitle: ["Cafés and bakeries", "कैफ़े और बेकरी", "ক্যাফে ও বেকারি", "क्याफे र बेकरी"],
  foodCafeCopy: ["Take a break at a local café or bakery. Check current opening hours and accessibility directly before visiting.", "स्थानीय कैफ़े या बेकरी में विश्राम करें। जाने से पहले खुलने का समय और पहुँच की सुविधा सीधे जाँचें।", "স্থানীয় ক্যাফে বা বেকারিতে বিশ্রাম নিন। যাওয়ার আগে খোলার সময় ও প্রবেশের সুবিধা সরাসরি জেনে নিন।", "स्थानीय क्याफे वा बेकरीमा विश्राम गर्नुहोस्। जानुअघि खुल्ने समय र पहुँचको सुविधा बुझ्नुहोस्।"],
  altMomo: ["Momos served as a local food choice", "स्थानीय भोजन के रूप में परोसे गए मोमो", "স্থানীয় খাবার হিসেবে পরিবেশিত মোমো", "स्थानीय खानाका रूपमा पस्किएका मःमः"],
  thingsTitle: ["Things to do", "करने योग्य गतिविधियाँ", "করণীয়", "गर्न सकिने काम"],
  activitySunrise: ["Catch a sunrise", "सूर्योदय देखें", "সূর্যোদয় দেখুন", "सूर्योदय हेर्नुहोस्"],
  activitySunriseCopy: ["Plan an early viewpoint visit, but check weather and local transport first—mountain views are never guaranteed.", "सुबह जल्दी दृश्य स्थल जाने की योजना बनाएँ, लेकिन पहले मौसम और स्थानीय परिवहन जाँचें—पहाड़ दिखना निश्चित नहीं है।", "ভোরে কোনো দর্শনীয় স্থানে যাওয়ার পরিকল্পনা করুন, তবে আগে আবহাওয়া ও স্থানীয় যাতায়াত জেনে নিন—পাহাড় দেখা নিশ্চিত নয়।", "बिहानै दृश्यावलोकन स्थल जाने योजना बनाउनुहोस्, तर पहिले मौसम र स्थानीय यातायात बुझ्नुहोस्—पहाड देखिने निश्चित हुँदैन।"],
  activityRailway: ["Ride the heritage railway", "विरासत रेल की यात्रा करें", "ঐতিহ্যবাহী রেলে চড়ুন", "सम्पदा रेलमा यात्रा गर्नुहोस्"],
  activityRailwayCopy: ["Check the railway's official notices and ticket availability for current routes and schedules.", "मौजूदा मार्ग और समय-सारणी के लिए रेलवे की आधिकारिक सूचना और टिकट उपलब्धता जाँचें।", "বর্তমান রুট ও সময়সূচির জন্য রেলওয়ের সরকারি বিজ্ঞপ্তি ও টিকিটের খোঁজ নিন।", "हालको मार्ग र समयतालिकाका लागि रेलवेका आधिकारिक सूचना र टिकट उपलब्धता जाँच्नुहोस्।"],
  activityWalk: ["Walk the hills", "पहाड़ियों में पैदल चलें", "পাহাড়ে হাঁটুন", "डाँडामा हिँड्नुहोस्"],
  activityWalkCopy: ["Choose a route suited to your fitness, wear suitable shoes and ask locally about trail conditions.", "अपनी क्षमता के अनुसार रास्ता चुनें, उपयुक्त जूते पहनें और पगडंडी की स्थिति स्थानीय रूप से पूछें।", "নিজের সক্ষমতা অনুযায়ী পথ বেছে নিন, উপযুক্ত জুতো পরুন এবং পথের অবস্থা স্থানীয়ভাবে জেনে নিন।", "आफ्नो क्षमताअनुसार बाटो छान्नुहोस्, उपयुक्त जुत्ता लगाउनुहोस् र बाटोको अवस्था स्थानीय रूपमा बुझ्नुहोस्।"],
  activityTea: ["Taste local tea", "स्थानीय चाय चखें", "স্থানীয় চা চেখে দেখুন", "स्थानीय चिया चाख्नुहोस्"],
  activityTeaCopy: ["Visit a tea shop or arrange an estate visit in advance; access and experiences vary.", "चाय की दुकान जाएँ या बागान भ्रमण पहले से तय करें; पहुँच और अनुभव अलग-अलग होते हैं।", "চায়ের দোকানে যান বা আগে থেকে বাগান ভ্রমণের ব্যবস্থা করুন; প্রবেশ ও অভিজ্ঞতা ভিন্ন হতে পারে।", "चिया पसल जानुहोस् वा बगान भ्रमण पहिले नै मिलाउनुहोस्; पहुँच र अनुभव फरक हुन सक्छ।"],
  altHiking: ["Hiking trail in the Darjeeling hills", "दार्जिलिंग की पहाड़ियों में पैदल रास्ता", "দার্জিলিংয়ের পাহাড়ে হাঁটার পথ", "दार्जिलिङका डाँडामा पदमार्ग"],
  planningTitle: ["A little planning goes a long way", "थोड़ी योजना से यात्रा आसान होती है", "সামান্য পরিকল্পনায় ভ্রমণ সহজ হয়", "थोरै योजनाले यात्रा सहज हुन्छ"],
  planningCopy: ["Darjeeling's steep roads, changing weather and seasonal visitor demand can affect travel times. Leave room in your plans, confirm transport and attraction details locally, and carry layers for cool or rainy weather.", "दार्जिलिंग की खड़ी सड़कें, बदलता मौसम और मौसमी भीड़ यात्रा समय को प्रभावित कर सकती है। योजना में अतिरिक्त समय रखें, परिवहन व दर्शनीय स्थलों की जानकारी जाँचें और ठंड या बारिश के लिए कपड़े रखें।", "দার্জিলিংয়ের খাড়া রাস্তা, বদলে যাওয়া আবহাওয়া ও মরসুমি ভিড় যাতায়াতের সময়ে প্রভাব ফেলতে পারে। পরিকল্পনায় বাড়তি সময় রাখুন, স্থানীয়ভাবে যাতায়াত ও দর্শনীয় স্থানের তথ্য নিশ্চিত করুন এবং ঠান্ডা বা বৃষ্টির জন্য পোশাক রাখুন।", "दार्जिलिङका उकालो सडक, बदलिने मौसम र पर्यटकको मौसमी भीडले यात्राको समयलाई असर गर्न सक्छ। योजनामा थप समय राख्नुहोस्, यातायात र घुम्ने ठाउँको जानकारी बुझ्नुहोस् र चिसो वा पानीका लागि कपडा बोक्नुहोस्।"],
  guideTitle: ["Practical visitor guide", "यात्रियों के लिए उपयोगी मार्गदर्शिका", "ভ্রমণকারীদের ব্যবহারিক নির্দেশিকা", "यात्रुका लागि उपयोगी मार्गदर्शिका"],
  guideIntro: ["A few general tips for a more comfortable visit. Confirm current travel and access information before you go.", "आरामदायक यात्रा के लिए कुछ सामान्य सुझाव। जाने से पहले मौजूदा यात्रा और पहुँच की जानकारी जाँचें।", "আরামদায়ক ভ্রমণের জন্য কয়েকটি সাধারণ পরামর্শ। যাওয়ার আগে বর্তমান যাতায়াত ও প্রবেশের তথ্য জেনে নিন।", "आरामदायी यात्राका लागि केही सामान्य सुझाव। जानुअघि हालको यात्रा र पहुँचको जानकारी बुझ्नुहोस्।"],
  guideGettingThere: ["Getting around", "आवागमन", "যাতায়াত", "आवागमन"],
  guideGettingThereCopy: ["Check current shared transport, taxi and railway options with local operators. Allow extra time for steep, winding roads.", "स्थानीय संचालकों से साझा परिवहन, टैक्सी और रेलवे के मौजूदा विकल्प पूछें। खड़ी, घुमावदार सड़कों के लिए अतिरिक्त समय रखें।", "স্থানীয় পরিচালকদের কাছে বর্তমান শেয়ার্ড পরিবহন, ট্যাক্সি ও রেল পরিষেবার খোঁজ নিন। খাড়া আঁকাবাঁকা রাস্তার জন্য বাড়তি সময় রাখুন।", "स्थानीय सञ्चालकसँग साझा यातायात, ट्याक्सी र रेलका हालका विकल्प बुझ्नुहोस्। उकालो घुमाउरा सडकका लागि थप समय राख्नुहोस्।"],
  guideWeather: ["Weather and packing", "मौसम और सामान", "আবহাওয়া ও প্রয়োজনীয় জিনিস", "मौसम र तयारी"],
  guideWeatherCopy: ["Bring layers and rain protection. Mountain weather and visibility can change quickly, so keep plans flexible.", "कपड़ों की परतें और बारिश से बचाव का सामान रखें। पहाड़ी मौसम और दृश्यता जल्दी बदल सकती है, इसलिए योजना लचीली रखें।", "পোশাকের স্তর ও বৃষ্টির সুরক্ষা সঙ্গে রাখুন। পাহাড়ের আবহাওয়া ও দৃশ্যমানতা দ্রুত বদলাতে পারে, তাই পরিকল্পনা নমনীয় রাখুন।", "लुगा तह र वर्षाबाट जोगिने सामग्री ल्याउनुहोस्। पहाडी मौसम र दृश्यता छिट्टै बदलिन सक्छ, त्यसैले योजना लचिलो राख्नुहोस्।"],
  guideAccess: ["Accessibility", "सुगम्यता", "প্রবেশগম্যতা", "पहुँचयोग्यता"],
  guideAccessCopy: ["The town has steep streets and uneven paths. Ask venues and transport providers about step-free access before visiting.", "शहर की सड़कें खड़ी और रास्ते असमान हैं। जाने से पहले स्थलों और परिवहन संचालकों से सीढ़ी-रहित पहुँच पूछें।", "শহরের রাস্তা খাড়া এবং পথ অসমান। যাওয়ার আগে স্থান ও পরিবহন পরিষেবায় সিঁড়িবিহীন প্রবেশের সুবিধা জেনে নিন।", "सहरका सडक उकालो र बाटो असमान छन्। जानुअघि स्थल र यातायात सेवामा सिँढीबिनाको पहुँचबारे सोध्नुहोस्।"],
  guideRespect: ["Respect local places", "स्थानीय जगहों का सम्मान करें", "স্থানীয় স্থানকে সম্মান করুন", "स्थानीय ठाउँको सम्मान गर्नुहोस्"],
  guideRespectCopy: ["Follow signs at religious sites and estates, ask before taking photographs, and carry reusable water where practical.", "धार्मिक स्थलों और बागानों के निर्देश मानें, तस्वीर लेने से पहले पूछें और संभव हो तो दोबारा इस्तेमाल की बोतल रखें।", "ধর্মীয় স্থান ও বাগানের নির্দেশ মেনে চলুন, ছবি তোলার আগে অনুমতি নিন এবং সম্ভব হলে পুনর্ব্যবহারযোগ্য জলের বোতল রাখুন।", "धार्मिक स्थल र बगानका निर्देशन पालना गर्नुहोस्, फोटो खिच्नुअघि सोध्नुहोस् र सम्भव भए पुनःप्रयोग गर्न मिल्ने पानीको बोतल बोक्नुहोस्।"],
  eventsTitle: ["Culture and seasonal events", "संस्कृति और मौसमी आयोजन", "সংস্কৃতি ও মরসুমি অনুষ্ঠান", "संस्कृति र मौसमी कार्यक्रम"],
  eventsIntro: ["Festival dates and public programmes change from year to year. Confirm dates through local organisers before making travel plans.", "त्योहारों और सार्वजनिक कार्यक्रमों की तारीखें हर साल बदलती हैं। यात्रा की योजना से पहले स्थानीय आयोजकों से पुष्टि करें।", "উৎসব ও জনসাধারণের অনুষ্ঠানের তারিখ প্রতি বছর বদলায়। ভ্রমণের পরিকল্পনার আগে স্থানীয় আয়োজকদের কাছে নিশ্চিত করুন।", "चाडपर्व र सार्वजनिक कार्यक्रमका मिति हरेक वर्ष बदलिन्छन्। यात्रा योजना बनाउनुअघि स्थानीय आयोजकसँग पुष्टि गर्नुहोस्।"],
  eventsCommunity: ["Community festivals", "सामुदायिक त्योहार", "সম্প্রদায়ের উৎসব", "सामुदायिक चाडपर्व"],
  eventsCommunityCopy: ["Darjeeling's communities celebrate a range of cultural and religious festivals throughout the year. Ask locally what is happening during your visit and attend respectfully.", "दार्जिलिंग के समुदाय पूरे साल कई सांस्कृतिक और धार्मिक त्योहार मनाते हैं। अपनी यात्रा के दौरान होने वाले आयोजनों की स्थानीय जानकारी लें और सम्मानपूर्वक शामिल हों।", "দার্জিলিংয়ের বিভিন্ন সম্প্রদায় সারা বছর নানা সাংস্কৃতিক ও ধর্মীয় উৎসব পালন করে। আপনার ভ্রমণের সময় কী হচ্ছে স্থানীয়ভাবে জেনে নিন এবং সম্মানের সঙ্গে অংশ নিন।", "दार्जिलिङका समुदायले वर्षभरि विभिन्न सांस्कृतिक र धार्मिक चाडपर्व मनाउँछन्। यात्राका बेला के हुँदैछ स्थानीय रूपमा बुझ्नुहोस् र सम्मानपूर्वक सहभागी हुनुहोस्।"],
  eventsTea: ["Tea and local culture", "चाय और स्थानीय संस्कृति", "চা ও স্থানীয় সংস্কৃতি", "चिया र स्थानीय संस्कृति"],
  eventsTeaCopy: ["Seasonal tea experiences and cultural programmes may be organised by local groups or estates. Availability varies; check directly with organisers for current details.", "स्थानीय समूह या बागान मौसमी चाय अनुभव और सांस्कृतिक कार्यक्रम आयोजित कर सकते हैं। उपलब्धता बदलती है; मौजूदा जानकारी आयोजकों से लें।", "স্থানীয় দল বা বাগান মরসুমি চা-অভিজ্ঞতা ও সাংস্কৃতিক অনুষ্ঠানের আয়োজন করতে পারে। সুযোগ বদলায়; বর্তমান তথ্য আয়োজকদের কাছে জেনে নিন।", "स्थानीय समूह वा बगानले मौसमी चिया अनुभव र सांस्कृतिक कार्यक्रम आयोजना गर्न सक्छन्। उपलब्धता फरक हुन्छ; हालको जानकारी आयोजकसँग बुझ्नुहोस्।"],
  contactTitle: ["Plan your visit", "अपनी यात्रा की योजना बनाएँ", "আপনার ভ্রমণের পরিকল্পনা করুন", "आफ्नो यात्राको योजना बनाउनुहोस्"],
  contactIntro: ["Use the form to draft your trip details. This demo does not send or store submissions.", "अपनी यात्रा का विवरण तैयार करने के लिए फ़ॉर्म भरें। यह डेमो जानकारी न भेजता है, न सहेजता है।", "ভ্রমণের বিবরণ তৈরি করতে ফর্মটি ব্যবহার করুন। এই ডেমো কোনো তথ্য পাঠায় বা সংরক্ষণ করে না।", "यात्राको विवरण तयार गर्न फारम प्रयोग गर्नुहोस्। यो डेमोले कुनै विवरण पठाउँदैन वा सुरक्षित राख्दैन।"],
  formConnectedIntro: ["Your enquiry will be sent securely to the configured form service.", "आपकी पूछताछ सुरक्षित रूप से कॉन्फ़िगर की गई फ़ॉर्म सेवा को भेजी जाएगी।", "আপনার অনুরোধ নিরাপদে কনফিগার করা ফর্ম পরিষেবায় পাঠানো হবে।", "तपाईंको सोधपुछ सुरक्षित रूपमा कन्फिगर गरिएको फारम सेवामा पठाइनेछ।"],
  formTitle: ["Trip enquiry", "यात्रा पूछताछ", "ভ্রমণ সংক্রান্ত জিজ্ঞাসা", "यात्राबारे सोधपुछ"],
  formName: ["Your name", "आपका नाम", "আপনার নাম", "तपाईंको नाम"],
  formEmail: ["Email address", "ईमेल पता", "ইমেল ঠিকানা", "इमेल ठेगाना"],
  formDate: ["Preferred date", "पसंदीदा तारीख", "পছন্দের তারিখ", "रोजेको मिति"],
  formTravelers: ["Number of travellers", "यात्रियों की संख्या", "ভ্রমণকারীর সংখ্যা", "यात्रुहरूको सङ्ख्या"],
  formMessage: ["What would you like to explore?", "आप क्या देखना चाहेंगे?", "আপনি কী ঘুরে দেখতে চান?", "तपाईं के घुम्न चाहनुहुन्छ?"],
  formSubmit: ["Check form", "फ़ॉर्म जाँचें", "ফর্ম যাচাই করুন", "फारम जाँच्नुहोस्"],
  formSend: ["Send enquiry", "पूछताछ भेजें", "অনুরোধ পাঠান", "सोधপुछ पठाउनुहोस्"],
  formSendingButton: ["Sending…", "भेज रहे हैं…", "পাঠানো হচ্ছে…", "पठाइँदैछ…"],
  formDemo: ["Thanks, {name}. Demo mode: your details were not sent or stored.", "धन्यवाद, {name}। डेमो मोड: आपका विवरण न भेजा गया, न सहेजा गया।", "ধন্যবাদ, {name}। ডেমো মোড: আপনার তথ্য পাঠানো বা সংরক্ষণ করা হয়নি।", "धन्यवाद, {name}। डेमो मोड: तपाईंको विवरण पठाइएको वा सुरक्षित गरिएको छैन।"],
  formSending: ["Sending your enquiry…", "आपकी पूछताछ भेजी जा रही है…", "আপনার অনুরোধ পাঠানো হচ্ছে…", "तपाईंको सोधपुछ पठाइँदैछ…"],
  formSent: ["Your enquiry was submitted successfully.", "आपकी पूछताछ सफलतापूर्वक भेज दी गई।", "আপনার অনুরোধ সফলভাবে পাঠানো হয়েছে।", "तपाईंको सोधपुछ सफलतापूर्वक पठाइयो।"],
  formFailed: ["Your enquiry could not be sent. Please try again later.", "आपकी पूछताछ नहीं भेजी जा सकी। कृपया बाद में फिर प्रयास करें।", "আপনার অনুরোধ পাঠানো যায়নি। পরে আবার চেষ্টা করুন।", "तपाईंको सोधपुछ पठाउन सकिएन। कृपया पछि फेरि प्रयास गर्नुहोस्।"],
  mapTitle: ["Find Darjeeling", "दार्जिलिंग खोजें", "দার্জিলিং খুঁজুন", "दार्जिलिङ खोज्नुहोस्"],
  mapCopy: ["Darjeeling, West Bengal, India. Use the map for orientation and confirm current routes and local conditions before travelling.", "दार्जिलिंग, पश्चिम बंगाल, भारत। दिशा जानने के लिए मानचित्र देखें और यात्रा से पहले मौजूदा मार्ग व स्थानीय स्थिति जाँचें।", "দার্জিলিং, পশ্চিমবঙ্গ, ভারত। দিক বুঝতে মানচিত্র দেখুন এবং ভ্রমণের আগে বর্তমান পথ ও স্থানীয় পরিস্থিতি জেনে নিন।", "दार्जिलिङ, पश्चिम बङ्गाल, भारत। दिशा बुझ्न नक्सा हेर्नुहोस् र यात्राअघि हालको मार्ग तथा स्थानीय अवस्था जाँच्नुहोस्।"],
  mapFrameTitle: ["Map showing Darjeeling, West Bengal, India", "दार्जिलिंग, पश्चिम बंगाल, भारत का मानचित्र", "দার্জিলিং, পশ্চিমবঙ্গ, ভারতের মানচিত্র", "दार्जिलिङ, पश्चिम बङ्गाल, भारतको नक्सा"],
  mapDirections: ["Open directions in Google Maps", "Google Maps में दिशा-निर्देश खोलें", "Google Maps-এ দিকনির্দেশ খুলুন", "Google Maps मा दिशा खोल्नुहोस्"],
  footerCopy: ["Discover Darjeeling. Travel information can change; please verify details locally.", "दार्जिलिंग की खोज। यात्रा की जानकारी बदल सकती है; कृपया स्थानीय रूप से पुष्टि करें।", "দার্জিলিং ভ্রমণ। ভ্রমণের তথ্য বদলাতে পারে; স্থানীয়ভাবে যাচাই করুন।", "दार्जिलिङ भ्रमण। यात्रासम्बन्धी जानकारी बदलिन सक्छ; स्थानीय रूपमा पुष्टि गर्नुहोस्।"],
  modalTitle: ["Photo preview", "तस्वीर पूर्वावलोकन", "ছবির পূর্বরূপ", "तस्बिर पूर्वावलोकन"],
  modalClose: ["Close photo preview", "तस्वीर पूर्वावलोकन बंद करें", "ছবির পূর্বরূপ বন্ধ করুন", "तस्बिर पूर्वावलोकन बन्द गर्नुहोस्"]
};

const localeCodes = { en: "en", hi: "hi", bn: "bn", ne: "ne" };
const languagePicker = document.getElementById("languagePicker");
const favoritesStatus = document.getElementById("favoritesStatus");
const filterStatus = document.getElementById("filterStatus");
const filterCards = [...document.querySelectorAll(".destination-card")];
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImg");
const modalTitle = document.getElementById("imageModalTitle");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const plannerForm = document.getElementById("plannerForm");
const plannerStatus = document.getElementById("plannerStatus");
const itineraryResults = document.getElementById("itineraryResults");
let currentLanguage = "en";
let storageAvailable = true;
let savedPlaces = new Set();
let favoritesFeedback = "";
let formFeedback = "";
let formFeedbackName = "";
let plannerHasRun = false;
const filterTimers = new WeakMap();

function translate(key, values = {}) {
  const index = localeCodes[currentLanguage] === "hi" ? 1
    : localeCodes[currentLanguage] === "bn" ? 2
      : localeCodes[currentLanguage] === "ne" ? 3 : 0;
  let text = messages[key]?.[index] || messages[key]?.[0] || key;
  Object.entries(values).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, String(value));
  });
  return text;
}

function applyLanguage(language, persist = false) {
  if (!Object.hasOwn(localeCodes, language)) return;
  currentLanguage = language;
  document.documentElement.lang = localeCodes[language];
  document.title = translate("pageTitle");
  document.querySelector('meta[name="description"]').content = translate("metaDescription");
  document.querySelector('meta[property="og:title"]').content = translate("pageTitle");
  document.querySelector('meta[property="og:description"]').content = translate("metaDescription");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.setAttribute("title", translate(element.dataset.i18nTitle));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", translate(element.dataset.i18nAlt));
  });
  languagePicker.value = language;
  document.getElementById("contactIntro").textContent = translate(FORM_ENDPOINT ? "formConnectedIntro" : "contactIntro");
  document.getElementById("formSubmit").textContent = translate(FORM_ENDPOINT ? "formSend" : "formSubmit");

  if (persist) {
    try {
      localStorage.setItem("darjeeling-language", language);
    } catch (error) {
      storageAvailable = false;
      favoritesFeedback = "storageError";
    }
  }
  renderFavoriteButtons();
  renderFavoritesFeedback();
  renderFilters();
  if (formFeedback) formStatus.textContent = translate(formFeedback, { name: formFeedbackName });
  if (plannerHasRun) buildItinerary();
}

function renderFavoriteButtons() {
  document.querySelectorAll(".favorite-toggle").forEach((button) => {
    const isSaved = savedPlaces.has(button.dataset.placeId);
    button.textContent = translate(isSaved ? "removeSaved" : "savePlace");
    button.setAttribute("aria-pressed", String(isSaved));
    button.disabled = !storageAvailable;
  });
  document.getElementById("savedOnly").disabled = !storageAvailable;
}

function renderFavoritesFeedback() {
  if (!favoritesStatus) return;
  favoritesStatus.textContent = storageAvailable
    ? (favoritesFeedback ? translate(favoritesFeedback) : "")
    : translate("storageError");
}

function renderFilters() {
  const query = document.getElementById("attractionSearch").value.trim().toLocaleLowerCase(currentLanguage);
  const category = document.getElementById("categoryFilter").value;
  const savedOnly = document.getElementById("savedOnly").checked;
  let visibleCount = 0;

  filterCards.forEach((card) => {
    const searchableText = `${card.querySelector("h3").textContent} ${card.querySelector("p").textContent}`;
    const matchesQuery = searchableText.toLocaleLowerCase(currentLanguage).includes(query);
    const matchesCategory = category === "all" || card.dataset.category === category;
    const matchesSaved = !savedOnly || savedPlaces.has(card.dataset.placeId);
    const visible = matchesQuery && matchesCategory && matchesSaved;
    const column = card.parentElement;

    if (visible) {
      const wasHidden = column.hidden;
      const timer = filterTimers.get(card);
      if (timer) window.clearTimeout(timer);
      filterTimers.delete(card);
      column.hidden = false;
      card.classList.remove("filter-exit", "filter-enter");
      if (wasHidden && !prefersReducedMotion.matches) {
        card.classList.add("filter-enter");
        filterTimers.set(card, window.setTimeout(() => {
          card.classList.remove("filter-enter");
          filterTimers.delete(card);
        }, 560));
      }
    } else if (!column.hidden) {
      const timer = filterTimers.get(card);
      if (timer) window.clearTimeout(timer);
      card.classList.remove("filter-enter");
      if (prefersReducedMotion.matches) {
        column.hidden = true;
      } else {
        card.classList.add("filter-exit");
        filterTimers.set(card, window.setTimeout(() => {
          if (card.classList.contains("filter-exit")) {
            column.hidden = true;
            card.classList.remove("filter-exit");
          }
          filterTimers.delete(card);
        }, 230));
      }
    }

    if (visible) visibleCount += 1;
  });

  filterStatus.textContent = visibleCount
    ? translate("resultsCount", { visible: visibleCount, total: filterCards.length })
    : translate("noMatches");
}

function loadPreferences() {
  try {
    const storedLanguage = localStorage.getItem("darjeeling-language");
    const storedPlaces = localStorage.getItem("darjeeling-saved-places");
    if (storedLanguage && Object.hasOwn(localeCodes, storedLanguage)) currentLanguage = storedLanguage;
    if (storedPlaces) {
      const parsed = JSON.parse(storedPlaces);
      if (!Array.isArray(parsed) || parsed.some((place) => typeof place !== "string")) {
        throw new TypeError("Saved places data has an unexpected format.");
      }
      const validIds = new Set(filterCards.map((card) => card.dataset.placeId));
      savedPlaces = new Set(parsed.filter((place) => validIds.has(place)));
    }
  } catch (error) {
    storageAvailable = false;
    favoritesFeedback = "storageError";
  }
}

document.querySelectorAll(".favorite-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    if (!storageAvailable) {
      renderFavoritesFeedback();
      return;
    }
    const placeId = button.dataset.placeId;
    const wasSaved = savedPlaces.has(placeId);
    if (wasSaved) savedPlaces.delete(placeId);
    else savedPlaces.add(placeId);

    try {
      localStorage.setItem("darjeeling-saved-places", JSON.stringify([...savedPlaces]));
      favoritesFeedback = wasSaved ? "favoritesRemoved" : "favoritesSaved";
    } catch (error) {
      if (wasSaved) savedPlaces.add(placeId);
      else savedPlaces.delete(placeId);
      storageAvailable = false;
      favoritesFeedback = "storageError";
    }
    renderFavoriteButtons();
    renderFavoritesFeedback();
    renderFilters();
  });
});

document.getElementById("attractionSearch").addEventListener("input", renderFilters);
document.getElementById("categoryFilter").addEventListener("change", renderFilters);
document.getElementById("savedOnly").addEventListener("change", renderFilters);

function buildItinerary() {
  const selectedInterests = [...document.querySelectorAll(".planner-interest:checked")].map((input) => input.value);
  const places = filterCards.filter((card) => {
    const interests = card.dataset.interests.split(",");
    return selectedInterests.some((interest) => interests.includes(interest));
  });
  itineraryResults.replaceChildren();

  if (!places.length) {
    plannerStatus.textContent = translate("plannerNoPlaces");
    return;
  }

  const requestedDays = Number(document.getElementById("tripDays").value);
  const placesPerDay = requestedDays === 1 ? 3 : 2;
  const plannedPlaces = places.slice(0, requestedDays * placesPerDay);
  const dayCount = Math.ceil(plannedPlaces.length / placesPerDay);

  for (let day = 0; day < dayCount; day += 1) {
    const column = document.createElement("div");
    column.className = "col-md-6";
    const article = document.createElement("article");
    article.className = "event-card itinerary-day";
    const heading = document.createElement("h3");
    heading.className = "h5";
    heading.textContent = translate("dayTitle", { day: day + 1 });
    const list = document.createElement("ul");
    list.className = "itinerary-list mb-0";

    plannedPlaces.slice(day * placesPerDay, (day + 1) * placesPerDay).forEach((card) => {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = card.querySelector("h3").textContent;
      const description = document.createElement("p");
      description.className = "small mb-2";
      description.textContent = card.querySelector("p").textContent;
      item.append(title, description);
      list.append(item);
    });

    article.append(heading, list);
    column.append(article);
    itineraryResults.append(column);
  }

  plannerStatus.textContent = translate("plannerReady", {
    count: plannedPlaces.length,
    days: dayCount
  });
}

plannerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  plannerHasRun = true;
  buildItinerary();
});

languagePicker.addEventListener("change", (event) => {
  applyLanguage(event.target.value, true);
});

imageModal.addEventListener("show.bs.modal", (event) => {
  const trigger = event.relatedTarget;
  if (!(trigger instanceof HTMLElement)) return;
  modalImage.src = trigger.dataset.image;
  modalImage.alt = translate(trigger.dataset.i18nImageAlt) || trigger.dataset.imageAlt || "";
  modalTitle.textContent = translate(trigger.dataset.i18nImageTitle) || trigger.dataset.imageTitle || translate("modalTitle");
});

imageModal.addEventListener("hidden.bs.modal", () => {
  modalImage.removeAttribute("src");
  modalImage.alt = "";
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  formFeedbackName = name;

  if (!FORM_ENDPOINT) {
    formFeedback = "formDemo";
    formStatus.textContent = translate(formFeedback, { name });
    return;
  }
  if (!FORM_ENDPOINT.startsWith("https://")) {
    console.error("The enquiry form endpoint must use HTTPS.");
    formFeedback = "formFailed";
    formStatus.textContent = translate(formFeedback);
    return;
  }

  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = translate("formSendingButton");
  formStatus.textContent = translate("formSending");
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error(`Form endpoint returned ${response.status}.`);
    formFeedback = "formSent";
    formStatus.textContent = translate(formFeedback);
    contactForm.reset();
  } catch (error) {
    console.error("Could not send the trip enquiry.", error);
    formFeedback = "formFailed";
    formStatus.textContent = translate(formFeedback);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = translate(FORM_ENDPOINT ? "formSend" : "formSubmit");
  }
});

const visitDate = document.getElementById("visitDate");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
visitDate.min = today.toISOString().slice(0, 10);
document.getElementById("currentYear").textContent = String(new Date().getFullYear());

const navMenu = document.getElementById("navmenu");
navMenu.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 991.98px)").matches) {
      bootstrap.Collapse.getInstance(navMenu)?.hide();
    }
  });
});

loadPreferences();
applyLanguage(currentLanguage);

function setupSmoothAnchorNavigation() {
  let animationFrame = 0;
  const cancelScroll = () => {
    if (!animationFrame) return;
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  };

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || event.defaultPrevented || event.button !== 0
      || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = document.getElementById(decodeURIComponent(anchor.hash.slice(1)));
    if (!target) return;

    event.preventDefault();
    cancelScroll();
    const focusTarget = () => {
      if (event.detail !== 0) return;
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    if (window.location.hash !== anchor.hash) {
      window.history.pushState(null, "", anchor.hash);
    }

    const scrollToTarget = () => {
      const navbarHeight = document.querySelector(".navbar").getBoundingClientRect().height;
      const startY = window.scrollY;
      const targetY = Math.max(0, startY + target.getBoundingClientRect().top - navbarHeight - 12);

      if (prefersReducedMotion.matches || Math.abs(targetY - startY) < 2) {
        window.scrollTo(0, targetY);
        focusTarget();
        return;
      }

      const distance = targetY - startY;
      const duration = Math.min(1200, Math.max(620, Math.abs(distance) * 0.32));
      const startedAt = performance.now();

      function tick(now) {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo(0, startY + distance * eased);

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(tick);
        } else {
          animationFrame = 0;
          focusTarget();
        }
      }

      animationFrame = window.requestAnimationFrame(tick);
    };

    if (navMenu.contains(anchor) && window.matchMedia("(max-width: 991.98px)").matches
      && navMenu.classList.contains("collapsing")) {
      navMenu.addEventListener("hidden.bs.collapse", scrollToTarget, { once: true });
    } else {
      scrollToTarget();
    }
  });

  window.addEventListener("wheel", cancelScroll, { passive: true });
  window.addEventListener("touchstart", cancelScroll, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
      cancelScroll();
    }
  });
}

function setupScrollReveal() {
  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    ".section-heading, .section-intro, .content-card, .destination-card, .filter-panel, .planner-panel, .event-card"
  );
  document.documentElement.dataset.motion = "on";
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });

  targets.forEach((target, index) => {
    target.classList.add("reveal-on-scroll");
    target.style.setProperty("--reveal-delay", `${(index % 3) * 65}ms`);
    observer.observe(target);
  });
}

setupSmoothAnchorNavigation();
setupScrollReveal();
