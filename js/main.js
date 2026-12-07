/* Kurd Solar Energy — site script */
(() => {
  "use strict";

  /* ======== Business settings: edit these ======== */
  const PHONE_INTL = "9647721063138";   // WhatsApp / phone, international format, digits only
  const FACEBOOK_URL = "";                // e.g. "https://www.facebook.com/your.page" (empty = hidden)
  /* ================================================ */

  /* ---- Calculator assumptions (a rough guide, shown to visitors as such) ----
     1 amp from the generator ≈ 0.22 kW at 220 V. Visitors use about half their amps on average.
     The battery covers 60% of the cut hours (the rest fall in daylight, when the panels cover the load).
     Panels are sized for January, the weakest month: PVGIS-SARAH3 gives 91.1 kWh for 1 kWp at
     Kareza Wshk (31° tilt, 14% losses), i.e. 2.94 kWh per kWp per day. Panels ≈ 600 W each. */
  const KW_PER_AMP = 0.22, AVG_USE = 0.5, BATTERY_SHARE = 0.6, JAN_KWH_PER_KWP_DAY = 91.1 / 31, PANEL_KW = 0.6;
  const INVERTER_SIZES = [3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30];

  const I18N = {
    ckb: {
      meta_title: "کورد سۆلار ئینێرجی | سۆلار پەناڵ، ئینڤێرتەر و پاتری لیثیۆم لە سلێمانی",
      meta_desc: "کورد سۆلار ئینێرجی: پاتری لیثیۆم، ئینڤێرتەر و سۆلار پەناڵ بە باشترین جۆر؛ دابینکردن و دامەزراندن لە سەرجەم کوردستان و عێراق. کارێزە وشک، سلێمانی.",
      skip: "بازبدە بۆ ناوەڕۆک",
      brand_name: "کورد سۆلار ئینێرجی", brand_sub: "Kurd Solar Energy",
      nav_label: "لیستی سەرەکی", nav_calc: "قەبارەی سیستەم", nav_products: "بەرهەمەکان", nav_process: "چۆن کار دەکەین", nav_faq: "پرسیارەکان", nav_contact: "پەیوەندی",
      menu: "لیست", cta_wa_short: "واتسئاپ", cta_wa: "نامە بنێرە لە واتسئاپ", cta_call: "پەیوەندی", cta_calc: "سیستەمەکەت هەژمار بکە",
      hero_place: "کارێزە وشک، سلێمانی",
      hero_title: "وێستگەی کارەبای خۆت، لەسەر سەربانی ماڵەکەت.",
      hero_lead: "سۆلار پەناڵ، ئینڤێرتەر و پاتری لیثیۆم بە باشترین جۆر. لە سەرجەم کوردستان و عێراق دابینی دەکەین و دایدەمەزرێنین.",
      calc_title: "لەو ئەمپێرانەوە دەست پێبکە کە ئێستا لە مۆلیدە وەریدەگریت.",
      calc_lead: "هەردوو سلایدەرەکە بجوڵێنە. قەبارەیەکی سەرەتایی بۆ سیستەمەکەت پیشان دەدەین و بە یەک کرتە دەتوانیت بۆمانی بنێریت.",
      q_amps: "ئەمپێری مۆلیدە", q_hours: "کاتژمێرەکانی بڕانی کارەبای نیشتمانی لە ڕۆژێکدا",
      unit_amp: "ئەمپێر", unit_hours: "کاتژمێر",
      result_title: "سیستەمێک بۆ دەستپێکردن", r_load: "باری کارەباکەت: نزیکەی {kw} کیلۆوات",
      r_inv: "ئینڤێرتەری هایبرید", r_bat: "پاتری لیثیۆم", r_pv: "سۆلار پەناڵ",
      u_kw: "کیلۆوات", u_kwh: "کیلۆوات‌کاتژمێر", u_panels: "پەناڵ",
      r_pv_sub: "هەریەکە نزیکەی ٦٠٠ وات، کۆی گشتی نزیکەی {kwp} کیلۆوات",
      calc_send: "ئەم ژمارانە لە واتسئاپ بنێرە",
      calc_note: "تەنها ڕێنماییەکی نزیکەییە، نرخ نییە. وا دادەنێت بە تێکڕا نیوەی ئەمپێرەکانت بەکاردەهێنیت و هەندێک لە کاتەکانی بڕان بە ڕۆژن، و پەناڵەکان بەپێی خۆری مانگی کانوونی دووەم لە سلێمانی هەژمار دەکات (داتای PVGIS). هەموو ژمارەکان لە کاتی سەردانەکەدا پشتڕاست دەکەینەوە.",
      wa_calc: "سڵاو، من {a} ئەمپێر لە مۆلیدە وەردەگرم و کارەبای نیشتمانی ڕۆژانە نزیکەی {h} کاتژمێر دەبڕێت. ماڵپەڕەکەتان ئینڤێرتەری {inv} کیلۆوات، پاتری لیثیۆمی {bat} کیلۆوات‌کاتژمێر و {n} پەناڵ پێشنیار دەکات. دەتوانن ڕێنماییم بکەن؟",
      products_title: "سێ بەش، یەک سیستەم.",
      products_lead: "هەر سیستەمێک کە دایدەمەزرێنین لەم سێ بەشە پێکدێت. هەریەکەیان بە باشترین جۆر هەڵدەبژێرین و لەگەڵ یەکتری دەیانگونجێنین.",
      p_bat: "پاتری لیثیۆم", p_bat_role: "ماڵەکەت لە شەو و کاتی بڕانی کارەبادا ڕووناک دەهێڵێتەوە.",
      p_bat_desc: "ئەو وزەیەی پەناڵەکانت بە ڕۆژ بەرهەمی دەهێنن هەڵیدەگرێت بۆ شەو و کاتی بڕانی کارەبا. بەراورد بە پاتری ئاسایی، لیثیۆم تەمەنی درێژترە، خێراتر بارگاوی دەبێت و زۆر کەمتر پێویستی بە چاکسازی هەیە.",
      p_inv: "ئینڤێرتەر", p_inv_role: "مێشکی سیستەمەکە.",
      p_inv_desc: "ئینڤێرتەری هایبرید کارەبای پەناڵ و پاتری دەکات بە کارەبای ماڵ، و خۆی لە نێوان خۆر، پاتری و کارەبای نیشتمانیدا دەگۆڕێت بەبێ ئەوەی تۆ هیچ بکەیت.",
      p_pv: "سۆلار پەناڵ", p_pv_role: "سەرچاوەی کارەباکە.",
      p_pv_desc: "پەناڵەکان لەسەر سەربان یان زەوی تیشکی خۆر دەکەن بە کارەبا. ژمارە و لارییان بەپێی سەربان و بەکارهێنانەکەت دیاری دەکەین؛ لە سلێمانی باشترین لاری نزیکەی ٣١ پلەیە.",
      ask: "پرسیار لەسەر ئەمە بکە", wa_ask: "سڵاو، پرسیارم هەیە دەربارەی {p}.",
      process_title: "سیستەمەکە چۆن دەگاتە سەر سەربانەکەت.",
      s1_t: "ئەمپێرەکانتمان بۆ بنێرە", s1_d: "لە واتسئاپ پێمان بڵێ چەند ئەمپێر وەردەگریت و کام ئامێرانەت لە هەمووی گرنگترن.",
      s2_t: "سەردانت دەکەین", s2_d: "سەربان، تەلبەندی و شوێنی تیشکی خۆر دەپشکنین، پاشان قەبارەی سیستەمەکە دیاری دەکەین.",
      s3_t: "یەک نرخی ڕوون", s3_d: "هەموو بەشەکان و دامەزراندن، لە یەک نرخدا.",
      s4_t: "دامەزراندن و بەدواداچوون", s4_d: "دایدەمەزرێنین، تاقی دەکەینەوە و پێت دەڵێین چۆن کار دەکات؛ دواتریش لەگەڵتین.",
      faq_title: "پرسیارە باوەکان",
      q1: "دەتوانم بەشداریی مۆلیدەکەم بهێڵمەوە؟", a1: "بەڵێ. ئینڤێرتەری هایبرید لەگەڵ مۆلیدە و کارەبای نیشتمانیدا کار دەکات، بۆیە دەتوانیت هەریەکێکیان وەک یەدەگ بهێڵیتەوە.",
      q2: "ئایا سیستەمەکە لە کاتی بڕانی کارەبادا کار دەکات؟", a2: "بەڵێ، ئەگەر ئینڤێرتەری هایبرید و پاتری هەبێت. پەناڵ و پاتری ماڵەکە بەڕێوە دەبەن تا کارەبای نیشتمانی دێتەوە.",
      q3: "بۆچی لیثیۆم و نەک پاتری ئاسایی؟", a3: "پاتری لیثیۆم تەمەنی درێژترە، خێراتر بارگاوی دەبێت، سووکترە و زۆر کەمتر لە پاتری ئاسایی پێویستی بە چاکسازی هەیە.",
      q4: "لە دەرەوەی سلێمانیش دادەمەزرێنن؟", a4: "بەڵێ. بنکەمان لە کارێزە وشکی سلێمانییە و لە سەرجەم کوردستان و عێراق دادەمەزرێنین.",
      q5: "دوای دامەزراندن چی دەبێت؟", a5: "بۆ پشکنین، چاککردنەوە و گەورەکردنی سیستەمەکەت لە داهاتوودا لەگەڵتین. تەنها پەیوەندیمان پێوە بکە یان نامە بنێرە.",
      contact_title: "لە کارێزە وشک سەردانمان بکە، یان ئێمە دێینە لات.",
      contact_lead: "لە واتسئاپ نامەمان بۆ بنێرە یان پەیوەندی بکە. ئەمپێر و ناوچەکەتمان پێ بڵێ، ئەوی تری لای ئێمە.",
      phone_display: "٠٧٧٢ ١٠٦ ٣١٣٨", wa_display: "+٩٦٤ ٧٧٢ ١٠٦ ٣١٣٨",
      label_office: "نووسینگە", label_whatsapp: "واتسئاپ", label_facebook: "فەیسبووک",
      contact_address: "کارێزە وشک، سلێمانی، هەرێمی کوردستان، عێراق",
      map_note: "بۆ شوێنی ورد پەیوەندیمان پێوە بکە.", map_open: "کردنەوە لە گووگڵ ماپ", map_title: "نەخشەی کارێزە وشک، سلێمانی",
      footer_tag: "بۆ خزمەتگوزاری سیستەمی سۆلار لە سەرجەم کوردستان و عێراق، بە باشترین جۆری پاتری لیثیۆم، ئینڤێرتەر و سۆلار پەناڵ.",
      footer_links: "ماڵپەڕ", footer_contact: "پەیوەندی", footer_address: "کارێزە وشک، سلێمانی",
      wa_message: "سڵاو، دەمەوێت زانیاری لەسەر سیستەمی سۆلار وەربگرم.",
    },

    ar: {
      meta_title: "كورد سولار إنرجي | ألواح شمسية وإنفرترات وبطاريات ليثيوم في السليمانية",
      meta_desc: "كورد سولار إنرجي: بطاريات ليثيوم وإنفرترات وألواح شمسية بأفضل الأنواع؛ توريد وتركيب في جميع أنحاء كوردستان والعراق. كاريزة وشك، السليمانية.",
      skip: "انتقل إلى المحتوى",
      brand_name: "كورد سولار إنرجي", brand_sub: "Kurd Solar Energy",
      nav_label: "القائمة الرئيسية", nav_calc: "احسب نظامك", nav_products: "المنتجات", nav_process: "طريقة عملنا", nav_faq: "الأسئلة", nav_contact: "تواصل",
      menu: "القائمة", cta_wa_short: "واتساب", cta_wa: "راسلنا على واتساب", cta_call: "اتصال", cta_calc: "احسب نظامك",
      hero_place: "كاريزة وشك، السليمانية",
      hero_title: "محطة كهرباء خاصة بك، على سطح منزلك.",
      hero_lead: "ألواح شمسية وإنفرترات وبطاريات ليثيوم بأفضل الأنواع. نوفّرها ونركّبها في جميع أنحاء كوردستان والعراق.",
      calc_title: "ابدأ من الأمبيرات التي تأخذها من المولدة الآن.",
      calc_lead: "حرّك المؤشرين. نعطيك حجماً مبدئياً لنظامك، ويمكنك إرساله إلينا بلمسة واحدة.",
      q_amps: "أمبيرات المولدة", q_hours: "ساعات انقطاع الكهرباء الوطنية يومياً",
      unit_amp: "أمبير", unit_hours: "ساعة",
      result_title: "نظام للبدء", r_load: "حملك: نحو {kw} كيلوواط",
      r_inv: "إنفرتر هجين", r_bat: "بطارية ليثيوم", r_pv: "ألواح شمسية",
      u_kw: "كيلوواط", u_kwh: "كيلوواط ساعة", u_panels: "لوح",
      r_pv_sub: "نحو ٦٠٠ واط لكل لوح، والمجموع نحو {kwp} كيلوواط",
      calc_send: "أرسل هذه الأرقام على واتساب",
      calc_note: "دليل تقريبي وليس عرض سعر. يفترض أنك تستخدم نحو نصف أمبيراتك في المتوسط وأن بعض ساعات الانقطاع تقع في النهار، ويحسب الألواح على شمس كانون الثاني في السليمانية (بيانات PVGIS). نؤكّد كل الأرقام عند زيارتنا.",
      wa_calc: "مرحباً، آخذ {a} أمبير من المولدة والكهرباء الوطنية تنقطع نحو {h} ساعة يومياً. موقعكم يقترح إنفرتر {inv} كيلوواط وبطارية ليثيوم {bat} كيلوواط ساعة، وعدد الألواح {n}. هل يمكنكم نصحي؟",
      products_title: "ثلاث قطع، نظام واحد.",
      products_lead: "كل نظام نركّبه يتكوّن من هذه القطع الثلاث. نختار كلاً منها بأفضل نوعية ونطابقها مع بعضها.",
      p_bat: "بطارية ليثيوم", p_bat_role: "تُبقي منزلك مضاءً ليلاً وأثناء انقطاع الكهرباء.",
      p_bat_desc: "تخزّن الطاقة التي تنتجها ألواحك نهاراً لليل ولأوقات انقطاع الكهرباء. مقارنةً بالبطاريات العادية، تدوم الليثيوم أطول وتُشحن أسرع وتحتاج صيانة أقل بكثير.",
      p_inv: "إنفرتر", p_inv_role: "عقل النظام.",
      p_inv_desc: "يحوّل الإنفرتر الهجين كهرباء الألواح والبطارية إلى كهرباء منزلية، وينتقل وحده بين الشمس والبطارية والكهرباء الوطنية دون أن تفعل شيئاً.",
      p_pv: "ألواح شمسية", p_pv_role: "مصدر الكهرباء.",
      p_pv_desc: "تحوّل الألواح على السطح أو الأرض ضوء الشمس إلى كهرباء. نحدّد عددها وزاويتها حسب سطحك واستهلاكك؛ في السليمانية أفضل زاوية ميل نحو ٣١ درجة.",
      ask: "اسأل عن هذا", wa_ask: "مرحباً، لدي سؤال عن {p}.",
      process_title: "كيف يصل النظام إلى سطح منزلك.",
      s1_t: "أرسل لنا أمبيراتك", s1_d: "أخبرنا على واتساب كم أمبير تأخذ وأي الأجهزة هي الأهم لك.",
      s2_t: "نزورك", s2_d: "نفحص السطح والتمديدات ومكان سقوط الشمس، ثم نحدّد حجم النظام.",
      s3_t: "سعر واحد واضح", s3_d: "كل القطع والتركيب، في سعر واحد.",
      s4_t: "التركيب والمتابعة", s4_d: "نركّب ونختبر ونشرح لك طريقة العمل، ونبقى معك بعدها.",
      faq_title: "أسئلة نسمعها كثيراً",
      q1: "هل يمكنني الإبقاء على اشتراك المولدة؟", a1: "نعم. يعمل الإنفرتر الهجين مع المولدة والكهرباء الوطنية، فيمكنك الإبقاء على أيٍّ منهما كاحتياط.",
      q2: "هل يعمل النظام أثناء انقطاع الكهرباء؟", a2: "نعم، عند وجود إنفرتر هجين وبطارية. تشغّل الألواح والبطارية المنزل حتى تعود الكهرباء الوطنية.",
      q3: "لماذا الليثيوم وليس البطاريات العادية؟", a3: "تدوم بطاريات الليثيوم أطول وتُشحن أسرع وأخف وزناً وتحتاج صيانة أقل بكثير من البطاريات العادية.",
      q4: "هل تركّبون خارج السليمانية؟", a4: "نعم. مقرّنا في كاريزة وشك بالسليمانية، ونركّب في جميع أنحاء كوردستان والعراق.",
      q5: "ماذا بعد التركيب؟", a5: "نبقى معك للفحص والإصلاح وتوسيع النظام لاحقاً. فقط اتصل بنا أو راسلنا.",
      contact_title: "زرنا في كاريزة وشك، أو نأتي إليك.",
      contact_lead: "راسلنا على واتساب أو اتصل بنا. أخبرنا بأمبيراتك ومنطقتك، والباقي علينا.",
      phone_display: "٠٧٧٢ ١٠٦ ٣١٣٨", wa_display: "+٩٦٤ ٧٧٢ ١٠٦ ٣١٣٨",
      label_office: "المكتب", label_whatsapp: "واتساب", label_facebook: "فيسبوك",
      contact_address: "كاريزة وشك، السليمانية، إقليم كوردستان، العراق",
      map_note: "اتصل بنا لمعرفة الموقع بالضبط.", map_open: "افتح في خرائط Google", map_title: "خريطة كاريزة وشك، السليمانية",
      footer_tag: "خدمات أنظمة الطاقة الشمسية في جميع أنحاء كوردستان والعراق، بأفضل أنواع بطاريات الليثيوم والإنفرترات والألواح الشمسية.",
      footer_links: "الموقع", footer_contact: "تواصل", footer_address: "كاريزة وشك، السليمانية",
      wa_message: "مرحباً، أريد معلومات عن نظام الطاقة الشمسية.",
    },

    en: {
      meta_title: "Kurd Solar Energy | Solar panels, inverters and lithium batteries in Sulaymaniyah",
      meta_desc: "Kurd Solar Energy: lithium batteries, inverters and solar panels of the best grade, supplied and installed across Kurdistan and Iraq. Kareza Wshk, Sulaymaniyah.",
      skip: "Skip to content",
      brand_name: "Kurd Solar Energy", brand_sub: "کورد سۆلار ئینێرجی",
      nav_label: "Main menu", nav_calc: "Size your system", nav_products: "Products", nav_process: "How we work", nav_faq: "Questions", nav_contact: "Contact",
      menu: "Menu", cta_wa_short: "WhatsApp", cta_wa: "Message us on WhatsApp", cta_call: "Call", cta_calc: "Work out your system",
      hero_place: "Kareza Wshk, Sulaymaniyah",
      hero_title: "Your own power station, on your roof.",
      hero_lead: "Solar panels, inverters and lithium batteries of the best grade. We supply and install them across Kurdistan and Iraq.",
      calc_title: "Start from the amps you take from the generator.",
      calc_lead: "Move the two sliders. We'll show a starting size for your system, and you can send it to us in one tap.",
      q_amps: "Amps from the generator", q_hours: "Hours without national power, per day",
      unit_amp: "A", unit_hours: "h",
      result_title: "A system to start from", r_load: "Your load: about {kw} kW",
      r_inv: "Hybrid inverter", r_bat: "Lithium battery", r_pv: "Solar panels",
      u_kw: "kW", u_kwh: "kWh", u_panels: "panels",
      r_pv_sub: "About 600 W each, {kwp} kW in total",
      calc_send: "Send these numbers on WhatsApp",
      calc_note: "A rough guide, not a quote. It assumes you use about half your amps on average and that some cut hours fall in daylight, and it sizes the panels for January sun in Sulaymaniyah (PVGIS data). We confirm every number when we visit.",
      wa_calc: "Hello, I take {a} amps from the generator and the national power is off about {h} hours a day. Your site suggests a {inv} kW inverter, a {bat} kWh lithium battery and {n} panels. Can you advise me?",
      products_title: "Three parts, one system.",
      products_lead: "Every system we install is built from these three. We choose each one in the best grade and match them to each other.",
      p_bat: "Lithium batteries", p_bat_role: "Keeps the lights on at night and through power cuts.",
      p_bat_desc: "Stores the energy your panels make during the day for the night and for power cuts. Compared with ordinary batteries, lithium lasts longer, charges faster and needs far less maintenance.",
      p_inv: "Inverters", p_inv_role: "The brain of the system.",
      p_inv_desc: "A hybrid inverter turns solar and battery power into household power, and switches between the sun, the battery and the national grid on its own, without you doing anything.",
      p_pv: "Solar panels", p_pv_role: "Where the power comes from.",
      p_pv_desc: "Panels on your roof or on the ground turn sunlight into electricity. We set how many and at what angle for your roof and your use; in Sulaymaniyah the best tilt is about 31°.",
      ask: "Ask about this", wa_ask: "Hello, I have a question about {p}.",
      process_title: "How a system gets to your roof.",
      s1_t: "Send us your amps", s1_d: "Tell us on WhatsApp how many amps you take and which appliances matter most.",
      s2_t: "We visit", s2_d: "We check the roof, the wiring and where the sun falls, then size the system.",
      s3_t: "One clear price", s3_d: "Every part and the installation, in a single price.",
      s4_t: "Installed and looked after", s4_d: "We install, test and show you how it works, and we stay with you after.",
      faq_title: "Questions we hear often",
      q1: "Can I keep my generator subscription?", a1: "Yes. A hybrid inverter works alongside the generator and the national grid, so you can keep either one as backup.",
      q2: "Does the system work during power cuts?", a2: "Yes, when it has a hybrid inverter and a battery. The panels and the battery run the house until the national power comes back.",
      q3: "Why lithium and not ordinary batteries?", a3: "Lithium batteries last longer, charge faster, weigh less and need far less maintenance than ordinary batteries.",
      q4: "Do you install outside Sulaymaniyah?", a4: "Yes. We're based in Kareza Wshk, Sulaymaniyah, and install across Kurdistan and Iraq.",
      q5: "What happens after installation?", a5: "We stay with you for checkups, repairs and adding to the system later. Just call or send a message.",
      contact_title: "Visit us in Kareza Wshk, or we'll come to you.",
      contact_lead: "Message us on WhatsApp or call. Tell us your amps and your area, and we'll take it from there.",
      phone_display: "0772 106 3138", wa_display: "+964 772 106 3138",
      label_office: "Office", label_whatsapp: "WhatsApp", label_facebook: "Facebook",
      contact_address: "Kareza Wshk, Sulaymaniyah, Kurdistan Region, Iraq",
      map_note: "Call us for the exact location.", map_open: "Open in Google Maps", map_title: "Map of Kareza Wshk, Sulaymaniyah",
      footer_tag: "Solar systems across Kurdistan and Iraq, with the best grade of lithium batteries, inverters and solar panels.",
      footer_links: "Site", footer_contact: "Contact", footer_address: "Kareza Wshk, Sulaymaniyah",
      wa_message: "Hello, I'd like information about a solar system.",
    },
  };

  const DIR = { ckb: "rtl", ar: "rtl", en: "ltr" };
  const OG_LOCALE = { ckb: "ckb_IQ", ar: "ar_IQ", en: "en_US" };
  const EASTERN = "٠١٢٣٤٥٦٧٨٩";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = "ckb";
  let lenis = null;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const t = (k) => (I18N[lang] && I18N[lang][k]) ?? I18N.ckb[k] ?? "";
  const digits = (s) => (lang === "en" ? String(s) : String(s).replace(/[0-9]/g, (d) => EASTERN[d]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmt = (v, dec = 0) => digits(dec && Math.abs(v - Math.round(v)) >= 0.05 ? v.toFixed(dec).replace(".", lang === "en" ? "." : "٫") : String(Math.round(v)));
  const fill = (s, map) => s.replace(/\{(\w+)\}/g, (_, k) => map[k] ?? "");
  const waHref = (text) => `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`;

  /* ---------------- Hero words ---------------- */
  function splitWords(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach((word, i) => {
      const w = document.createElement("span");
      w.className = "w";
      w.style.setProperty("--i", i);
      w.textContent = word;
      el.appendChild(w);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }

  /* ---------------- Language ---------------- */
  function applyLanguage(next, persist) {
    lang = I18N[next] ? next : "ckb";
    const root = document.documentElement;
    root.lang = lang;
    root.dir = DIR[lang];

    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$("[data-i18n-title]").forEach((el) => el.setAttribute("title", t(el.dataset.i18nTitle)));
    $$("[data-num]").forEach((el) => { el.textContent = digits(el.dataset.num); });
    $$("[data-year]").forEach((el) => { el.textContent = digits(new Date().getFullYear()); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$("[data-words]").forEach(splitWords);

    document.title = t("meta_title");
    $('meta[name="description"]')?.setAttribute("content", t("meta_desc"));
    $('meta[property="og:locale"]')?.setAttribute("content", OG_LOCALE[lang]);

    $$("[data-wa]").forEach((a) => { a.href = waHref(t("wa_message")); });
    $$("[data-wa-ask]").forEach((a) => { a.href = waHref(fill(t("wa_ask"), { p: t(a.dataset.waAsk) })); });

    calc(false);

    if (persist) {
      try { localStorage.setItem("ks-lang", lang); } catch (e) { /* ignore */ }
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
    }
  }

  function initialLanguage() {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && I18N[q]) return q;
    try { const s = localStorage.getItem("ks-lang"); if (s && I18N[s]) return s; } catch (e) { /* ignore */ }
    return "ckb";
  }

  /* ---------------- Calculator ---------------- */
  const ampsEl = $("#amps"), hoursEl = $("#hours");
  const shown = { inv: 3, bat: 10, pv: 7 };
  const tweens = {};

  function sizeSystem(amps, hours) {
    const loadKW = amps * KW_PER_AMP;
    const inv = INVERTER_SIZES.find((s) => s >= loadKW * 1.25) ?? INVERTER_SIZES[INVERTER_SIZES.length - 1];
    const avgKW = loadKW * AVG_USE;
    const bat = Math.max(5, Math.ceil((avgKW * hours * BATTERY_SHARE) / 5) * 5);
    const kwp = clamp((avgKW * hours) / JAN_KWH_PER_KWP_DAY, inv * 0.8, inv * 1.5);
    const panels = Math.max(4, Math.ceil(kwp / PANEL_KW));
    return { loadKW, inv, bat, panels, kwp: panels * PANEL_KW };
  }

  function tweenTo(key, el, value) {
    cancelAnimationFrame(tweens[key]);
    const from = shown[key];
    if (reduceMotion || from === value) { shown[key] = value; el.textContent = fmt(value); return; }
    const start = performance.now(), dur = 450;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const v = from + (value - from) * (1 - Math.pow(1 - p, 3));
      el.textContent = fmt(v);
      if (p < 1) tweens[key] = requestAnimationFrame(step);
      else { shown[key] = value; el.textContent = fmt(value); }
    };
    tweens[key] = requestAnimationFrame(step);
  }

  function setTrack(input) {
    const p = ((input.value - input.min) / (input.max - input.min)) * 100;
    input.style.setProperty("--p", `${p}%`);
  }

  function calc(animate = true) {
    if (!ampsEl) return;
    const amps = +ampsEl.value, hours = +hoursEl.value;
    const r = sizeSystem(amps, hours);
    setTrack(ampsEl); setTrack(hoursEl);
    $("#amps-val").textContent = digits(amps);
    $("#hours-val").textContent = digits(hours);
    ampsEl.setAttribute("aria-valuetext", `${digits(amps)} ${t("unit_amp")}`);
    hoursEl.setAttribute("aria-valuetext", `${digits(hours)} ${t("unit_hours")}`);
    $("#r-load").textContent = fill(t("r_load"), { kw: fmt(r.loadKW, 1) });
    $("#r-pv-sub").textContent = fill(t("r_pv_sub"), { kwp: fmt(r.kwp, 1) });
    if (animate) {
      tweenTo("inv", $("#r-inv"), r.inv);
      tweenTo("bat", $("#r-bat"), r.bat);
      tweenTo("pv", $("#r-pv"), r.panels);
    } else {
      Object.assign(shown, { inv: r.inv, bat: r.bat, pv: r.panels });
      $("#r-inv").textContent = fmt(r.inv);
      $("#r-bat").textContent = fmt(r.bat);
      $("#r-pv").textContent = fmt(r.panels);
    }
    $("#calc-send").href = waHref(fill(t("wa_calc"), { a: digits(amps), h: digits(hours), inv: fmt(r.inv), bat: fmt(r.bat), n: fmt(r.panels) }));
  }
  ampsEl?.addEventListener("input", () => calc());
  hoursEl?.addEventListener("input", () => calc());

  /* ---------------- Product tabs ---------------- */
  (function initProducts() {
    const tabs = $$('.prod-list [role="tab"]');
    const select = (tab, focus) => {
      tabs.forEach((x) => {
        const on = x === tab;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab, false));
      tab.addEventListener("keydown", (e) => {
        const rtl = DIR[lang] === "rtl";
        const step = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
        if (e.key === "Home") { e.preventDefault(); select(tabs[0], true); return; }
        if (e.key === "End") { e.preventDefault(); select(tabs[tabs.length - 1], true); return; }
        if (!step) return;
        e.preventDefault();
        select(tabs[(i + step + tabs.length) % tabs.length], true);
      });
    });
  })();

  /* ---------------- Scroll reveal ---------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  $$("[data-reveal]").forEach((el) => revealObserver.observe(el));

  /* ---------------- Scroll-linked: header, sunset, process ---------------- */
  const header = $("#site-header");
  const sunWrap = $("#sun-wrap"), poster = $("#poster");
  const process = $("#process"), steps = $$(".step");

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 8);

    if (sunWrap && !reduceMotion) {
      const h = poster.offsetHeight || 1;
      sunWrap.style.setProperty("--set", `${clamp(y * 0.32, 0, h * 0.5).toFixed(1)}px`);
    }

    if (process) {
      const r = process.getBoundingClientRect(), vh = window.innerHeight;
      const p = clamp((vh * 0.8 - r.top) / (r.height * 0.75), 0, 1);
      process.style.setProperty("--progress", p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle("is-done", p >= (i / steps.length) + 0.02));
    }
  }

  /* ---------------- Mobile menu ---------------- */
  const menuBtn = $(".menu-toggle"), menu = $("#mobile-menu");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
    menu.hidden = !open;
    if (lenis) open ? lenis.stop() : lenis.start();
  }
  menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia("(min-width: 1101px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* ---------------- Anchor links ---------------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const target = id === "#top" ? null : $(id);
    if (id !== "#top" && !target) return;
    e.preventDefault();
    if (!menu.hidden) setMenu(false);
    const offset = -(header.offsetHeight + 8);
    if (lenis) lenis.scrollTo(target ?? 0, { offset: target ? offset : 0, duration: 1.3 });
    else if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset });
    else window.scrollTo({ top: 0 });
    if (id === "#main") $("#main").focus({ preventScroll: true });
  });

  /* ---------------- Facebook ---------------- */
  if (FACEBOOK_URL) {
    $$("[data-fb-link]").forEach((a) => { a.href = FACEBOOK_URL; });
    $$("[data-fb]").forEach((el) => { el.hidden = false; });
  }

  /* ---------------- Start ---------------- */
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => applyLanguage(b.dataset.lang, true)));
  applyLanguage(initialLanguage(), false);

  if (!reduceMotion && typeof window.Lenis === "function") {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    lenis.on("scroll", onScroll);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  let started = false;
  const start = () => { if (started) return; started = true; document.body.classList.add("is-loaded"); };
  (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(start));
  setTimeout(start, 1200);
})();
