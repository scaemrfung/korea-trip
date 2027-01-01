/* Source: korea-trip-march-2027 (3).pdf — Version 2, Dec 28, 2026. */
window.TRIP = {
  title: "Korea Trip - March 2027",
  source: "korea-trip-march-2027 (3).pdf",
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
      pace: "Land 5:45 p.m., hotel ~7:30, leave ~7:45. Light first evening: market stroll/snacks or sit-down seolleongtang. Arrival night is the exception to the usual 9-to-8 frame. If landing runs late, drop the stream stroll.",
      stops: [
        { id: "icn-in", name: "Incheon Terminal 2", query: "Incheon International Airport Terminal 2", naverId: "1559888035", time: "5:45 p.m. KST", note: "Korean Air 72 lands. Immigration and bags. Booked.", flags: ["booked"], lat: 37.46333333, lon: 126.44 },
        { id: "seoul-station-arex", name: "Seoul Station", query: "Seoul Station", naverId: "18692066", time: "AREX from Incheon", note: "AREX to Seoul Station, then a short hop to the hotel.", flags: [], lat: 37.55319, lon: 126.9726 },
        { id: "klaven-20", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall 22 Sejong-daero 16-gil Jung-gu Seoul", naverId: "2019592936", time: "~7:30 p.m. KST", note: "Booked, 8 nights Mar 20–28. Check-in opens 3:00 p.m. KST. Address: 22, Sejong-daero 16-gil, Jung-gu, Seoul.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "myeongdong-night", name: "Myeongdong Night Market", query: "Myeongdong Night Market Seoul", naverId: "18694135", time: "leave ~7:45 · ~1.5 hrs with snacks", note: "On the hotel doorstep. Tteokbokki, hotteok, corn dogs, 10-won cheese coin. Light snack stroll, or sit-down seolleongtang instead. Stalls wind down around 10:00 p.m. KST. Do the market and any pastries first.", flags: [], lat: 37.5637, lon: 126.984 },
        { id: "sinseon", name: "Sinseon Seolleongtang", query: "Sinseon Seolleongtang Myeongdong Seoul", naverId: "1486235961", time: "sit-down alternative · be seated by about 8:00", note: "Ox-bone soup near the hotel. Daily to 9:00 p.m. KST. Walk-in only; if the line is long, skip it and graze the market.", flags: [], lat: 37.5637745, lon: 126.9854376 },
        { id: "les-parisiens", name: "Les Parisiens", query: "Les Parisiens 6-1 Myeongdong 6-gil Seoul", naverId: "1810037065", time: "last order 9:30 p.m. KST", note: "Optional bakery. 6-1 Myeongdong 6-gil. Pastries only if you feel like it after landing, before the stream stroll.", flags: ["optional"], lat: 37.562614, lon: 126.9842761 },
        { id: "cheonggye-20", name: "Cheonggyecheon Stream", query: "Cheonggyecheon Stream Seoul", naverId: "13491093", time: "30–45 min", note: "Planned evening wind-down on the way back to the hotel. Drop the stream if landing runs late.", flags: [], lat: 37.57, lon: 127.00638889 }
      ]
    },
    {
      id: "mar21",
      date: "Sun, Mar 21",
      title: "Glasses, palaces and hanoks",
      pace: "Leave 9:30 a.m. Anchors: glasses order and Gyeongbokgung / Bukchon / Insadong, plus Jogyesa Temple. ONE café only. Drop-first: the optional Ikseon-dong café and Insadong browsing (shortened for the ring workshop). Glasses pickup can slide to Sat, Mar 27.",
      stops: [
        { id: "mugyo-21", name: "Mugyodong Bugeokukjip", query: "Mugyodong Bugeokukjip Seoul", naverId: "11619941", time: "breakfast ~7:30–8:00", note: "Dried-pollock haejangguk, ~8–10 min from the Klaven. Sun 7:00 a.m.–3:00 p.m. KST. Go ~7:30–8:00 to beat weekend waits. Klaven included breakfast is the alternative.", flags: [], lat: 37.5677548, lon: 126.9798583 },
        { id: "dami", name: "Dami Porridge", query: "Dami Porridge Myeongdong Seoul", naverId: "1030064285", time: "gentler breakfast option · daily from 7:00", note: "Abalone juk. Alternative to Mugyodong or the Klaven breakfast.", flags: ["backup"], lat: 37.5621858, lon: 126.9855368 },
        { id: "davich-21", name: "Davich Optical Myeongdong", query: "Davich Optical Myeongdong 62 Sogong-ro Seoul", naverId: "11827599", time: "10:00 a.m. · 1 hr", note: "62 Sogong-ro. Opening listings conflict, 9:30 vs 10:00 a.m. KST, so plan to arrive at 10:00 a.m. English-speaking staff, free eye test, tax refund — bring passports. Pickup tonight only if ready; otherwise Sat, Mar 27.", flags: ["must"], lat: 37.5637, lon: 126.984 },
        { id: "gana", name: "Gana Optical", query: "Gana Optical 33 Myeongdong 8ga-gil Seoul", naverId: "18034174", time: "9:00 a.m.–10:00 p.m. KST", note: "Backup glasses shop. 33 Myeongdong 8ga-gil.", flags: ["backup"], lat: 37.56357, lon: 126.9843 },
        { id: "gyeongbokgung", name: "Gyeongbokgung Palace", query: "Gyeongbokgung Palace Seoul", naverId: "11571707", time: "11:30 · ~2 hrs · lunch 12:30 · guard 2:00", note: "Changing of the guard 2:00 p.m. (also 10:00 a.m.). First full day photo in the PDF: Gwanghwamun Gate.", flags: [], lat: 37.579884, lon: 126.9768 },
        { id: "gwanghwamun-jip", name: "Gwanghwamun Jip", query: "Gwanghwamun Jip Seoul", naverId: "11678778", time: "lunch 12:30", note: "Kimchi jjigae just south of the palace. Daily 9:00 a.m.–9:00 p.m. KST. Walk-in only; ~10–20 min Sunday queue, least about 12:45. No backtracking for the 2:00 guard.", flags: [], lat: 37.5713881, lon: 126.9750318 },
        { id: "bukchon", name: "Bukchon Hanok Village", query: "Bukchon Hanok Village Seoul", naverId: "13034552", time: "2:45 · ~1 hr", note: "Red Zone tourist window 10:00 a.m.–5:00 p.m. Fine risk after 5:00.", flags: [], lat: 37.58305556, lon: 126.98361111 },
        { id: "onion-anguk", name: "Cafe Onion Anguk", query: "Cafe Onion Anguk 5 Gyedong-gil Seoul", naverId: "1240190178", time: "4:00 · ~45 min", note: "Café day. 5 Gyedong-gil by Bukchon. Sundays from 9:00 a.m. KST. One café only: this or one Ikseon-dong café, not both.", flags: [], lat: 37.5812105, lon: 126.9867789 },
        { id: "jogyesa", name: "Jogyesa Temple", query: "Jogyesa Temple Seoul", naverId: "12127463", time: "5:00 with Insadong", note: "Version 2 add. 15–20 minutes.", flags: [], lat: 37.57391389, lon: 126.98190278 },
        { id: "insadong", name: "Insadong", query: "Insadong Seoul", naverId: "13542782", time: "5:00 with Jogyesa", note: "After Bukchon. Browsing shortens to fit the ring workshop. Drop-first with the optional Ikseon-dong café.", flags: [], lat: 37.572972, lon: 126.98618 },
        { id: "ikseon-21", name: "Ikseon-dong café (pick one)", query: "Ikseon-dong Seoul", naverId: "37684387", time: "after Insadong, if energy allows", note: "Optional, drop-first. Instead of Cafe Onion Anguk, not as well as it, and not all three.", flags: ["optional"], lat: 37.5743576, lon: 126.9897757, alts: [
          { name: "Nak-Won", query: "Nak-Won Ikseon-dong Seoul", naverId: "1758378925" },
          { name: "Cheongsudang Bakery", query: "Cheongsudang Bakery Ikseon-dong Seoul", naverId: "1262377225" },
          { name: "Soha Salt Pond", query: "Soha Salt Pond Ikseon-dong Seoul", naverId: "1910405811" }
        ]},
        { id: "levering", name: "Levering Jongno", query: "Levering Jongno 55 Donhwamun-ro Seoul", naverId: "1731642962", time: "~5:30–6:00 p.m. · 30 min", note: "55 Donhwamun-ro, 3 min from Jongno 3-ga Exit 6. Private 30-min silver-ring workshop for two. Reservation only, one team per slot; request the Sun, Mar 21 ~5:30 p.m. slot. Thu–Mon 11:00 a.m.–7:00 p.m. KST, closed Tue/Wed. English support is unverified. Not booked.", flags: ["not-booked"], lat: 37.5734516, lon: 126.9910667 },
        { id: "wangbijib", name: "Wangbijib Myeongdong Central", query: "Wangbijib Myeongdong Central 45 Myeongdong 8na-gil Seoul", naverId: "21419115", time: "dinner ~6:45", note: "2F, 45 Myeongdong 8na-gil. Korean BBQ, staff grill for you, 11:30 a.m.–10:00 p.m. KST. Larger Central branch is the easy walk-in; arrive ~6:45. Other Wangbijib branches are minutes away if there is a line. Back in Myeongdong by 8:00.", flags: [], lat: 37.5611072, lon: 126.9823879 },
        { id: "olive-21", name: "Olive Young Myeongdong Town", query: "Olive Young Myeongdong Town 53 Myeongdong-gil Seoul", naverId: "31454090", time: "optional after dinner · 30 min", note: "53 Myeongdong-gil. Open to 10:30 p.m. KST. Build Friday’s skincare list. Drop-first if tired.", flags: ["optional"], lat: 37.5639829, lon: 126.9851662 }
      ]
    },
    {
      id: "mar22",
      date: "Mon, Mar 22",
      title: "Gangnam",
      pace: "Leave ~10:30 a.m. One of the two fullest days, west-to-east. Drop-first if tired: Garosugil. ONE bakery stop is enough. Late evening: back about 9:15.",
      stops: [
        { id: "hadongkwan", name: "Hadongkwan", query: "Hadongkwan Myeongdong Seoul", naverId: "11679353", time: "breakfast · ~10–12 min walk", note: "Gomtang since 1939. Mon–Sat 7:00 a.m.–4:00 p.m. KST, closed Sundays. Klaven included breakfast is the alternative.", flags: [], lat: 37.5644272, lon: 126.9849722 },
        { id: "garosugil", name: "Garosugil", query: "Garosugil Seoul", naverId: "13491811", time: "11:00 · 1 hr with FLOUR", note: "Shops generally open from 11:00 a.m. KST. Drop-first if tired. Shopping in this hour: Tamburins hand cream/perfume gifts.", flags: [], lat: 37.5206268, lon: 127.0231750 },
        { id: "tamburins", name: "Tamburins Garosugil", query: "Tamburins Sinsa Garosugil Seoul", naverId: "1195126693", time: "with the Garosugil hour", note: "Hand cream/perfume gifts during the Garosugil hour. Drop-first with Garosugil if tired.", flags: [], lat: 37.5206574, lon: 127.0220908 },
        { id: "flour", name: "FLOUR Artisan Bakery", query: "FLOUR Artisan Bakery 45 Apgujeong-ro 2-gil Seoul", naverId: "1621296173", time: "late morning", note: "45 Apgujeong-ro 2-gil, Garosu-gil. Baguette, ribbon croissant; to about 8:00 p.m. KST. Drop-first if tired.", flags: [], lat: 37.5196855, lon: 127.0204004 },
        { id: "samsong", name: "Samsong Bakery", query: "Samsong Bakery COEX B1 Bongeunsa Station Seoul", naverId: "1643504625", time: "alternate bakery", note: "COEX B1 by the Bongeunsa Station entrance. Whole-corn bread. One bakery is enough.", flags: ["backup"], lat: 37.51194444, lon: 127.05888889 },
        { id: "bongeunsa", name: "Bongeunsa Temple", query: "Bongeunsa Temple Seoul", naverId: "18812750", time: "12:45 · ~30 min", note: "Calm stop; shorten freely.", flags: [], lat: 37.51555556, lon: 127.05722222 },
        { id: "starfield", name: "Starfield Library", query: "Starfield Library COEX Mall Seoul", naverId: "214665616", time: "COEX trio 1:45 · 3 hrs", note: "Must-visit, inside COEX Mall. Lunch in the COEX food halls: Korean-Chinese jjajangmyeon and tangsuyuk. Monday lunch is busy; pick the shortest line.", flags: ["must"], lat: 37.5101676, lon: 127.0600884 },
        { id: "gangnam-style", name: "Gangnam Style Sculpture", query: "Gangnam Style Sculpture COEX Seoul", time: "with the COEX trio", note: "Must-visit, outside COEX.", flags: ["must"], lat: 37.51194444, lon: 127.05888889 },
        { id: "sealife", name: "Sea Life COEX Aquarium", query: "Sea Life COEX Aquarium Seoul", naverId: "11606845", time: "with the COEX trio", note: "Must-visit, inside COEX. Leave COEX 5:00.", flags: ["must"], lat: 37.5131846, lon: 127.0586092 },
        { id: "seokchon", name: "Seokchon Lake", query: "Seokchon Lake Seoul", naverId: "13491520", time: "5:30 · ~30 min", note: "Planned light add paired with Seoul Sky. Lake free, per the Reel.", flags: [], lat: 37.51, lon: 127.103 },
        { id: "seoul-sky", name: "Seoul Sky at Lotte Tower", query: "Seoul Sky Lotte World Tower Seoul", naverId: "303218356", time: "in 6:15 · ~45 min", note: "Sunset. Enter well before the Monday 8:00 p.m. last entry (2027 pattern 10:00 a.m.–9:00 p.m. Sun–Thu).", flags: [], lat: 37.5125, lon: 127.10277778 },
        { id: "bukchang", name: "Bukchangdong Soondubu, Lotte World branch", query: "Bukchangdong Soondubu Lotte World Mall Seoul", naverId: "1600963533", time: "dinner 7:00–7:30", note: "Sundubu jjigae. Food Avenue B1, 240 Olympic-ro, by Jamsil Station. Daily 11:00 a.m.–9:00 p.m. KST, last order 8:20. Walk-in; if the line is long, use another B1 spot.", flags: [], lat: 37.5110854, lon: 127.0981937 },
        { id: "lotte-mall", name: "Lotte World Mall", query: "Lotte World Mall Seoul", naverId: "18850043", time: "shopping after dinner · leave Mall 8:30", note: "Planned evening stop beside the Tower. Dinner first, then shopping. Avenuel wing closes 8:00 p.m. Mon–Thu. Back in Myeongdong about 9:15.", flags: [], lat: 37.5131, lon: 127.1033 },
        { id: "lotte-world", name: "Lotte World", query: "Lotte World Seoul", naverId: "18848987", time: "optional only", note: "Theme park remains optional. KRW 49,000, per the Reel. The itinerary does not have room for a full theme-park day.", flags: ["optional"], lat: 37.51, lon: 127.1 }
      ]
    },
    {
      id: "mar23",
      date: "Tue, Mar 23",
      title: "KTX to Busan, west Busan",
      pace: "Leave hotel 7:15–7:30 a.m., KTX 8:00 (~2.5 hrs). One of the two fullest days. Hwangnyeongsan tonight only if genuinely energetic.",
      stops: [
        { id: "klaven-23", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "leave 7:15–7:30 a.m.", note: "Far-day early start. Klaven included breakfast before the early KTX. Luggage stays in Seoul.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "ktx-out", name: "KTX Seoul Station to Busan Station", query: "Seoul Station", naverId: "18692066", time: "aim 8:00-ish a.m.", note: "Not booked. No KTX train booking exists yet. Sale opens Sat, Jan 23, 2027, 7:00 a.m. KST. Budget KRW 59,800 per person each way.", flags: ["not-booked"], lat: 37.55319, lon: 126.9726 },
        { id: "busan-station-23", name: "Busan Station", query: "Busan Station", naverId: "1099632548", time: "KTX arrival", note: "About 5 minutes from the Nampo hotel, per the PDF.", flags: [], lat: 35.1152, lon: 129.04137 },
        { id: "samjin", name: "Samjin Eomuk at Busan Station", query: "Samjin Eomuk Busan Station", naverId: "1547520001", time: "7:00 a.m.–10:00 p.m. KST", note: "In-station branch. Fishcake croquettes.", flags: [], lat: 35.1152, lon: 129.04137 },
        { id: "gamcheon", name: "Gamcheon Culture Village", query: "Gamcheon Culture Village Busan", naverId: "21884707", time: "11:30 with café · ~2 hrs", note: "Must-visit. Residential lanes for visitors 9:00 a.m.–6:00 p.m. under 2027 rules. Visitor taxis banned on Gamnae 2-ro in those hours. Leave lanes by 6:00 p.m.", flags: ["must"], lat: 35.097, lon: 129.009 },
        { id: "coffee-it", name: "Coffee It House", query: "Coffee It House Gamcheon Busan", naverId: "1159701718", time: "mid-day with Gamcheon", note: "Café day. Pink rooftop cafe at the Gamcheon entrance. Exact hours unconfirmed.", flags: [], lat: 35.097, lon: 129.009 },
        { id: "somang", name: "Somang Stairs Monorail", query: "Somang Stairs Monorail Dongdaesin-dong Seo-gu Busan", naverId: "1588889867", time: "2:00 · ~30 min", note: "Must-visit. Dongdaesin-dong, Seo-gu. Free; residents board first; weekdays 7:30 a.m.–8:00 p.m.", flags: ["must"], lat: 35.1145094, lon: 129.024831 },
        { id: "huinnyeoul", name: "Huinnyeoul Culture Village", query: "Huinnyeoul Culture Village Yeongdo Busan", naverId: "37418047", time: "3:15 · 1 hr", note: "Must-visit, Yeongdo. Village lane and info centre to 6:00 p.m. Coastal trail only partly open 9:00 a.m.–4:00 p.m. during slope works.", flags: ["must"], lat: 35.0777551, lon: 129.0452591 },
        { id: "nampo-hotel-23", name: "Nampo Ocean 2 Heaven Hotel&Spa", query: "Nampo Ocean 2 Heaven Hotel Spa 21 Jagalchi-ro Jung-gu Busan", naverId: "1190729331", time: "hotel rest 4:45 · 1 hr · check-in from 4:00 p.m.", note: "Booked, 2 nights Mar 23–25. 21, Jagalchi-ro, Jung-gu, Busan. Breakfast NOT included.", flags: ["booked"], lat: 35.097065, lon: 129.0288672 },
        { id: "baekgudang", name: "Baekgudang", query: "Baekgudang Busan", naverId: "16405960", time: "Tuesday evening pastries", note: "Buy pastries Tuesday evening for Wednesday grab-and-go breakfast. Busan breakfast is not included.", flags: [], lat: 35.1048821, lon: 129.0357396 },
        { id: "gukje", name: "Gukje Market", query: "Gukje Market Busan", naverId: "13491723", time: "~6:00 p.m. · ~45 min", note: "Version 2 add. Arrive by about 6:00 p.m.; shops wind down around 8:00 p.m. Aim for the Youth Street vintage alley within the planned ~45 min.", flags: [], lat: 35.1006239, lon: 129.0280157 },
        { id: "jagalchi", name: "Jagalchi Market", query: "Jagalchi Market Busan", naverId: "11535750", time: "dinner from ~7:00 · seated by 8:00", note: "Grilled fish or hoe. Open Tue, Mar 23; closed 1st/3rd/5th Tuesdays. Pick fish downstairs, agree the total before cutting, eat upstairs. Tuesday evening is easy.", flags: [], lat: 35.09666667, lon: 129.03 },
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
        { id: "nampo-hotel-24", name: "Nampo Ocean 2 Heaven Hotel&Spa", query: "Nampo Ocean 2 Heaven Hotel Spa Busan", naverId: "1190729331", time: "leave Nampo 7:45 a.m.", note: "Temple is over an hour away. Grab-and-go breakfast: Baekgudang pastries from Tuesday evening, plus CU/GS25 triangle kimbap and banana milk. Nampo sit-downs are closed Wednesdays.", flags: ["booked"], lat: 35.097065, lon: 129.0288672 },
        { id: "yonggungsa", name: "Haedong Yonggungsa Temple", query: "Haedong Yonggungsa Temple Busan", naverId: "11737443", time: "9:00 · ~1.5 hrs", note: "Must-visit seaside temple, when it is quietest.", flags: ["must"], lat: 35.18833333, lon: 129.22333333 },
        { id: "haeundae", name: "Haeundae Beach", query: "Haeundae Beach Busan", naverId: "11491806", time: "11:00 · ~1 hr with Dongbaek", note: "Unhurried stroll; shorten freely.", flags: [], lat: 35.15855, lon: 129.16053 },
        { id: "dongbaek", name: "Dongbaek Island", query: "Dongbaek Island Busan", naverId: "11491874", time: "with Haeundae", note: "Walk; shorten freely.", flags: [], lat: 35.1538, lon: 129.1521 },
        { id: "ops", name: "OPS Haeundae", query: "OPS Haeundae Busan", naverId: "20309509", time: "optional bakery top-up later morning", note: "Optional bakery top-up after the beach stroll.", flags: ["optional"], lat: 35.1627824, lon: 129.1628395 },
        { id: "geodae", name: "Geodae Dwaeji Gukbap", query: "Geodae Dwaeji Gukbap 16-2 Dalmaji-gil Busan", naverId: "1013907296", time: "lunch 12:00 · ~1 hr", note: "Sit-down dwaeji gukbap, 16-2 Dalmaji-gil on the way toward Mipo. Wed 9:00 a.m.–9:00 p.m. KST. Walk-in; only short waits at mealtimes. Keeps you pointed at the 2:00 Jayeondo batch.", flags: [], lat: 35.1619703, lon: 129.1664972 },
        { id: "haeundae-market", name: "Haeundae Traditional Market", query: "Haeundae Traditional Market Busan", naverId: "13346955", time: "optional stroll/snack", note: "Open daily 9:00 a.m.–10:00 p.m. KST. Short stroll or snack (eomuk, tteokbokki, hotteok) if energy allows, not the lunch itself.", flags: ["optional"], lat: 35.1614153, lon: 129.1626875 },
        { id: "jayeondo", name: "Jayeondo Salt Bread", query: "Jayeondo Salt Bread Mipo Station Busan", naverId: "1846609453", time: "2:00 batch · quick", note: "By Mipo Station. Bake batches 9:00 a.m., 12:30, 2:00, 3:30, 5:00, 6:30 p.m. KST.", flags: [], lat: 35.1580836, lon: 129.1729349 },
        { id: "mipo", name: "Mipo Station", query: "Mipo Station Haeundae Blueline Park Busan", naverId: "1007574852", time: "Sky Capsule boarding", note: "Must-visit. Haeundae Blueline Park station the Sky Capsule ride departs from. East end of the beach, below Dalmaji Hill.", flags: ["must"], lat: 35.1580836, lon: 129.1729349 },
        { id: "sky-capsule", name: "Sky Capsule: Mipo Station to Cheongsapo", query: "Haeundae Blue Line Park Sky Capsule Mipo Station Busan", naverId: "1007574852", time: "mid-afternoon · ride ~30 min", note: "Not booked. Must. KRW 40,000 per capsule for 1–2 people, one way. Sales open Tue, Feb 23, 2027, 7:00 a.m. KST. Weather-dependent.", flags: ["must", "not-booked"], lat: 35.1580836, lon: 129.1729349 },
        { id: "beach-train", name: "Beach Train backup: Mipo to Songjeong through Cheongsapo", query: "Haeundae Beach Train Mipo Station Busan", naverId: "1287134328", time: "if the capsule sells out", note: "Backup, not booked. KRW 8,000 one way / 12,000 two-ride / 16,000 all-stops day pass, per person. Do not squeeze in a Thu, Mar 25 capsule slot.", flags: ["backup"], lat: 35.18092778, lon: 129.19993056 },
        { id: "cheongsapo", name: "Cheongsapo", query: "Cheongsapo Busan", naverId: "13491720", time: "capsule end", note: "Sky Capsule ends here. Daritdol Observatory is right where the capsule ends.", flags: [], lat: 35.1612578, lon: 129.1913842 },
        { id: "daritdol", name: "Cheongsapo Daritdol Observatory", query: "Cheongsapo Daritdol Observatory Busan", naverId: "1352519939", time: "~30 min", note: "Version 2 add. Glass-bottom walkway over the sea. Weather-dependent.", flags: [], lat: 35.1641, lon: 129.1967 },
        { id: "dalmaji", name: "Dalmaji-gil", query: "Dalmaji-gil Busan", naverId: "13491814", time: "30–45 min dusk stroll", note: "Blossom road directly above Mipo. Easy to shorten or skip. Leave the Haeundae side by 7:00 p.m.", flags: [], lat: 35.1792322, lon: 129.1953091 },
        { id: "liberta", name: "Liberta", query: "Liberta Cheongsapo Busan", naverId: "1219578156", time: "optional café", note: "Ocean-view cafe, black sesame latte. Not a planned stop. Fallback if capsule and observatory close.", flags: ["optional"], lat: 35.1612578, lon: 129.1913842 },
        { id: "halmae", name: "Halmae Gaya Milmyeon", query: "Halmae Gaya Milmyeon 56-14 Gwangbok-ro Busan", naverId: "11842781", time: "dinner after back in Nampo by 8:00", note: "56-14 Gwangbok-ro. Daily 10:30 a.m.–9:30 p.m. KST, near the hotel. Walk-in only; 140 seats, queue moves fast, 8:00 p.m. is past peak.", flags: [], lat: 35.0994672, lon: 129.0264831 },
        { id: "hwang-24", name: "Hwangnyeongsan Observatory", query: "Hwangnyeongsan Observatory Busan", naverId: "2141372403", time: "optional evening", note: "Drop-first. Optional only.", flags: ["optional"], lat: 35.1575, lon: 129.0825 },
        { id: "oncheon-24", name: "Oncheoncheon", query: "Oncheoncheon Busan", naverId: "16815613", time: "optional", note: "If you have a spare hour.", flags: ["optional"], lat: 35.1889, lon: 129.1148 },
        { id: "samnak", name: "Samnak Ecological Park", query: "Samnak Ecological Park Busan", naverId: "31927837", time: "optional", note: "Cherry tree tunnel by the Nakdong River in Sasang. Only if blossoms peak and time allows.", flags: ["optional"], lat: 35.165725, lon: 128.97382 }
      ]
    },
    {
      id: "mar25",
      date: "Thu, Mar 25",
      title: "KTX back to Seoul, Gwangjang, Secret Garden, Ikseon-dong café",
      pace: "Leave Busan hotel 8:15–8:30 a.m., KTX 9:00, bags at Klaven 12:15. Drop-first: Dongdaemun Design Plaza.",
      stops: [
        { id: "sinchang", name: "Sinchang Toast", query: "Sinchang Toast Nampo Busan", naverId: "21849577", time: "breakfast · leave ~7:20 · back ~8:05", note: "Special toast (ham, egg, cheese, cabbage), ~10–12 min walk. Thu 7:00 a.m.–5:30 p.m. KST.", flags: [], lat: 35.1012085, lon: 129.0291767 },
        { id: "nampo-hotel-25", name: "Nampo Ocean 2 Heaven Hotel&Spa", query: "Nampo Ocean 2 Heaven Hotel Spa Busan", naverId: "1190729331", time: "leave 8:15–8:30 a.m. · check-out 11:00 a.m.", note: "Booked. Check-out Thu, Mar 25, 11:00 a.m.", flags: ["booked"], lat: 35.097065, lon: 129.0288672 },
        { id: "hwangong", name: "Hwangong Eomuk, Busan Station", query: "Hwangong Eomuk Busan Station", naverId: "1170775920", time: "for the train", note: "Fishcake at Busan Station for the KTX.", flags: [], lat: 35.1153107, lon: 129.041697 },
        { id: "ktx-back", name: "KTX Busan Station to Seoul Station", query: "Busan Station", naverId: "1099632548", time: "aim 9:00 a.m.", note: "Not booked. Sale opens Mon, Jan 25, 2027, 7:00 a.m. KST.", flags: ["not-booked"], lat: 35.1152, lon: 129.04137 },
        { id: "seoul-station-25", name: "Seoul Station", query: "Seoul Station", naverId: "18692066", time: "KTX arrival", note: "Then drop bags at the Klaven.", flags: [], lat: 37.55319, lon: 126.9726 },
        { id: "klaven-25", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "bags at Klaven 12:15", note: "Booked. Room kept the full 8 nights, including Busan nights.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "gwangjang", name: "Gwangjang Market", query: "Gwangjang Market Seoul", naverId: "21075936", time: "seated lunch 1:00 · 1 hr · leave 2:00", note: "Sit at a seated stall or restaurant inside the market. Bindaetteok and mayak gimbap, rather than grazing as you walk. Food page also lists odeng, sundae, and yukhoe. First come at counters; 1:00 is busy.", flags: [], lat: 37.57, lon: 126.999 },
        { id: "newmix", name: "Newmix Coffee, Anguk branch", query: "Newmix Coffee 40 Changdeokgung 1-gil Jongno-gu Seoul", naverId: "1191882373", time: "quick stop if on time", note: "40 Changdeokgung 1-gil, Jongno-gu, Seoul. Tasting showroom, no seating, conflicting listed hours. Not the seated café.", flags: [], lat: 37.5792862, lon: 126.9888998 },
        { id: "changdeokgung", name: "Changdeokgung Palace", query: "Changdeokgung Palace Seoul", naverId: "12261493", time: "3:00", note: "Palace admission KRW 3,000, paid separately from the garden ticket. Arrive 20–30 minutes early.", flags: [], lat: 37.57944444, lon: 126.99277778 },
        { id: "secret-garden", name: "Changdeokgung Secret Garden", query: "Changdeokgung Secret Garden Seoul", naverId: "34616070", time: "3:30 p.m. English tour · ~1.5 hrs with palace", note: "Not booked. Garden ticket KRW 5,000 per adult. Booking opens Fri, Mar 19, 2027, 10:00 a.m. KST. Ongnyucheon closed for repairs. English tours 10:30, 11:30 a.m., 2:30, 3:30 p.m.", flags: ["not-booked"], lat: 37.57944444, lon: 126.99277778 },
        { id: "ikseon-25", name: "Ikseon-dong café (pick one)", query: "Ikseon-dong Seoul", naverId: "37684387", time: "~5:15 · ~45 min", note: "Thursday’s seated café after the Secret Garden. Pick one.", flags: [], lat: 37.5743576, lon: 126.9897757, alts: [
          { name: "Nak-Won", query: "Nak-Won Ikseon-dong Seoul", naverId: "1758378925" },
          { name: "Cheongsudang Bakery", query: "Cheongsudang Bakery Ikseon-dong Seoul", naverId: "1262377225" },
          { name: "Soha Salt Pond", query: "Soha Salt Pond Ikseon-dong Seoul", naverId: "1910405811" }
        ]},
        { id: "hanaro", name: "Hanaro Hoegwan", query: "Hanaro Hoegwan 25 Insadong 5-gil Seoul", naverId: "11818103", time: "dinner ~6:00 · ~90 min · back ~8:00", note: "Hanjeongsik, 25 Insadong 5-gil (B1), a short walk from the Ikseon-dong café. The trip’s one booked special meal. Open Thu to 9:00–10:00 p.m., last order 8:00. Booking recommended: ask the Klaven front desk to call a few days ahead, or on arrival, for 6:00 p.m., 2 people. Not booked yet.", flags: ["not-booked"], lat: 37.5721264, lon: 126.985314 },
        { id: "ddp", name: "Dongdaemun Design Plaza", query: "Dongdaemun Design Plaza Seoul", naverId: "18063223", time: "evening, drop-first", note: "Exterior only. Indoor spaces close 8:00 p.m. Only if you still have energy.", flags: ["optional"], lat: 37.5669, lon: 127.0094 }
      ]
    },
    {
      id: "mar26",
      date: "Fri, Mar 26",
      title: "DMZ",
      pace: "Pickup 7:00–8:00 a.m., DMZ tour full day, back late afternoon. Drop-first: NYUNYU and the bakery stop.",
      stops: [
        { id: "josun-deli", name: "Josun Deli", query: "Josun Deli Westin Josun Seoul", naverId: "558674555", time: "grab-and-go backup from 7:00 a.m.", note: "Westin Josun, ~4–5 min from the Klaven. Backup if you skip the included hotel breakfast before the early pickup.", flags: ["backup"], lat: 37.5644687, lon: 126.9800463 },
        { id: "isaac", name: "Isaac Toast", query: "Isaac Toast City Hall Seoul", naverId: "1579555648", time: "grab-and-go backup from 7:00 a.m.", note: "Backup breakfast near City Hall before the DMZ pickup.", flags: ["backup"], lat: 37.5635170, lon: 126.9729227 },
        { id: "dmz-tour", name: "Guided DMZ tour", query: "Imjingak Park Paju", naverId: "13491877", time: "pickup about 7:00–8:00 a.m.", note: "Not booked. Guided only. Passports required. Paju DMZ course closed Mondays. Operator not booked. Book by early Mar 2027.", flags: ["not-booked"], lat: 37.8896, lon: 126.7401 },
        { id: "third-tunnel", name: "Third Tunnel", query: "Third Tunnel Paju", naverId: "19802023", time: "usual DMZ stop", note: "Usual stop on the guided tour. Itinerary can change with military or weather conditions.", flags: ["not-booked"], lat: 37.91638889, lon: 126.69861111 },
        { id: "dora", name: "Dora Observatory", query: "Dora Observatory Paju", naverId: "19801632", time: "usual DMZ stop", note: "Usual stop on the guided tour.", flags: ["not-booked"], lat: 37.90916667, lon: 126.70583333 },
        { id: "imjingak", name: "Imjingak Park", query: "Imjingak Park Paju", naverId: "13491877", time: "usual DMZ stop", note: "Usual stop on the guided tour.", flags: ["not-booked"], lat: 37.8896, lon: 126.7401 },
        { id: "rest-26", name: "Rest at the Klaven / Myeongdong base", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "rest ~1 hr", note: "Back late afternoon. Klaven included breakfast before the early pickup. Keep the evening free to rest.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222, map: false },
        { id: "manjok", name: "Manjok Ohyang Jokbal", query: "Manjok Ohyang Jokbal City Hall Seoul", naverId: "11718044", time: "dinner 6:30–7:00", note: "Near City Hall. Bossam/jokbal. Dinner first, then NYUNYU. Walk-in; Fri queue ~15–20 min — arrive 6:30, jokbal can sell out.", flags: [], lat: 37.56640556, lon: 126.97782222 },
        { id: "nyunyu", name: "NYUNYU Myeongdong", query: "NYUNYU Myeongdong 22 Myeongdong 4-gil Seoul", naverId: "2034008746", time: "after dinner · to 10:45 p.m.", note: "22 Myeongdong 4-gil, 1–4F, near Myeongdong Station Exit 6. Daily to 10:45 p.m. KST (safer of conflicting listings). Drop-first.", flags: [], lat: 37.5625523, lon: 126.983868 },
        { id: "olive-26", name: "Olive Young Myeongdong Town", query: "Olive Young Myeongdong Town 53 Myeongdong-gil Seoul", naverId: "31454090", time: "main skincare haul · 60–90 min with NYUNYU", note: "53 Myeongdong-gil, daily 10:00 a.m.–10:30 p.m. KST. Bring passports for instant tax refund. Buy list: sunscreen, sheet masks, toner pads, serum, cleansing oil.", flags: [], lat: 37.5639829, lon: 126.9851662 },
        { id: "les-mains", name: "Les Mains Dorées", query: "Les Mains Dorees 17 Mugyo-ro Seoul", naverId: "2023348447", time: "optional · 8:00 a.m.–9:00 p.m. KST", note: "17 Mugyo-ro by City Hall. Pistachio cream croissant. Drop-first.", flags: ["optional"], lat: 37.5697575, lon: 126.9793195 }
      ]
    },
    {
      id: "mar27",
      date: "Sat, Mar 27",
      title: "Hongdae, shopping, and the last night",
      pace: "Leave ~10:30 a.m. Hongdae + Forest Park + Café Pokpo + sit-down dakgalbi lunch, ~4.5 hrs, leave 3:30. Museum lowest — drop-first.",
      stops: [
        { id: "thanks-oat", name: "Thanks Oat", query: "Thanks Oat Yeonnam Seoul", naverId: "1435646824", time: "optional breakfast pre-Pokpo", note: "Greek yogurt bowl in Yeonnam. Klaven included breakfast is the base, or Hadongkwan if you skipped it Monday.", flags: ["optional"], lat: 37.5662125, lon: 126.9198923 },
        { id: "hongdae", name: "Hongdae", query: "Hongdae Seoul", naverId: "18785281", time: "from 11:00", note: "Street art, buskers, shopping.", flags: [], lat: 37.55527778, lon: 126.92333333 },
        { id: "gyeongui", name: "Gyeongui Line Forest Park", query: "Gyeongui Line Forest Park Yeonnam-dong Seoul", naverId: "1793769465", time: "with Hongdae morning", note: "Version 2 add. Stroll through Yeonnam-dong.", flags: [], lat: 37.5593, lon: 126.9248 },
        { id: "pokpo", name: "Café Pokpo", query: "Cafe Pokpo Yeonhui-dong Seoul", naverId: "1472283292", time: "Saturday’s planned café", note: "Yeonhui-dong. Coffee overlooking a waterfall. Sat 9:00 a.m.–9:00 p.m. KST, open 365 days.", flags: [], lat: 37.57234, lon: 126.93084 },
        { id: "yoogane", name: "Yoogane Dakgalbi, Hongdae", query: "Yoogane Dakgalbi 109 Eoulmadang-ro Seoul", naverId: "11781309", time: "sit-down lunch · before noon or after 1:30", note: "109 Eoulmadang-ro on the main walking street. Daily 11:30 a.m.–11:00 p.m. KST. Dakgalbi finished with fried rice. Walk-in; Saturday midday can mean a short wait.", flags: [], lat: 37.55472, lon: 126.922688 },
        { id: "hongdae-shop", name: "Hongdae shopping (pick 2–3)", query: "Hongdae Seoul", naverId: "18785281", time: "inside the Hongdae block", note: "Pick 2–3 of Kakao Friends flagship, Object Seogyo, CACTI Gacha (drop-first), and a photo booth.", flags: [], lat: 37.55527778, lon: 126.92333333, alts: [
          { name: "Kakao Friends Hongdae flagship", query: "Kakao Friends Hongdae Flagship 162 Yanghwa-ro Seoul", naverId: "67997455" },
          { name: "Object Seogyo", query: "Object Seogyo Seoul", naverId: "1130302782" },
          { name: "CACTI Gacha", query: "CACTI Gacha Hongdae Seoul", naverId: "2073190962" }
        ]},
        { id: "myeongdong-shop", name: "Myeongdong shopping", query: "Myeongdong Seoul", naverId: "18694135", time: "by 5:00 · ~1.5 hrs", note: "Capped inside the planned block: Daiso Myeongdong Station, Wiggle Wiggle, and Artbox. Last souvenirs, walk-up.", flags: [], lat: 37.5637, lon: 126.984, alts: [
          { name: "Daiso Myeongdong Station", query: "Daiso Myeongdong Station 134-1 Toegye-ro Seoul", naverId: "1072866873" },
          { name: "Wiggle Wiggle ZIP Myeongdong", query: "Wiggle Wiggle ZIP Myeongdong Seoul", naverId: "1594836023" },
          { name: "Artbox Myeongdong Jungang", query: "Artbox Myeongdong Jungang Seoul", naverId: "1285105621" }
        ]},
        { id: "davich-27", name: "Davich Optical Myeongdong", query: "Davich Optical Myeongdong 62 Sogong-ro Seoul", naverId: "11827599", time: "glasses pickup by 5:00 · well before 8:00 p.m. KST", note: "Pick up Mar 21 glasses. 62 Sogong-ro.", flags: ["must"], lat: 37.5637, lon: 126.984 },
        { id: "kkanbu", name: "Kkanbu Chicken Myeongdong", query: "Kkanbu Chicken Myeongdong 22 Myeongdong 8ga-gil Seoul", naverId: "1810109149", time: "chimaek dinner 7:00 · go ~6:45", note: "2F, 22 Myeongdong 8ga-gil. Fried chicken and beer. Big sit-down room, multilingual table tablets, daily noon–midnight. Walk-in; at most a short wait.", flags: [], lat: 37.5616441, lon: 126.9862228 },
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
        { id: "mugyo-28", name: "Mugyodong Bugeokukjip", query: "Mugyodong Bugeokukjip Seoul", naverId: "11619941", time: "optional last breakfast · leave ~7:45", note: "One last haejangguk if you want it. Klaven included breakfast is the alternative. Comfortable before bags at 9:30.", flags: ["optional"], lat: 37.5677548, lon: 126.9798583 },
        { id: "klaven-28", name: "Klaven Hotel Myeongdong City Hall", query: "Klaven Hotel Myeongdong City Hall Seoul", naverId: "2019592936", time: "leave 9:25 a.m. · check out by about 9:30 a.m.", note: "Booked. Leave bags at the desk. Booking check-out is Sun, Mar 28, 12:00 noon KST; the day plan says check out by about 9:30 a.m. and leave bags.", flags: ["booked"], lat: 37.56640556, lon: 126.97782222 },
        { id: "jongmyo", name: "Jongmyo Shrine", query: "Jongmyo Shrine Seoul", naverId: "11620940", time: "10:00 a.m. English tour · ~50 min", note: "Version 2 add. Sundays free-roaming with optional English tours at 10:00, 12:00, 2:00, and 4:00. Admission ₩1,000. Closed Tuesdays.", flags: [], lat: 37.57472222, lon: 126.99361111 },
        { id: "namsan-trail-28", name: "Namsan Sky Forest Trail", query: "Namsan Sky Forest Trail Namsan Library Seoul", naverId: "2140448297", time: "optional short daytime repeat", note: "Saturday was the night walk. Daytime repeat only if you want it.", flags: ["optional"], lat: 37.5523436, lon: 126.9818461 },
        { id: "seoul-tower", name: "Cable car / Seoul Tower Plaza", query: "Seoul Tower Plaza Namsan Seoul", naverId: "11635171", time: "short-or-skip", note: "N Seoul Tower observatory closed Jan–Mar 2027. Only lower Plaza cafés, cable car, and park. Love locks being removed.", flags: ["optional"], lat: 37.551216, lon: 126.988276 },
        { id: "sungnyemun", name: "Sungnyemun Gate", query: "Sungnyemun Gate Seoul", naverId: "13491509", time: "early afternoon with bakery · ~1 hr", note: "Open Sunday 9:00 a.m.–6:00 p.m.; closed Mondays. Namdaemun Market itself is closed on Sundays.", flags: [], lat: 37.56, lon: 126.97527778 },
        { id: "nel-bosco", name: "Nel Bosco Namchon Bakery", query: "Nel Bosco Namchon Bakery Hoehyeon Station Seoul", naverId: "1471317586", time: "with Sungnyemun stroll", note: "By Hoehyeon Station Exit 1, below Namsan. Pretzel bagels. Treat 7:00 p.m. KST as the safe closing.", flags: [], lat: 37.55849, lon: 126.97814 },
        { id: "onion-md", name: "Onion Myeongdong", query: "Onion Myeongdong 35-18 Myeongdong 10-gil Seoul", naverId: "2050471021", time: "alternate bakery · to 8:00 p.m. KST", note: "35-18 Myeongdong 10-gil.", flags: ["backup"], lat: 37.5625608, lon: 126.9856037 },
        { id: "olive-28", name: "Olive Young Myeongdong Town", query: "Olive Young Myeongdong Town 53 Myeongdong-gil Seoul", naverId: "31454090", time: "optional final top-up late morning", note: "Only if the list remains. Pack liquids over 100 ml in checked bags.", flags: ["optional"], lat: 37.5639829, lon: 126.9851662 },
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
