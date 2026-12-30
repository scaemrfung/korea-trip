/* Source: korea-trip-march-2027 (2).pdf — Version 2, Dec 28, 2026. */
window.TRIP = {
  title: "Korea Trip - March 2027",
  source: "korea-trip-march-2027 (2).pdf",
  days: [
    {
      id: "mar19",
      date: "Fri, Mar 19",
      title: "Travel",
      pace: "Edmonton to Vancouver, then overnight to Seoul. Times below are as labelled in the PDF.",
      stops: [
        { id: "yeg-out", name: "Edmonton International Airport (YEG)", query: "Edmonton International Airport", time: "10:55 a.m. MT", note: "Korean Air 6512, operated by WestJet, to Vancouver Terminal M. Booked.", flags: ["booked"], lat: 53.31, lon: -113.57944444 },
        { id: "yvr-out", name: "Vancouver International Airport Terminal M (YVR)", query: "Vancouver International Airport Terminal M", time: "11:45 a.m. arrive · 2:00 p.m. depart", note: "KE6512 lands 11:45 a.m. After a 2 h 15 min layover, Korean Air 72 leaves Terminal M at 2:00 p.m. for Seoul Incheon Terminal 2. Booked.", flags: ["booked"], lat: 49.19472222, lon: -123.1825 }
      ]
    },
    {
      id: "mar20",
      date: "Sat, Mar 20",
      title: "Arrive, Myeongdong",
      pace: "Land 5:45 p.m., hotel ~7:30, leave ~7:45. Arrival night is the exception to the usual 9-to-8 frame. If landing runs late, drop the stream stroll.",
      stops: [
        { id: "icn-in", name: "Incheon Terminal 2", query: "Incheon International Airport Terminal 2", naverId: "1559888035", time: "5:45 p.m. KST", note: "Korean Air 72 lands. Immigration and bags. Booked.", flags: ["booked"], lat: 37.46333333, lon: 126.44 },
        { id: "seoul-station-arex", name: "Seoul Station", query: "Seoul Station", naverId: "18692066", time: "AREX from Incheon", note: "AREX to Seoul Station, then a short hop to the hotel.", flags: [], lat: 37.55319, lon: 126.9726 },
        { id: "klaven-20", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall 22 Sejong-daero 16-gil Jung-gu Seoul", naverId: "2019592936", time: "~7:30 p.m. KST", note: "Booked, 8 nights Mar 20–28. Check-in opens 3:00 p.m. KST. Address: 22, Sejong-daero 16-gil, Jung-gu, Seoul.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "myeongdong-night", name: "Myeongdong Night Market", query: "Myeongdong Night Market Seoul", naverId: "18694135", time: "leave ~7:45 · ~1.5 hrs with pastries", note: "On the hotel doorstep. Tteokbokki, hotteok, corn dogs, 10-won cheese coin. Dinner is the market graze. Stalls wind down around 10:00 p.m. KST.", flags: [], lat: 37.5637, lon: 126.984 },
        { id: "les-parisiens", name: "Les Parisiens", query: "Les Parisiens 6-1 Myeongdong 6-gil Seoul", naverId: "1810037065", time: "last order 9:30 p.m. KST", note: "Optional bakery. 6-1 Myeongdong 6-gil. Pastries only if you feel like it after landing, before the stream stroll.", flags: ["optional"], lat: 37.562614, lon: 126.9842761 },
        { id: "cheonggye-20", name: "Cheonggyecheon Stream", query: "Cheonggyecheon Stream Seoul", naverId: "13491093", time: "30–45 min", note: "Planned evening wind-down on the way back to the hotel. Drop the stream if landing runs late.", flags: [], lat: 37.57, lon: 127.00638889 }
      ]
    },
    {
      id: "mar21",
      date: "Sun, Mar 21",
      title: "Glasses, palaces and hanoks",
      pace: "Leave 9:30 a.m. Anchors: glasses order and Gyeongbokgung / Bukchon / Insadong, plus Jogyesa Temple. ONE café only. Drop-first: the optional Ikseon-dong café.",
      stops: [
        { id: "davich-21", name: "Davich Optical Myeongdong", query: "Davich Optical Myeongdong 62 Sogong-ro Seoul", naverId: "11827599", time: "10:00 a.m. · 1 hr", note: "62 Sogong-ro. Opening listings conflict, 9:30 vs 10:00 a.m. KST, so plan to arrive at 10:00 a.m. English-speaking staff, free eye test, tax refund — bring passports. Pickup tonight only if ready; otherwise Sat, Mar 27.", flags: ["must"], lat: 37.5637, lon: 126.984 },
        { id: "gana", name: "Gana Optical", query: "Gana Optical 33 Myeongdong 8ga-gil Seoul", naverId: "18034174", time: "9:00 a.m.–10:00 p.m. KST", note: "Backup glasses shop. 33 Myeongdong 8ga-gil.", flags: ["backup"], lat: 37.56357, lon: 126.9843 },
        { id: "gyeongbokgung", name: "Gyeongbokgung Palace", query: "Gyeongbokgung Palace Seoul", naverId: "11571707", time: "11:30 · ~2 hrs · lunch 12:30 · guard 2:00", note: "Changing of the guard 2:00 p.m. (also 10:00 a.m.). Lunch: kalguksu with mandu near the palace. First full day photo in the PDF: Gwanghwamun Gate.", flags: [], lat: 37.579884, lon: 126.9768 },
        { id: "bukchon", name: "Bukchon Hanok Village", query: "Bukchon Hanok Village Seoul", naverId: "13034552", time: "2:45 · ~1 hr", note: "Red Zone tourist window 10:00 a.m.–5:00 p.m. Fine risk after 5:00.", flags: [], lat: 37.58305556, lon: 126.98361111 },
        { id: "onion-anguk", name: "Cafe Onion Anguk", query: "Cafe Onion Anguk 5 Gyedong-gil Seoul", naverId: "1240190178", time: "4:00 · ~45 min", note: "Café day. 5 Gyedong-gil by Bukchon. Sundays from 9:00 a.m. KST. One café only: this or one Ikseon-dong café, not both.", flags: [], lat: 37.5812105, lon: 126.9867789 },
        { id: "ikseon-21", name: "Ikseon-dong café (pick one)", query: "Ikseon-dong Seoul", naverId: "37684387", time: "after Insadong, if energy allows", note: "Optional, drop-first. Instead of Cafe Onion Anguk, not as well as it, and not all three.", flags: ["optional"], lat: 37.5743576, lon: 126.9897757, alts: [
          { name: "Nak-Won", query: "Nak-Won Ikseon-dong Seoul", naverId: "1758378925" },
          { name: "Cheongsudang Bakery", query: "Cheongsudang Bakery Ikseon-dong Seoul", naverId: "1262377225" },
          { name: "Soha Salt Pond", query: "Soha Salt Pond Ikseon-dong Seoul", naverId: "1910405811" }
        ]},
        { id: "jogyesa", name: "Jogyesa Temple", query: "Jogyesa Temple Seoul", naverId: "12127463", time: "5:00 with Insadong · ~1 hr", note: "Version 2 add. 15–20 minutes.", flags: [], lat: 37.57391389, lon: 126.98190278 },
        { id: "insadong", name: "Insadong", query: "Insadong Seoul", naverId: "13542782", time: "5:00 with Jogyesa · ~1 hr", note: "After Bukchon. Food page lists kalguksu and mandu for lunch.", flags: [], lat: 37.572972, lon: 126.98618 },
        { id: "wangbijib", name: "Wangbijib", query: "Wangbijib 26 Myeongdong 8ga-gil Seoul", naverId: "13527033", time: "dinner 7:00", note: "26 Myeongdong 8ga-gil. Korean BBQ, staff grill, walk-in, 11:30 a.m.–10:00 p.m. KST. Back in Myeongdong by 8:00.", flags: [], lat: 37.5644139, lon: 126.9847768 }
      ]
    },
    {
      id: "mar22",
      date: "Mon, Mar 22",
      title: "Gangnam",
      pace: "Leave ~10:30 a.m. One of the two fullest days, west-to-east. Drop-first if tired: Garosugil. ONE bakery stop is enough. Late evening: back about 9:15.",
      stops: [
        { id: "garosugil", name: "Garosugil", query: "Garosugil Seoul", naverId: "13491811", time: "11:00 · 1 hr with FLOUR", note: "Shops generally open from 11:00 a.m. KST. Drop-first if tired.", flags: [], lat: 37.5206268, lon: 127.0231750 },
        { id: "flour", name: "FLOUR Artisan Bakery", query: "FLOUR Artisan Bakery 45 Apgujeong-ro 2-gil Seoul", naverId: "1621296173", time: "late morning", note: "45 Apgujeong-ro 2-gil, Garosu-gil. Baguette, ribbon croissant; to about 8:00 p.m. KST. Drop-first if tired.", flags: [], lat: 37.5196855, lon: 127.0204004 },
        { id: "samsong", name: "Samsong Bakery", query: "Samsong Bakery COEX B1 Bongeunsa Station Seoul", naverId: "1643504625", time: "alternate bakery", note: "COEX B1 by the Bongeunsa Station entrance. Whole-corn bread. One bakery is enough.", flags: ["backup"], lat: 37.51194444, lon: 127.05888889 },
        { id: "bongeunsa", name: "Bongeunsa Temple", query: "Bongeunsa Temple Seoul", naverId: "18812750", time: "12:45 · ~30 min", note: "Calm stop; shorten freely.", flags: [], lat: 37.51555556, lon: 127.05722222 },
        { id: "starfield", name: "Starfield Library", query: "Starfield Library COEX Mall Seoul", naverId: "214665616", time: "COEX trio 1:45 · 3 hrs", note: "Must-visit, inside COEX Mall. Lunch in the COEX food halls.", flags: ["must"], lat: 37.5101676, lon: 127.0600884 },
        { id: "gangnam-style", name: "Gangnam Style Sculpture", query: "Gangnam Style Sculpture COEX Seoul", time: "with the COEX trio", note: "Must-visit, outside COEX.", flags: ["must"], lat: 37.51194444, lon: 127.05888889 },
        { id: "sealife", name: "Sea Life COEX Aquarium", query: "Sea Life COEX Aquarium Seoul", naverId: "11606845", time: "with the COEX trio", note: "Must-visit, inside COEX. Leave COEX 5:00.", flags: ["must"], lat: 37.5131846, lon: 127.0586092 },
        { id: "seokchon", name: "Seokchon Lake", query: "Seokchon Lake Seoul", naverId: "13491520", time: "5:30 · ~30 min", note: "Planned light add paired with Seoul Sky. Lake free, per the Reel.", flags: [], lat: 37.51, lon: 127.103 },
        { id: "seoul-sky", name: "Seoul Sky at Lotte Tower", query: "Seoul Sky Lotte World Tower Seoul", naverId: "303218356", time: "in 6:15 · ~45 min", note: "Sunset. Enter well before the Monday 8:00 p.m. last entry (2027 pattern 10:00 a.m.–9:00 p.m. Sun–Thu).", flags: [], lat: 37.5125, lon: 127.10277778 },
        { id: "lotte-mall", name: "Lotte World Mall", query: "Lotte World Mall Seoul", naverId: "18850043", time: "dinner 7:00–7:30 · leave Mall 8:30", note: "Planned evening stop beside the Tower. B1 food court or restaurant floors, then shopping. Open to 10:00 p.m. KST. Avenuel wing closes 8:00 p.m. Mon–Thu.", flags: [], lat: 37.5131, lon: 127.1033 },
        { id: "lotte-world", name: "Lotte World", query: "Lotte World Seoul", naverId: "18848987", time: "optional only", note: "Theme park remains optional. KRW 49,000, per the Reel. The itinerary does not have room for a full theme-park day.", flags: ["optional"], lat: 37.51, lon: 127.1 }
      ]
    },
    {
      id: "mar23",
      date: "Tue, Mar 23",
      title: "KTX to Busan, west Busan",
      pace: "Leave hotel 7:15–7:30 a.m., KTX 8:00 (~2.5 hrs). One of the two fullest days. Hwangnyeongsan tonight only if genuinely energetic.",
      stops: [
        { id: "klaven-23", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "leave 7:15–7:30 a.m.", note: "Far-day early start. Luggage stays in Seoul.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "ktx-out", name: "KTX Seoul Station to Busan Station", query: "Seoul Station", naverId: "18692066", time: "aim 8:00-ish a.m.", note: "Not booked. No KTX train booking exists yet. Sale opens Sat, Jan 23, 2027, 7:00 a.m. KST. Budget KRW 59,800 per person each way.", flags: ["not-booked"], lat: 37.55319, lon: 126.9726 },
        { id: "busan-station-23", name: "Busan Station", query: "Busan Station", naverId: "1099632548", time: "KTX arrival", note: "About 5 minutes from the Nampo hotel, per the PDF.", flags: [], lat: 35.1152, lon: 129.04137 },
        { id: "samjin", name: "Samjin Eomuk at Busan Station", query: "Samjin Eomuk Busan Station", naverId: "1547520001", time: "7:00 a.m.–10:00 p.m. KST", note: "In-station branch. Fishcake croquettes.", flags: [], lat: 35.1152, lon: 129.04137 },
        { id: "gamcheon", name: "Gamcheon Culture Village", query: "Gamcheon Culture Village Busan", naverId: "21884707", time: "11:30 with café · ~2 hrs", note: "Must-visit. Residential lanes for visitors 9:00 a.m.–6:00 p.m. under 2027 rules. Visitor taxis banned on Gamnae 2-ro in those hours. Leave lanes by 6:00 p.m.", flags: ["must"], lat: 35.097, lon: 129.009 },
        { id: "coffee-it", name: "Coffee It House", query: "Coffee It House Gamcheon Busan", naverId: "1159701718", time: "mid-day with Gamcheon", note: "Café day. Pink rooftop cafe at the Gamcheon entrance. Exact hours unconfirmed.", flags: [], lat: 35.097, lon: 129.009 },
        { id: "somang", name: "Somang Stairs Monorail", query: "Somang Stairs Monorail Dongdaesin-dong Seo-gu Busan", naverId: "1588889867", time: "2:00 · ~30 min", note: "Must-visit. Dongdaesin-dong, Seo-gu. Free; residents board first; weekdays 7:30 a.m.–8:00 p.m.", flags: ["must"], lat: 35.1145094, lon: 129.024831 },
        { id: "huinnyeoul", name: "Huinnyeoul Culture Village", query: "Huinnyeoul Culture Village Yeongdo Busan", naverId: "37418047", time: "3:15 · 1 hr", note: "Must-visit, Yeongdo. Village lane and info centre to 6:00 p.m. Coastal trail only partly open 9:00 a.m.–4:00 p.m. during slope works.", flags: ["must"], lat: 35.0777551, lon: 129.0452591 },
        { id: "nampo-hotel-23", name: "Nampo Ocean 2 Heaven Hotel&Spa", query: "Nampo Ocean 2 Heaven Hotel Spa 21 Jagalchi-ro Jung-gu Busan", naverId: "1190729331", time: "hotel rest 4:45 · 1 hr · check-in from 4:00 p.m.", note: "Booked, 2 nights Mar 23–25. 21, Jagalchi-ro, Jung-gu, Busan. Breakfast NOT included.", flags: ["booked"], lat: 35.097065, lon: 129.0288672 },
        { id: "gukje", name: "Gukje Market", query: "Gukje Market Busan", naverId: "13491723", time: "~6:00 p.m. · ~45 min", note: "Version 2 add. Arrive by about 6:00 p.m.; shops wind down around 8:00 p.m.", flags: [], lat: 35.1006239, lon: 129.0280157 },
        { id: "jagalchi", name: "Jagalchi Market", query: "Jagalchi Market Busan", naverId: "11535750", time: "dinner from ~7:00 · seated by 8:00", note: "Grilled fish or hoe. Open Tue, Mar 23; closed 1st/3rd/5th Tuesdays.", flags: [], lat: 35.09666667, lon: 129.03 },
        { id: "kkangtong", name: "Bupyeong Kkangtong Market", query: "Bupyeong Kkangtong Market Busan", naverId: "1253881681", time: "after dinner · stalls from 7:30 p.m.", note: "Must-visit. Shorten if tired.", flags: ["must"], lat: 35.1013814, lon: 129.0257392 },
        { id: "hwang-23", name: "Hwangnyeongsan Observatory", query: "Hwangnyeongsan Observatory Busan", naverId: "2141372403", time: "optional late night", note: "Optional, drop-first. Free 24-hour viewpoint (café to 2 a.m.). Taxi from Geumnyeonsan Station (Line 2), ~15 minutes.", flags: ["optional"], lat: 35.1575, lon: 129.0825 },
        { id: "oncheon-23", name: "Oncheoncheon", query: "Oncheoncheon Busan", naverId: "16815613", time: "optional blossom walk", note: "Riverside walk under cherry trees near Dongnae and Yeonsan stations, if you have a spare hour.", flags: ["optional"], lat: 35.1889, lon: 129.1148 }
      ]
    },
    {
      id: "mar24",
      date: "Wed, Mar 24",
      title: "Haeundae, Sky Capsule, cherry blossoms",
      pace: "Leave Nampo 7:45 a.m. Anchors: Haedong Yonggungsa and the Sky Capsule, plus Daritdol Observatory. Both capsule and blossoms are musts.",
      stops: [
        { id: "nampo-hotel-24", name: "Nampo Ocean 2 Heaven Hotel&Spa", query: "Nampo Ocean 2 Heaven Hotel Spa Busan", naverId: "1190729331", time: "leave Nampo 7:45 a.m.", note: "Temple is over an hour away.", flags: ["booked"], lat: 35.097065, lon: 129.0288672 },
        { id: "yonggungsa", name: "Haedong Yonggungsa Temple", query: "Haedong Yonggungsa Temple Busan", naverId: "11737443", time: "9:00 · ~1.5 hrs", note: "Must-visit seaside temple, when it is quietest.", flags: ["must"], lat: 35.18833333, lon: 129.22333333 },
        { id: "haeundae", name: "Haeundae Beach", query: "Haeundae Beach Busan", naverId: "11491806", time: "11:00 · ~1 hr with Dongbaek", note: "Unhurried stroll; shorten freely.", flags: [], lat: 35.15855, lon: 129.16053 },
        { id: "dongbaek", name: "Dongbaek Island", query: "Dongbaek Island Busan", naverId: "11491874", time: "with Haeundae", note: "Walk; shorten freely.", flags: [], lat: 35.1538, lon: 129.1521 },
        { id: "lunch-24", name: "Lunch: dwaeji gukbap or milmyeon", query: "Haeundae Beach Busan", naverId: "11491806", time: "12:00 · ~1 hr", note: "PDF names the dishes, not a restaurant. Food page also lists eomuk.", flags: [], lat: 35.15855, lon: 129.16053, map: false },
        { id: "jayeondo", name: "Jayeondo Salt Bread", query: "Jayeondo Salt Bread Mipo Station Busan", naverId: "1846609453", time: "2:00 batch · quick", note: "By Mipo Station. Bake batches 9:00 a.m., 12:30, 2:00, 3:30, 5:00, 6:30 p.m. KST.", flags: [], lat: 35.1580836, lon: 129.1729349 },
        { id: "mipo", name: "Mipo Station", query: "Mipo Station Haeundae Blueline Park Busan", naverId: "1007574852", time: "Sky Capsule boarding", note: "Must-visit. Haeundae Blueline Park station the Sky Capsule ride departs from. East end of the beach, below Dalmaji Hill.", flags: ["must"], lat: 35.1580836, lon: 129.1729349 },
        { id: "sky-capsule", name: "Sky Capsule: Mipo Station to Cheongsapo", query: "Haeundae Blue Line Park Sky Capsule Mipo Station Busan", naverId: "1007574852", time: "mid-afternoon · ride ~30 min", note: "Not booked. Must. KRW 40,000 per capsule for 1–2 people, one way. Sales open Tue, Feb 23, 2027, 7:00 a.m. KST. Weather-dependent.", flags: ["must", "not-booked"], lat: 35.1580836, lon: 129.1729349 },
        { id: "beach-train", name: "Beach Train backup: Mipo to Songjeong through Cheongsapo", query: "Haeundae Beach Train Mipo Station Busan", naverId: "1287134328", time: "if the capsule sells out", note: "Backup, not booked. KRW 8,000 one way / 12,000 two-ride / 16,000 all-stops day pass, per person. Do not squeeze in a Thu, Mar 25 capsule slot.", flags: ["backup"], lat: 35.18092778, lon: 129.19993056 },
        { id: "cheongsapo", name: "Cheongsapo", query: "Cheongsapo Busan", naverId: "13491720", time: "capsule end", note: "Sky Capsule ends here. Daritdol Observatory is right where the capsule ends.", flags: [], lat: 35.1612578, lon: 129.1913842 },
        { id: "daritdol", name: "Cheongsapo Daritdol Observatory", query: "Cheongsapo Daritdol Observatory Busan", naverId: "1352519939", time: "~30 min", note: "Version 2 add. Glass-bottom walkway over the sea. Weather-dependent.", flags: [], lat: 35.1641, lon: 129.1967 },
        { id: "dalmaji", name: "Dalmaji-gil", query: "Dalmaji-gil Busan", naverId: "13491814", time: "30–45 min dusk stroll", note: "Blossom road directly above Mipo. Easy to shorten or skip. Leave the Haeundae side by 7:00 p.m.", flags: [], lat: 35.1792322, lon: 129.1953091 },
        { id: "liberta", name: "Liberta", query: "Liberta Cheongsapo Busan", naverId: "1219578156", time: "optional café", note: "Ocean-view cafe, black sesame latte. Not a planned stop. Fallback if capsule and observatory close.", flags: ["optional"], lat: 35.1612578, lon: 129.1913842 },
        { id: "halmae", name: "Halmae Gaya Milmyeon", query: "Halmae Gaya Milmyeon 56-14 Gwangbok-ro Busan", naverId: "11842781", time: "dinner after back in Nampo by 8:00", note: "56-14 Gwangbok-ro. Daily 10:30 a.m.–9:30 p.m. KST, near the hotel.", flags: [], lat: 35.0994672, lon: 129.0264831 },
        { id: "hwang-24", name: "Hwangnyeongsan Observatory", query: "Hwangnyeongsan Observatory Busan", naverId: "2141372403", time: "optional evening", note: "Drop-first. Optional only.", flags: ["optional"], lat: 35.1575, lon: 129.0825 },
        { id: "oncheon-24", name: "Oncheoncheon", query: "Oncheoncheon Busan", naverId: "16815613", time: "optional", note: "If you have a spare hour.", flags: ["optional"], lat: 35.1889, lon: 129.1148 },
        { id: "samnak", name: "Samnak Ecological Park", query: "Samnak Ecological Park Busan", naverId: "31927837", time: "optional", note: "Cherry tree tunnel by the Nakdong River in Sasang. Only if blossoms peak and time allows.", flags: ["optional"], lat: 35.165725, lon: 128.97382 }
      ]
    },
    {
      id: "mar25",
      date: "Thu, Mar 25",
      title: "KTX back to Seoul",
      pace: "Leave Busan hotel 8:15–8:30 a.m., KTX 9:00, bags at Klaven 12:15. Drop-first: Dongdaemun Design Plaza.",
      stops: [
        { id: "nampo-hotel-25", name: "Nampo Ocean 2 Heaven Hotel&Spa", query: "Nampo Ocean 2 Heaven Hotel Spa Busan", naverId: "1190729331", time: "leave 8:15–8:30 a.m. · check-out 11:00 a.m.", note: "Booked. Check-out Thu, Mar 25, 11:00 a.m.", flags: ["booked"], lat: 35.097065, lon: 129.0288672 },
        { id: "ktx-back", name: "KTX Busan Station to Seoul Station", query: "Busan Station", naverId: "1099632548", time: "aim 9:00 a.m.", note: "Not booked. Sale opens Mon, Jan 25, 2027, 7:00 a.m. KST.", flags: ["not-booked"], lat: 35.1152, lon: 129.04137 },
        { id: "seoul-station-25", name: "Seoul Station", query: "Seoul Station", naverId: "18692066", time: "KTX arrival", note: "Then drop bags at the Klaven.", flags: [], lat: 37.55319, lon: 126.9726 },
        { id: "klaven-25", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "bags at Klaven 12:15", note: "Booked. Room kept the full 8 nights, including Busan nights.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "gwangjang", name: "Gwangjang Market", query: "Gwangjang Market Seoul", naverId: "21075936", time: "lunch 1:00 · 1 hr · leave 2:00", note: "Bindaetteok and mayak gimbap. Food page also lists odeng, sundae, and yukhoe.", flags: [], lat: 37.57, lon: 126.999 },
        { id: "newmix", name: "Newmix Coffee, Anguk branch", query: "Newmix Coffee 40 Changdeokgung 1-gil Jongno-gu Seoul", naverId: "1191882373", time: "quick stop if on time", note: "40 Changdeokgung 1-gil, Jongno-gu, Seoul. Tasting showroom, no seating, conflicting listed hours. Not the seated café.", flags: [], lat: 37.5792862, lon: 126.9888998 },
        { id: "changdeokgung", name: "Changdeokgung Palace", query: "Changdeokgung Palace Seoul", naverId: "12261493", time: "3:00", note: "Palace admission KRW 3,000, paid separately from the garden ticket. Arrive 20–30 minutes early.", flags: [], lat: 37.57944444, lon: 126.99277778 },
        { id: "secret-garden", name: "Changdeokgung Secret Garden", query: "Changdeokgung Secret Garden Seoul", naverId: "34616070", time: "3:30 p.m. English tour · ~1.5 hrs with palace", note: "Not booked. Garden ticket KRW 5,000 per adult. Booking opens Fri, Mar 19, 2027, 10:00 a.m. KST. Ongnyucheon closed for repairs. English tours 10:30, 11:30 a.m., 2:30, 3:30 p.m.", flags: ["not-booked"], lat: 37.57944444, lon: 126.99277778 },
        { id: "ikseon-25", name: "Ikseon-dong café (pick one)", query: "Ikseon-dong Seoul", naverId: "37684387", time: "~5:15 · ~45 min", note: "Thursday’s seated café after the Secret Garden. Pick one.", flags: [], lat: 37.5743576, lon: 126.9897757, alts: [
          { name: "Nak-Won", query: "Nak-Won Ikseon-dong Seoul", naverId: "1758378925" },
          { name: "Cheongsudang Bakery", query: "Cheongsudang Bakery Ikseon-dong Seoul", naverId: "1262377225" },
          { name: "Soha Salt Pond", query: "Soha Salt Pond Ikseon-dong Seoul", naverId: "1910405811" }
        ]},
        { id: "tosokchon", name: "Tosokchon Samgyetang", query: "Tosokchon Samgyetang Seoul", naverId: "35597924", time: "dinner · back by ~8:00", note: "Near Gyeongbokgung. Ginseng chicken soup.", flags: [], lat: 37.5776803, lon: 126.9715276 },
        { id: "ddp", name: "Dongdaemun Design Plaza", query: "Dongdaemun Design Plaza Seoul", naverId: "18063223", time: "evening, drop-first", note: "Exterior only. Indoor spaces close 8:00 p.m. Only if you still have energy.", flags: ["optional"], lat: 37.5669, lon: 127.0094 }
      ]
    },
    {
      id: "mar26",
      date: "Fri, Mar 26",
      title: "DMZ",
      pace: "Pickup 7:00–8:00 a.m., DMZ tour full day, back late afternoon. Drop-first: NYUNYU and the bakery stop.",
      stops: [
        { id: "dmz-tour", name: "Guided DMZ tour", query: "Imjingak Park Paju", naverId: "13491877", time: "pickup about 7:00–8:00 a.m.", note: "Not booked. Guided only. Passports required. Paju DMZ course closed Mondays. Operator not booked. Book by early Mar 2027.", flags: ["not-booked"], lat: 37.8896, lon: 126.7401 },
        { id: "third-tunnel", name: "Third Tunnel", query: "Third Tunnel Paju", naverId: "19802023", time: "usual DMZ stop", note: "Usual stop on the guided tour. Itinerary can change with military or weather conditions.", flags: ["not-booked"], lat: 37.91638889, lon: 126.69861111 },
        { id: "dora", name: "Dora Observatory", query: "Dora Observatory Paju", naverId: "19801632", time: "usual DMZ stop", note: "Usual stop on the guided tour.", flags: ["not-booked"], lat: 37.90916667, lon: 126.70583333 },
        { id: "imjingak", name: "Imjingak Park", query: "Imjingak Park Paju", naverId: "13491877", time: "usual DMZ stop", note: "Usual stop on the guided tour.", flags: ["not-booked"], lat: 37.8896, lon: 126.7401 },
        { id: "rest-26", name: "Rest at the Klaven / Myeongdong base", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "rest ~1 hr", note: "Back late afternoon. Keep the evening free to rest.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222, map: false },
        { id: "manjok", name: "Manjok Ohyang Jokbal", query: "Manjok Ohyang Jokbal City Hall Seoul", naverId: "11718044", time: "dinner 6:30–7:00", note: "Near City Hall. Bossam/jokbal. Dinner first, then NYUNYU.", flags: [], lat: 37.56640556, lon: 126.97782222 },
        { id: "nyunyu", name: "NYUNYU Myeongdong", query: "NYUNYU Myeongdong 22 Myeongdong 4-gil Seoul", naverId: "2034008746", time: "after dinner · to 10:45 p.m.", note: "22 Myeongdong 4-gil, 1–4F, near Myeongdong Station Exit 6. Daily to 10:45 p.m. KST (safer of conflicting listings). Drop-first.", flags: [], lat: 37.5625523, lon: 126.983868 },
        { id: "les-mains", name: "Les Mains Dorées", query: "Les Mains Dorees 17 Mugyo-ro Seoul", naverId: "2023348447", time: "optional · 8:00 a.m.–9:00 p.m. KST", note: "17 Mugyo-ro by City Hall. Pistachio cream croissant. Drop-first.", flags: ["optional"], lat: 37.5697575, lon: 126.9793195 },
      ]
    },
    {
      id: "mar27",
      date: "Sat, Mar 27",
      title: "Hongdae",
      pace: "Leave ~10:30 a.m. Hongdae + Forest Park + Café Pokpo 11:00, ~4.5 hrs, leave 3:30. Museum lowest — drop-first.",
      stops: [
        { id: "hongdae", name: "Hongdae", query: "Hongdae Seoul", naverId: "18785281", time: "from 11:00", note: "Street art, buskers, shopping.", flags: [], lat: 37.55527778, lon: 126.92333333 },
        { id: "gyeongui", name: "Gyeongui Line Forest Park", query: "Gyeongui Line Forest Park Yeonnam-dong Seoul", naverId: "1793769465", time: "with Hongdae morning", note: "Version 2 add. Stroll through Yeonnam-dong.", flags: [], lat: 37.5593, lon: 126.9248 },
        { id: "pokpo", name: "Café Pokpo", query: "Cafe Pokpo Yeonhui-dong Seoul", naverId: "1472283292", time: "Saturday’s planned café", note: "Yeonhui-dong. Coffee overlooking a waterfall. Sat 9:00 a.m.–9:00 p.m. KST, open 365 days.", flags: [], lat: 37.57234, lon: 126.93084 },
        { id: "myeongdong-shop", name: "Myeongdong shopping", query: "Myeongdong Seoul", naverId: "18694135", time: "by 5:00 · ~1.5 hrs", note: "Souvenirs. Last souvenirs, walk-up.", flags: [], lat: 37.5637, lon: 126.984 },
        { id: "davich-27", name: "Davich Optical Myeongdong", query: "Davich Optical Myeongdong 62 Sogong-ro Seoul", naverId: "11827599", time: "glasses pickup by 5:00 · well before 8:00 p.m. KST", note: "Pick up Mar 21 glasses. 62 Sogong-ro.", flags: ["must"], lat: 37.5637, lon: 126.984 },
        { id: "chimaek", name: "Chimaek dinner near base", query: "Myeongdong Seoul", naverId: "18694135", time: "7:00", note: "Fried chicken and beer for the last night. PDF does not name a restaurant.", flags: [], lat: 37.5637, lon: 126.984, map: false },
        { id: "namsan-trail-27", name: "Namsan Sky Forest Trail", query: "Namsan Sky Forest Trail Namsan Library Huam-dong Seoul", naverId: "2140448297", time: "~8:30–9:30 p.m.", note: "Taxi about 8:15–8:30 p.m. to the Namsan Library trailhead (Huam-dong side). 남산하늘숲길. About 1.45 km boardwalk, free, lit until 11:00 p.m.", flags: [], lat: 37.5523436, lon: 126.9818461 },
        { id: "museums", name: "National Museum / War Memorial of Korea", query: "National Museum of Korea Seoul", naverId: "11620570", time: "optional, drop-first", note: "Only if time allows, and only if Hongdae is shortened.", flags: ["optional"], lat: 37.52388889, lon: 126.98027778, alts: [
          { name: "National Museum of Korea", query: "National Museum of Korea Seoul", naverId: "11620570" },
          { name: "War Memorial of Korea", query: "War Memorial of Korea Seoul", naverId: "11620311" }
        ]}
      ]
    },
    {
      id: "mar28",
      date: "Sun, Mar 28",
      title: "Jongmyo, Namsan, fly out",
      pace: "Leave hotel 9:25 a.m. Keep the day light before the evening flight. Drop-first: Seoul City Wall and Cheonggyecheon.",
      stops: [
        { id: "klaven-28", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "leave 9:25 a.m. · check out by about 9:30 a.m.", note: "Booked. Leave bags at the desk. Booking check-out is Sun, Mar 28, 12:00 noon KST; the day plan says check out by about 9:30 a.m. and leave bags.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "jongmyo", name: "Jongmyo Shrine", query: "Jongmyo Shrine Seoul", naverId: "11620940", time: "10:00 a.m. English tour · ~50 min", note: "Version 2 add. Sundays free-roaming with optional English tours at 10:00, 12:00, 2:00, and 4:00. Admission ₩1,000. Closed Tuesdays.", flags: [], lat: 37.57472222, lon: 126.99361111 },
        { id: "namsan-trail-28", name: "Namsan Sky Forest Trail", query: "Namsan Sky Forest Trail Namsan Library Seoul", naverId: "2140448297", time: "optional short daytime repeat", note: "Saturday was the night walk. Daytime repeat only if you want it.", flags: ["optional"], lat: 37.5523436, lon: 126.9818461 },
        { id: "seoul-tower", name: "Cable car / Seoul Tower Plaza", query: "Seoul Tower Plaza Namsan Seoul", naverId: "11635171", time: "short-or-skip", note: "N Seoul Tower observatory closed Jan–Mar 2027. Only lower Plaza cafés, cable car, and park. Love locks being removed.", flags: ["optional"], lat: 37.551216, lon: 126.988276 },
        { id: "sungnyemun", name: "Sungnyemun Gate", query: "Sungnyemun Gate Seoul", naverId: "13491509", time: "early afternoon with bakery · ~1 hr", note: "Open Sunday 9:00 a.m.–6:00 p.m.; closed Mondays. Namdaemun Market itself is closed on Sundays.", flags: [], lat: 37.56, lon: 126.97527778 },
        { id: "nel-bosco", name: "Nel Bosco Namchon Bakery", query: "Nel Bosco Namchon Bakery Hoehyeon Station Seoul", naverId: "1471317586", time: "with Sungnyemun stroll", note: "By Hoehyeon Station Exit 1, below Namsan. Pretzel bagels. Treat 7:00 p.m. KST as the safe closing.", flags: [], lat: 37.55849, lon: 126.97814 },
        { id: "onion-md", name: "Onion Myeongdong", query: "Onion Myeongdong 35-18 Myeongdong 10-gil Seoul", naverId: "2050471021", time: "alternate bakery · to 8:00 p.m. KST", note: "35-18 Myeongdong 10-gil.", flags: ["backup"], lat: 37.5625608, lon: 126.9856037 },
        { id: "city-wall", name: "Seoul City Wall", query: "Seoul City Wall Namsan Seoul", naverId: "1606470424", time: "optional with Namsan morning", note: "Drop-first. Optional viewpoint/walk.", flags: ["optional"], lat: 37.5728474, lon: 127.0085027 },
        { id: "cheonggye-28", name: "Cheonggyecheon Stream", query: "Cheonggyecheon Stream Seoul", naverId: "13491093", time: "optional before the flight", note: "Drop-first. Repeat stroll near the hotel.", flags: ["optional"], lat: 37.57, lon: 127.00638889 },
        { id: "kyoja", name: "Myeongdong Kyoja", query: "Myeongdong Kyoja 129 Toegye-ro Seoul", naverId: "11592650", time: "early dinner 5:30", note: "129 Toegye-ro by Myeongdong Station Exit 8. Daily 10:30 a.m.–9:00 p.m. KST. Then collect bags from the Klaven desk.", flags: [], lat: 37.5625608, lon: 126.9856037 },
        { id: "icn-out", name: "Incheon Terminal 2", query: "Incheon International Airport Terminal 2", naverId: "1559888035", time: "leave Myeongdong 7:15–7:30 · Incheon ~8:45 · KE75 10:40 p.m. KST", note: "Booked. AREX to Incheon.", flags: ["booked"], lat: 37.46333333, lon: 126.44 }
      ]
    },
    {
      id: "mar29",
      date: "Mon, Mar 29",
      title: "Home",
      pace: "Return via Vancouver. Land Edmonton 12:44 a.m. MT.",
      stops: [
        { id: "yvr-back", name: "Vancouver International Airport Terminal M (YVR)", query: "Vancouver International Airport Terminal M", time: "KE75 lands 4:30 p.m. PDT · KE6519 leaves 10:05 p.m. PDT", note: "Booked. Layover 5 h 35 min. Korean Air 6519, operated by WestJet, to Edmonton.", flags: ["booked"], lat: 49.19472222, lon: -123.1825 },
        { id: "yeg-back", name: "Edmonton International Airport (YEG)", query: "Edmonton International Airport", time: "12:44 a.m. MT", note: "Booked. Home.", flags: ["booked"], lat: 53.31, lon: -113.57944444 }
      ]
    }
  ],
  extras: {
    id: "spare",
    date: "Spare time",
    title: "Not slotted into a day",
    pace: "PDF: spare-time or swap-in only. Nothing here displaces a must-visit.",
    stops: [
      { id: "namdaemun-glasses", name: "Namdaemun Market glasses alley", query: "Namdaemun Market glasses alley Seoul", naverId: "13304144", time: "extra glasses option, not Sunday", note: "Short walk from the Klaven. Market closed on Sundays, so not on Mar 21. Sun, Mar 28 day plan is the gate and bakery, not a market visit.", flags: ["optional"], lat: 37.55944444, lon: 126.97741667 },
      { id: "dalim", name: "Dalim Bread (Seongsu)", query: "Dalim Bread Seongsu Seoul", naverId: "1235013315", time: "spare time only", note: "Only if a Seongsu detour is added. No Seongsu day in the plan.", flags: ["optional"], lat: 37.5442, lon: 127.0494 },
      { id: "eunpyeong", name: "Eunpyeong Hanok Village", query: "Eunpyeong Hanok Village Seoul", naverId: "37825869", time: "spare time only", note: "Outlying half/full-day trip. Not slotted.", flags: ["optional"], lat: 37.64053, lon: 126.93887 },
      { id: "nami", name: "Nami Island", query: "Nami Island Gapyeong", naverId: "11491866", time: "spare time only", note: "KRW 19,000 with round-trip ferry, per the Reel. Not slotted.", flags: ["optional"], lat: 37.79, lon: 127.5258 }
    ]
  }
};
