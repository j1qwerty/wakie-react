# Faves — Full Lists & Details

> **Faves ≠ Favorites.** Faves are Wakie-native (shown here). Favorites are the local ★ addon stored in `users.is_favorite`.

## How the API works

| Direction | Meaning | WS Action | Pagination cursor | Count |
| --- | --- | --- | --- | --- |
| `sent` | People **I faved** (my faves) | `faves.get_faves_list` | `content.last_id = item.id` (fave relationship id, **not** user id) | 2 |
| `received` | People **who faved me** | `faves.get_faved_list` | `content.last_id = item.id` (fave relationship id, **not** user id) | 839 |

Request shape:

```json
{
  "action": "faves.get_faves_list | faves.get_faved_list",
  "content": { "user_id": "608727316d0ef37b19794c8d", "direction": "desc", "limit": 50, "last_id": "<previous item.id>" },
  "request_id": "faves.get_faves_list_<unique>",
  "type": "request"
}
```

Each item is `{ id, created, confirmed, is_request, user }`. The `user.in_faves` field is `"yes"` when that user is in **my** fave list (so it marks mutual faves on the "faved me" list).

- Full snapshot: synced 2026-12-16 23:05:45 UTC for account `608727316d0ef37b19794c8d` (Ephemeral Echo 🧴).
- Raw JSON exported by live probe: `analysis/faves-live.json`.
- Persisted in SQLite table `faves` (see `back/src/database.js`), exposed at `GET /faves` and refreshed with `POST /load_faves`.

## Summary

| Metric | Value |
| --- | --- |
| People who faved me (`received`) | 839 |
| People I faved (`sent`) | 2 |
| Mutual faves | 2 |
| Profile stat `faved` | 839 |
| Profile stat `faves` | 2 |

### People who faved me — breakdown

| Gender | Count |
| --- | --- |
| male | 615 |
| female | 224 |

Top countries (faved me):

| Country | Count |
| --- | --- |
| Unknown | 439 |
| India | 274 |
| United States | 27 |
| United Kingdom | 11 |
| Nigeria | 11 |
| Canada | 7 |
| Saudi Arabia | 7 |
| Pakistan | 5 |

---

## 1. People who faved me (`received`) — 839 users

| # | Name | User ID | Gender | Age | Country | Status | Rating | Faved on | Mutual | Languages |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Rance Elden | `6a451caea614373fda7439f5` | male | 19 | Tanzania | offline | 2.7 (33) | 2026-12-12 | No | English, Swahili, Japanese, French, Korean |
| 2 | nunoff | `6b185af52d705a7ce6ec0f22` | female | — | — | offline | — | 2026-12-12 | Yes | English |
| 3 | clumsy | `6ae0ac389f8893b19ca94c48` | male | 27 | — | offline | — | 2026-12-09 | Yes | English, Hindi |
| 4 | फूलन देवी | `6a2ab7108b1e4e6321ea1dae` | female | 28 | India | offline | — | 2026-11-12 | No | Hindi, English |
| 5 | Epifunny | `6aaa634b2d705a96d793e3fb` | male | — | — | offline | 5.0 (60) | 2026-11-11 | No | English |
| 6 | ShutDaFACupp | `69e9112046c0cd4b42e3d27b` | male | — | — | offline | 4.4 (68) | 2026-07-03 | No | English, Hindi, Telugu |
| 7 | dumbwaystodie | `69b200f98bd6677b0c7bf0ee` | male | — | — | offline | — | 2026-03-14 | No | English, Hindi |
| 8 | loveisall | `5d601d1533bd2e1c9a0590a0` | female | — | — | offline | 5.0 (68) | 2026-03-04 | No | Hindi, French, English, Spanish |
| 9 | Prakṛtiḥ | `69a508ab8b1e4e74bb670c62` | female | — | India | offline | — | 2026-03-04 | No | English, Hindi, Bihari, Sanskrit (Saṁskṛta), Nepali |
| 10 | Diet Pepsi | `694080cfeef030a3773e3857` | female | — | India | offline | 4.4 (26) | 2026-02-16 | No | Hindi, English |
| 11 | ginger | `698aa2922d705a7f85aef738` | female | — | — | offline | — | 2026-02-10 | No | English, Hindi |
| 12 | duhita | `697149119f889316230404be` | female | 29 | — | offline | 5.0 (18) | 2026-02-01 | No | English, Hindi |
| 13 | èpsychö | `6958b577a114e7336d1d74f0` | female | — | — | offline | 5.0 (12) | 2026-01-03 | No | English, Hindi |
| 14 | Lulu Chan | `6952d1072d705afe17a7d809` | female | — | — | offline | — | 2025-12-31 | No | English, Hindi |
| 15 | John Scot | `66c3529c50e06d3e9357cd3e` | male | — | — | offline | 3.7 (782) | 2025-12-25 | No | English |
| 16 | Fleabag | `692dba3e9f88936241f3d0a9` | female | 28 | India | offline | — | 2025-12-16 | No | English, Hindi |
| 17 | Anonymous | `68e0001b8bd667314dab7f4d` | male | — | — | offline | 4.8 (297) | 2025-11-29 | No | English, Arabic, Russian |
| 18 | SAN SAN | `685fd847eef0302cd15bf053` | male | — | India | offline | 5.0 (154) | 2025-11-27 | No | Tamil, English |
| 19 | Tipu sultan Kasamji | `68920788a114e7fb6b5a63a9` | male | — | United Kingdom | offline | 3.1 (902) | 2025-11-25 | No | English |
| 20 | Dark Circles | `691980dc537b7d1716a17149` | female | 28 | India | offline | — | 2025-11-16 | No | English, Hindi |
| 21 | Kothmir | `67cf24c8128a2ca5dad8bb50` | female | — | India | offline | — | 2025-11-13 | No | English, Hindi |
| 22 | Serendipity | `646d816c50e06d088980aeb9` | male | — | — | offline | 4.5 (685) | 2025-10-17 | No | English, Hindi, Urdu, Spanish |
| 23 | Rihan | `67e34a6cee52589bdbecde7d` | male | — | — | offline | 5.0 (200) | 2025-10-17 | No | English, Hindi |
| 24 | Rana Asad | `67195b536cb516f28c8b1c82` | female | — | — | offline | 4.4 (306) | 2025-10-13 | No | English, Hindi, Panjabi, Punjabi, Urdu |
| 25 | SarkiSgev | `684e84659f8893630e204f06` | male | 22 | Austria | offline | — | 2025-10-13 | No | German, English, Russian, Armenian |
| 26 | pistachios 🥜 | `68b868afeef030ada4084ddf` | female | — | India | offline | — | 2025-09-06 | No | English, Hindi |
| 27 | zakir Jan👨🫦👈 | `68b76851eef030cd2b395f22` | male | 26 | Pakistan | offline | — | 2025-09-03 | No | English, Urdu |
| 28 | Schneider | `68a9fe028b1e4e3531f1924c` | male | — | Canada | offline | — | 2025-09-03 | No | English, Aragonese, German, Hindi, Japanese |
| 29 | Raymon Gbaji | `6896196d8b1e4eda9e16c116` | male | — | Nigeria | offline | — | 2025-08-08 | No | English, Hausa |
| 30 | Kimora | `677437f41dab80dbd062a85b` | male | 20 | United States | offline | — | 2025-08-08 | No | English |
| 31 | Oluwaseun | `68950e5846c0cda746b0bc47` | female | 26 | Nigeria | offline | — | 2025-08-08 | No | English, Hausa |
| 32 | bleh | `68921488537b7d7622f14ee8` | female | — | — | offline | 5.0 (16) | 2025-08-07 | No | English, Hindi |
| 33 | myth | `684e146446c0cd8380f09885` | female | 17 | — | offline | — | 2025-06-17 | No | Hindi, English, Dzongkha |
| 34 | Piyush | `6849b58aa61437a641528305` | male | — | India | offline | — | 2025-06-16 | No | English, Hindi |
| 35 | CuddleMan | `684ec87aa114e7c2b80b2081` | male | — | India | offline | — | 2025-06-16 | No | English, Hindi |
| 36 | MARK DEE | `684e36222d705aee856429c4` | male | 36 | — | offline | 4.3 (43) | 2025-06-16 | No | English, Sinhala, Sinhalese |
| 37 | Switzy Man | `667be08b6cb516c2fd06a03a` | male | — | — | offline | 3.6 (15) | 2025-06-15 | No | English, Hausa |
| 38 | Boy from Goa | `67fdd22bac6e821f239cbd73` | male | — | — | offline | 2.9 (44) | 2025-06-15 | No | English, Hindi, Urdu |
| 39 | Ganga 🌊 | `67e41c5eac6e8243dd63b519` | female | — | India | offline | — | 2025-06-12 | No | Hindi, English |
| 40 | Abbu-fukar-all-begdaddy | `6816168e1dab8062d029122d` | male | — | — | offline | — | 2025-05-04 | No | Hindi, English |
| 41 | Evil Cochieee | `680e5d9850e06da890d32610` | female | 26 | India | offline | — | 2025-05-01 | No | English, Hindi |
| 42 | Baiba Elaua | `66dbcefdbb73fc920c8d1d24` | female | — | Latvia | offline | — | 2025-04-21 | No | Latvian, English |
| 43 | RejectedByLulu😤 | `60c65aaaa8e8c5340b302e0f` | female | — | Bangladesh | offline | — | 2025-04-19 | No | English, Bengali, Bangla |
| 44 | Surbhi 🤍 | `670f67229f239befb177c714` | female | — | India | offline | — | 2025-04-19 | No | English, Hindi |
| 45 | Momodou Barry | `67dac476128a2cfa23cb6d5b` | male | — | Gambia | offline | 3.9 (427) | 2025-04-13 | No | English |
| 46 | Julia Smith | `67facecac1a1152dd9998e68` | female | — | — | offline | — | 2025-04-13 | No | English, Portuguese |
| 47 | Don Bhai | `67c850ccee52588fdb512594` | male | — | — | offline | — | 2025-04-11 | No | English, Hindi |
| 48 | Stress Buster | `67a2e14fee525878881fd5b7` | male | 18 | India | offline | — | 2025-04-11 | No | English, Hindi, Telugu, Panjabi, Punjabi, Burmese |
| 49 | myth | `67d245d39f239b9cf7127742` | male | 27 | — | offline | — | 2025-03-24 | No | Bihari, Hindi, English |
| 50 | daze | `67c599d91dab8035c34c1c8a` | female | — | — | offline | 5.0 (19) | 2025-03-24 | No | English, Hindi |
| 51 | Maggi | `67bc342dee525860a26931c5` | female | 28 | India | offline | — | 2025-02-28 | No | English, Hindi |
| 52 | 🎁ick energy | `679291186cb5167a131ff1d3` | female | — | — | offline | 5.0 (47) | 2025-02-28 | No | English, Hindi |
| 53 | 🍫🤍 ꒰ Little bella ꒱ 🤍🍫ᯓᡣ𐭩 | `66c547269f239b7bf3a213c3` | female | 21 | — | offline | — | 2024-12-08 | No | English, Japanese, French |
| 54 | syc | `6749d451ac6e82fcd489222a` | female | — | — | offline | — | 2024-12-08 | No | English, Hindi |
| 55 | Stay Anon / Fk Off | `6734d0a0718ff293f7157916` | female | — | — | offline | 5.0 (26) | 2024-11-16 | No | English, Hindi |
| 56 | pre | `67187f066cb5162eb09838a0` | female | — | — | offline | 5.0 (27) | 2024-10-23 | No | English, Hindi |
| 57 | spectre | `59690676efa50b23471abcc8` | male | 31 | India | offline | 3.8 (35) | 2024-10-19 | No | Urdu, English, Kannada |
| 58 | Rakesh | `67133d69ac6e82398438b4b5` | male | — | — | offline | — | 2024-10-19 | No | English, Hindi |
| 59 | Mayhem | `6710109fbb73fc734cb8a303` | male | — | — | offline | — | 2024-10-18 | No | English, Hindi |
| 60 | Lime Pain | `66df9b66ee52582c1bbd09f7` | male | — | India | offline | — | 2024-10-18 | No | Hindi, English |
| 61 | ur boy | `65b81bdc50e06d2a21b1fc24` | male | — | Saudi Arabia | offline | 4.1 (49) | 2024-10-18 | No | Arabic, English |
| 62 | Reuben Djani | `670cebc69f239b17eb8ae8c2` | male | — | Ghana | offline | — | 2024-10-18 | No | English |
| 63 | Dariush Rr | `670827c9128a2ce014fc20b9` | male | — | — | offline | — | 2024-10-18 | No | English, French, Persian (Farsi) |
| 64 | Future Mi!F | `67018bd6718ff25c856ce0dc` | female | 96 | India | offline | — | 2024-10-18 | No | English, Hindi |
| 65 | ᴇᴜʀᴜꜱ• | `66e16549bb73fcc536d3521c` | female | — | — | offline | — | 2024-09-25 | No | English, Filipino |
| 66 | Tej | `66d94cf3c1a115c12d00b34d` | male | 30 | India | offline | 4.6 (17) | 2024-09-11 | No | English, Hindi |
| 67 | Ranjay Paswan | `66cf014d50e06de96e2bd94e` | female | — | India | offline | — | 2024-08-28 | No | English, Hindi |
| 68 | Paul | `66c3fac21dab804f75d72d88` | male | — | United States | offline | 4.9 (716) | 2024-08-28 | No | English |
| 69 | Sanni neh9 Musa | `64d6b741117b5af6c8afa829` | male | — | Nigeria | offline | 4.7 (65) | 2024-08-14 | No | English, Hausa |
| 70 | evy | `637a737e9f239b2bd681ccdb` | male | 27 | — | offline | — | 2024-08-14 | No | English, Assamese, Bengali, Bangla, Filipino, Malayalam, Marathi (Marāṭhī), Hindi |
| 71 | Hope. | `66b12de950e06d76d58feca9` | female | 31 | India | offline | — | 2024-08-14 | No | English, Hindi |
| 72 | Hrachik’s master | `669bced5c1a1157671889e5f` | female | — | Hungary | offline | — | 2024-08-13 | No | Hungarian, English |
| 73 | Fit guy | `66b44946128a2c0f8bd37f43` | male | — | — | offline | — | 2024-08-08 | No | English |
| 74 | Abhi Sharma | `66b1c95b6cb516a32d4f30f8` | male | 29 | India | offline | — | 2024-08-07 | No | English, Hindi |
| 75 | Naman | `66af2e1850e06d76a91d653d` | male | — | India | offline | 4.3 (42) | 2024-08-07 | No | English, Hindi |
| 76 | Wolf | `661b9fbf9f239b51cc4506e2` | male | 97 | — | offline | — | 2024-08-07 | No | English, Italian |
| 77 | Zabardasti Kronga 💦 | `66b148136cb516a30c19dac8` | male | — | — | offline | — | 2024-08-06 | No | English, Hindi |
| 78 | Hot Boy | `66b11565718ff241799d6f6b` | male | — | — | offline | — | 2024-08-06 | No | English, Hindi, Bengali, Bangla, Indonesian, Urdu |
| 79 | Pratt | `5ed17a186d0ef3784ba27eb0` | male | — | — | offline | 4.0 (923) | 2024-08-06 | No | English |
| 80 | Damnn | `66a88a466cb5162a19668d64` | male | — | — | offline | 4.2 (32) | 2024-08-06 | No | English, Hindi, Kannada |
| 81 | Umar Hassan 🇵🇰 | `60bf745007919a7ae6d4f5cb` | male | 98 | Pakistan | offline | 4.7 (143) | 2024-08-06 | No | Urdu, Hindi, Arabic, English |
| 82 | 🪞🐦 | `66adad7eee5258a082e37c50` | female | — | — | offline | — | 2024-08-04 | No | English, Hindi |
| 83 | Karthik | `661c24d750e06d2f50a316c1` | male | — | India | offline | 2.5 (131) | 2024-07-21 | No | English, Hindi |
| 84 | Mu | `66710f119f239b5158461aa2` | male | 33 | — | offline | 4.3 (152) | 2024-07-19 | No | English |
| 85 | Ded | `66995161c1a1158fc75f204d` | female | 21 | India | offline | — | 2024-07-19 | No | English, Hindi, French |
| 86 | Sigh | `668d64ce6cb516511664a65d` | female | — | India | offline | — | 2024-07-10 | No | Kannada, English, Hindi |
| 87 | Vhdegeh | `66782e50ac6e824bd9d801e5` | male | 27 | Bosnia And Herzegovina | offline | — | 2024-07-10 | No | Bosnian, Amharic, English |
| 88 | 𝚔𝚘𝚝𝚘𝚔𝚘🖤 | `66853024bb73fc37038dac33` | female | — | — | offline | — | 2024-07-10 | No | Filipino, English |
| 89 | Aizaz Baloch | `668d419a50e06d5d059c405e` | male | — | Pakistan | offline | — | 2024-07-09 | No | English, Urdu |
| 90 | Puppy | `66891a6f1dab80ef3ac422ec` | male | 29 | — | offline | — | 2024-07-09 | No | English, Hindi |
| 91 | clumsy | `6678072d9f239b2385dc3fd8` | male | 27 | — | offline | — | 2024-06-25 | No | Hindi, English |
| 92 | Kracken | `5a06c10a537b7d6851d0f33c` | male | — | Canada | offline | 4.3 (59) | 2024-06-24 | No | Bengali, Bangla, Hindi, English, Urdu |
| 93 | very😈boy | `665d77536cb516b743fa8ed8` | male | — | India | offline | — | 2024-06-24 | No | English |
| 94 | Decent | `66708b1a1dab80b76cac8573` | male | — | — | offline | — | 2024-06-22 | No | Arabic, English, Urdu |
| 95 | hennessy. | `6628f9cbbb73fc7301ac1bf1` | female | 28 | — | offline | — | 2024-06-17 | No | English, Filipino |
| 96 | Clüms | `666bb301bb73fc3c9242d299` | male | 27 | — | offline | — | 2024-06-14 | No | Bihari, English, Hindi |
| 97 | Rocky Thakur | `65cb9da0ac6e824bbd074f4f` | male | — | — | offline | 4.4 (183) | 2024-06-13 | No | English, Hindi, Panjabi, Punjabi |
| 98 | Sinterest | `664587c8128a2c8523b4056b` | female | — | — | offline | — | 2024-06-13 | No | English |
| 99 | myth | `66659bd79f239b7fc38a892c` | male | 27 | India | offline | — | 2024-06-11 | No | Bihari, Hindi, English |
| 100 | Sigh | `665c494c1dab80228b0c2f08` | female | 27 | India | offline | — | 2024-06-04 | No | English, Hindi |
| 101 | (ťinku) Jìa | `664c68c49f239b292968cc05` | female | — | — | offline | 5.0 (59) | 2024-05-30 | No | English, Hindi |
| 102 | picnic | `640b5d6d128a2c17bcdd5bdf` | male | — | India | offline | 5.0 (617) | 2024-05-26 | No | Hindi, English, Urdu, Panjabi, Punjabi, Assamese, French |
| 103 | Benjamean Knitinyahoo | `663617b5bb73fc775ab9f964` | male | 67 | India | offline | 5.0 (13) | 2024-05-24 | No | Bihari, Hindi, English |
| 104 | Ded | `664e40fa718ff28f471f8c35` | male | 21 | — | offline | — | 2024-05-22 | No | English, Hindi |
| 105 | Self | `661e89e31dab80e618d2e365` | female | — | India | offline | — | 2024-05-13 | No | English, Hindi |
| 106 | Faffu ji | `6502ba741dab80937728b287` | male | — | India | offline | — | 2024-05-10 | No | Hindi, Ewe, English, Ganda, Swati, Urdu, Arabic |
| 107 | 🏆💲Old Smuggler 💲🏆 | `63dd3b509f239ba6216126ab` | male | 34 | India | offline | 4.9 (276) | 2024-05-07 | No | Hindi, English, Panjabi, Punjabi |
| 108 | bannededdy | `6634acb26cb516461f5729d9` | male | 21 | India | offline | — | 2024-05-05 | No | English, Hindi |
| 109 | Lord of theSeven Kingdoms | `65815b73ac6e82b4ee3f3849` | male | 27 | India | offline | — | 2024-05-03 | No | English, Hebrew (modern), Hindi, Sanskrit (Saṁskṛta), Urdu, Turkish, Uyghur, Amharic, Tamil |
| 110 | ୨୧ | `66299c5ebb73fcbeaf36722c` | female | — | United States | offline | — | 2024-04-29 | No | English |
| 111 | Desperate Bombshell | `65ddf740718ff23bca56a72d` | female | — | — | offline | — | 2024-04-23 | No | English |
| 112 | Mihi | `66268280bb73fcee5c99c779` | male | 24 | India | offline | 4.5 (25) | 2024-04-22 | No | English, Hindi |
| 113 | Sarabjot | `661d99b4ee52588bf0742be4` | male | — | — | offline | 3.9 (25) | 2024-04-22 | No | English, Hindi |
| 114 | melancholicmimi. | `66226d5d128a2c8bd7ffc46d` | female | — | — | offline | — | 2024-04-22 | No | English, Urdu |
| 115 | حسن الموسوي | `5d4201b307919a4fbbb4460c` | male | 33 | Iraq | offline | 4.7 (70) | 2024-04-22 | No | Arabic, Armenian, English |
| 116 | Timur KHikmatov | `662362b5128a2cb6263d4bc9` | male | — | Uzbekistan | offline | — | 2024-04-22 | No | Russian, English |
| 117 | Shush | `5c1d7b6ad0086d3c998227cc` | male | 26 | — | offline | 4.9 (82) | 2024-04-20 | No | English |
| 118 | Sameer | `5f1a0fd36d0ef311b503389a` | male | — | — | offline | 4.8 (603) | 2024-04-20 | No | English, Hindi |
| 119 | Matthew | `661fff126cb516fbd3cc4620` | male | 18 | United States | offline | — | 2024-04-17 | No | English |
| 120 | Vishnu | `65da56131dab80d9767cd47f` | male | — | India | offline | 4.1 (95) | 2024-04-14 | No | English, Hindi |
| 121 | Sigh | `661278f1ac6e82114e00f405` | female | — | India | offline | — | 2024-04-12 | No | Kannada, English, Hindi |
| 122 | vaporcatmurai | `65edaa68c1a1152719a18f00` | male | 23 | — | offline | — | 2024-04-06 | No | English, French, Spanish |
| 123 | Shimeji | `5d5dfa1d6d0ef3183e727448` | female | 26 | Philippines | offline | — | 2024-04-06 | No | Filipino, English |
| 124 | LION OF PAKISTAN | `65df4c2650e06d701b3c4065` | male | — | — | offline | — | 2024-04-05 | No | English, Urdu |
| 125 | Joe Goldberg ✨ | `64d7ea209f239be757a8751f` | male | — | Pakistan | offline | 4.8 (62) | 2024-04-05 | No | English, Urdu |
| 126 | Rizzandra | `65e77c521dab800f3dc12e5c` | female | — | India | offline | 4.7 (43) | 2024-04-02 | No | Tamil, English, Telugu |
| 127 | deceasedratttt | `65fcf28e9f239b49e495580c` | female | — | — | offline | 5.0 (16) | 2024-04-01 | No | English, Urdu |
| 128 | Sea Fairy 🧜🏻‍♀️🌊 | `619df3735c002c62baafd886` | female | 28 | — | offline | — | 2024-04-01 | No | Hindi, English |
| 129 | Daddy_sugar | `65fb049b6cb516713e1f5dc0` | male | — | — | offline | 4.2 (34) | 2024-03-31 | No | English |
| 130 | Yuro | `648e39d3117b5aef4a7248da` | female | — | — | offline | — | 2024-03-26 | No | English, Hindi |
| 131 | Glonk | `65f8cc8d6cb516713ef81980` | male | — | United States | offline | — | 2024-03-26 | No | English |
| 132 | Sehjad Patel | `658eef43117b5af3ef9c15af` | male | — | India | offline | 2.8 (154) | 2024-03-26 | No | English, Hindi, Gujarati |
| 133 | Parzival | `645e66926cb5166dae06627d` | male | 31 | India | offline | 5.0 (95) | 2024-03-25 | No | Hindi, Malayalam, English |
| 134 | Ded | `65fe8fd7c1a115093004a526` | male | 21 | India | offline | — | 2024-03-24 | No | English, Hindi |
| 135 | Micasa | `659ce656bb73fc0fb445e25b` | female | 27 | India | offline | — | 2024-03-23 | No | Hindi, English |
| 136 | Femboy Hunter | `65fd5c05ee525840c299d6d2` | female | 25 | — | offline | — | 2024-03-22 | No | English |
| 137 | Dr. Prabhat Tiwari | `65b9e4ff6cb5167bd64db562` | male | 27 | India | offline | 4.3 (92) | 2024-03-21 | No | English, Hindi |
| 138 | Andi Putra | `65f859af1dab8016f4a95466` | male | — | Indonesia | offline | — | 2024-03-18 | No | Indonesian, English |
| 139 | Ayesha Khan | `65bbd9be128a2cb6affc67dc` | female | — | India | offline | — | 2024-03-18 | No | English |
| 140 | Self | `65f54ec61dab80162aa08f30` | female | — | India | offline | — | 2024-03-18 | No | English, Hindi |
| 141 | Khyati | `65f353b1718ff25c18c29da1` | female | — | India | offline | 4.5 (86) | 2024-03-17 | No | English, Hindi |
| 142 | 🥡takeout🥡 | `65a6cb0b6cb516fcb3b7dd23` | male | — | United States | offline | — | 2024-03-17 | No | English |
| 143 | Madhan Ram | `65f558451dab8015c7972614` | female | 25 | — | offline | — | 2024-03-16 | No | English |
| 144 | urfavdater | `65eefc66c1a115977bdd46af` | male | 71 | — | offline | 4.6 (26) | 2024-03-11 | No | Bihari, Hindi, English |
| 145 | BURGER 🍔 | `64d348059f239bc2d4115597` | male | 28 | — | offline | 3.7 (96) | 2024-03-10 | No | English, Hindi, Malay, Tamil |
| 146 | Sigh | `65e4b2b39f239bbe162c1530` | male | 27 | India | offline | — | 2024-03-09 | No | Kannada, English, Hindi |
| 147 | Sourhub | `65e344be9f239b50fea5b85b` | male | 27 | India | offline | — | 2024-03-09 | No | Hindi, English |
| 148 | myth | `65d97efc9f239bfbfa6e12a3` | male | — | — | offline | — | 2024-02-24 | No | Hindi, English |
| 149 | Hassan | `650a779a718ff25b5f504648` | male | — | — | offline | 3.5 (24) | 2024-02-20 | No | English |
| 150 | SHUVEB💪 | `65d421ccc1a115177ae592a9` | male | 30 | — | offline | — | 2024-02-20 | No | English, Hindi |
| 151 | Sigh | `65c37a606cb5164252a38cfb` | female | 27 | India | offline | — | 2024-02-18 | No | Kannada, English, Hindi |
| 152 | मायूस मीना | `65c23841bb73fcf23aa81887` | female | 28 | India | offline | 5.0 (25) | 2024-02-18 | No | Hindi, English |
| 153 | Na Bi | `65c29f05718ff25fbafa2aee` | female | — | — | offline | — | 2024-02-18 | No | Korean, English |
| 154 | Clumsy | `65d1b2ccac6e82c1fbd549ba` | male | — | — | offline | — | 2024-02-18 | No | Hindi, English |
| 155 | 💕🌹 | `65d010b7bb73fc9c36d47efc` | male | — | — | offline | 3.9 (37) | 2024-02-17 | No | English, Hindi |
| 156 | Duha | `63fe0492117b5a6b4bd68a87` | female | — | — | offline | — | 2023-12-18 | No | English, Japanese |
| 157 | Inferno | `64f14be950e06dde81709e15` | male | 32 | India | offline | 5.0 (61) | 2023-11-27 | No | English, Hindi, Gujarati |
| 158 | Idk(Manipulatively) | `655e2ac8128a2cc815d6926f` | female | 27 | India | offline | — | 2023-11-26 | No | Kannada, English, Hindi |
| 159 | MAjHe Wala | `655adee0117b5a8806169118` | male | 30 | — | offline | — | 2023-11-20 | No | Hindi, Panjabi, Punjabi, Arabic |
| 160 | Saturday | `65586dd99f239ba7e2fb9a27` | female | — | — | offline | — | 2023-11-20 | No | English, Hindi |
| 161 | Idk(manipulatively) | `652835c5128a2cdf2dcd5063` | female | 27 | India | offline | — | 2023-10-12 | No | English, Hindi |
| 162 | Andrew Late | `6526157e9f239b722e74d09c` | male | 28 | — | offline | — | 2023-10-11 | No | Hindi, English |
| 163 | Hoerangzeb | `6521191d50e06d9afe205517` | male | 27 | — | offline | — | 2023-10-10 | No | Hindi, English |
| 164 | Samar | `631a5c9b117b5a85670ccf14` | male | — | India | offline | 4.0 (168) | 2023-10-09 | No | English, Hindi |
| 165 | محمد المنفي | `5eb8a9db6d0ef37496a0b038` | male | — | Libya | offline | 4.6 (125) | 2023-10-08 | No | Arabic, English |
| 166 | Vihaan🔥 | `64e3a620bb73fcbaf155cc1a` | male | — | India | offline | 4.4 (100) | 2023-10-07 | No | English, Hindi |
| 167 | PATHAN | `64d95103ee52586a2afe00b3` | male | — | — | offline | 4.0 (35) | 2023-10-05 | No | Hindi, English |
| 168 | myth | `651e1072117b5a0ea741e30c` | male | 27 | — | offline | — | 2023-10-05 | No | Hindi, English |
| 169 | yrone memelord 64 | `650c21276cb5165713eb3e1b` | male | — | India | offline | — | 2023-10-04 | No | Hindi, English, Sanskrit (Saṁskṛta) |
| 170 | oo | `6402fa91128a2c1702191e03` | male | — | — | offline | 4.3 (27) | 2023-10-04 | No | English, Hindi |
| 171 | Bituu | `651c5f636cb516de9141e5ba` | female | 27 | India | offline | — | 2023-10-04 | No | English, Hindi |
| 172 | Reyansh | `651c5e7cee525822accb2798` | male | — | — | offline | 4.7 (29) | 2023-10-04 | No | English, Hindi |
| 173 | Pradip Agarwal | `65086f86bb73fcbd68896f2b` | male | — | India | offline | — | 2023-10-04 | No | English, Hindi |
| 174 | ❤️lonely | `651597debb73fc9f09b2838a` | male | — | — | offline | 3.4 (31) | 2023-10-04 | No | English, Hindi |
| 175 | anodyne91 | `5f5a4a14a8e8c56d3c4ba40f` | male | — | — | offline | 4.6 (54) | 2023-10-04 | No | English, Hindi |
| 176 | Sunny | `6482b7436cb5169e4a2f1f8e` | male | — | India | offline | 4.5 (197) | 2023-10-03 | No | Gujarati, Hindi, English, Sanskrit (Saṁskṛta) |
| 177 | Raghu | `5fb9263c07919a159f757d1f` | female | — | — | offline | 1.9 (1588) | 2023-10-03 | No | English, Hindi |
| 178 | Amit | `65106f6f117b5a72b04dd268` | male | — | India | offline | — | 2023-10-03 | No | English, Hindi |
| 179 | Jo | `650a5fabac6e8258216b905d` | male | — | — | offline | — | 2023-10-03 | No | English, Hindi |
| 180 | Tom | `64ac33e9128a2c10a3b881c2` | male | — | — | offline | — | 2023-10-03 | No | Hindi, English, Spanish, Hausa |
| 181 | Dr. Sam | `64a591d9dffb581348e96c60` | male | 34 | India | offline | 3.1 (57) | 2023-09-30 | No | English, Kannada, Hindi |
| 182 | Dead Inside | `651853a16cb516c39dd7fe3e` | female | 25 | India | offline | — | 2023-09-30 | No | Hindi, Sanskrit (Saṁskṛta), English, Urdu |
| 183 | chocolate mami nauxcee | `60f7fb1c33bd2e34ffc81452` | female | — | — | offline | — | 2023-09-30 | No | English |
| 184 | Priya | `619f53c9a8e8c57ba243aff6` | female | 26 | India | offline | 4.3 (663) | 2023-09-30 | No | Hindi, English |
| 185 | Saturday | `6518098850e06d394322d3f6` | female | 26 | India | offline | — | 2023-09-30 | No | English, Hindi |
| 186 | Shy Boy ☺️ | `6460a3e26cb51696b5f4445c` | male | — | — | offline | 3.2 (58) | 2023-09-10 | No | Hindi, English |
| 187 | Monkey Me 🐒 | `64d4bedf128a2caa5aa826f1` | female | — | — | offline | — | 2023-09-09 | No | Afar, Malayalam, English |
| 188 | Jimmy | `62e3ce9550e06d3c6ece4913` | male | 29 | India | offline | — | 2023-09-09 | No | English, Hindi |
| 189 | Tinku | `6092a00e5c002c441c9f984d` | male | — | — | offline | 4.1 (648) | 2023-09-08 | No | English, Hindi |
| 190 | Rr R | `64d615871dab80ccacb25977` | male | — | India | offline | — | 2023-09-08 | No | English, Hindi |
| 191 | Dead Inside | `64ee266a6cb51650eabc44e4` | female | 25 | India | offline | — | 2023-09-06 | No | Hindi, Sanskrit (Saṁskṛta), English, Urdu |
| 192 | Bhabiee | `64b889ccee525814c312e9cc` | female | — | — | offline | — | 2023-09-06 | No | English, Dutch, Hindi |
| 193 | myth | `64f078276cb51673d87a72a4` | male | — | — | offline | — | 2023-09-06 | No | Hindi, English |
| 194 | ₗₑₜ ᵢₜ bₑ | `59bff6872d705a56c838dea7` | male | — | India | offline | 4.1 (293) | 2023-09-06 | No | English, Hindi |
| 195 | ❤️❤️❤️ | `61cd771aa8e8c563898a5dc6` | male | — | — | offline | 4.4 (36) | 2023-09-06 | No | English, Hindi |
| 196 | Kanak | `64e4dc94128a2cbc89777037` | male | — | — | offline | 4.9 (36) | 2023-09-05 | No | English, Indonesian |
| 197 | Dj | `5ecf6a5a07919a3adf2eeacb` | male | — | India | offline | 4.4 (153) | 2023-09-05 | No | Hindi, English, Marathi (Marāṭhī) |
| 198 | John☀️ | `64df6b99718ff24226833d3f` | male | — | India | offline | — | 2023-08-19 | No | English, Hindi |
| 199 | Vish | `64d9f61d6cb5168b16757de4` | male | — | India | offline | — | 2023-08-14 | No | English, Hindi |
| 200 | moon | `64d83f77ee52586ba83a152a` | female | — | — | offline | 5.0 (37) | 2023-08-13 | No | English, Hindi |
| 201 | Adolf Rizzler | `64d2364a9f239bc0461b379c` | male | — | India | offline | — | 2023-08-08 | No | English, Hindi |
| 202 | Meenakshi | `64a85ad0ee52586698c175a9` | female | — | — | offline | — | 2023-08-06 | No | Tamil, English |
| 203 | Razak Shaikh | `64cfdc91ac6e825bece0d54d` | male | — | India | offline | — | 2023-08-06 | No | English, Hindi |
| 204 | Koah | `64c7be8450e06d67fee9f924` | female | — | Australia | offline | — | 2023-08-06 | No | English |
| 205 | Hoesama Been Laid In | `64cc79b41dab80dc346417d5` | male | 27 | India | offline | — | 2023-08-04 | No | English, Hindi |
| 206 | Y R O N E | `64a13ed650e06d8b4fafd7dc` | male | — | — | offline | — | 2023-08-03 | No | Hindi, Sanskrit (Saṁskṛta), English, Urdu |
| 207 | Solarship✨🧸🌸☁️ | `6493a1b850e06d9456c0985b` | female | 25 | — | offline | — | 2023-07-31 | No | English |
| 208 | Myth 2.0 🍑 | `64c5fb9a718ff2e368223cd2` | female | 28 | India | offline | — | 2023-07-30 | No | English, Hindi |
| 209 | clumsy | `64c4a081bb73fc9e2376ec0e` | male | 28 | India | offline | — | 2023-07-29 | No | English, Hindi |
| 210 | ❤️❤️ | `64c242859f239b62761b6bd6` | male | — | — | offline | — | 2023-07-27 | No | English, Hindi |
| 211 | Khin Maung Htwe | `63ca1dd36cb5162575d8c645` | male | — | Myanmar | offline | — | 2023-07-26 | No | English |
| 212 | Demon Myth | `64bf6e1950e06d1e086015cc` | male | 27 | — | offline | — | 2023-07-26 | No | English, Hindi |
| 213 | Idk(Manipulatively) | `64c02b8f6cb5162c9d094cf6` | female | 27 | India | offline | — | 2023-07-25 | No | Kannada, English, Hindi |
| 214 | पंजाबी मुंडा | `64b90b5b50e06d7f818e7197` | male | — | India | offline | — | 2023-07-24 | No | English, Hindi |
| 215 | Siya 🌼 | `64b7f45d117b5a471796c148` | female | — | — | offline | — | 2023-07-23 | No | English, Hindi |
| 216 | Kalyog | `64bc25b9ac6e826ecc509c8e` | male | 28 | India | offline | — | 2023-07-22 | No | English, Hindi |
| 217 | blithe | `648388366cb5163f5cf77f67` | female | — | — | offline | — | 2023-07-21 | No | English, Hindi |
| 218 | Sneg | `5ca01ec533bd2e52e10d6cd7` | female | — | — | offline | — | 2023-07-21 | No | English, Russian, French, German, Italian, Japanese, Spanish |
| 219 | yourdad | `639c998c6cb516537af872f4` | male | — | — | offline | — | 2023-07-21 | No | Russian, English |
| 220 | Jons | `63d6b8adac6e8213bb28b0d4` | male | — | — | offline | 3.1 (62) | 2023-07-18 | No | English, Hindi |
| 221 | Pleiades | `619243e507919a33cf977c9a` | female | — | — | offline | 5.0 (50) | 2023-07-18 | No | English, Hindi |
| 222 | myth | `64b0154f1dab80e55f4a9755` | male | — | India | offline | — | 2023-07-13 | No | Hindi, English |
| 223 | Clumsy | `64a975cc9f239b937ee9f289` | male | — | — | offline | — | 2023-07-13 | No | English, Hindi |
| 224 | I'mmadietrying | `6064799807919a372e69060d` | female | — | — | offline | — | 2023-07-06 | No | Hindi, English |
| 225 | पंजाबी मुंडा | `64a236fa128a2c894e08024e` | male | — | India | offline | — | 2023-07-04 | No | English, Hindi |
| 226 | Mr Man | `645697f9ac6e82a154a795a0` | male | 36 | — | offline | 4.6 (52) | 2023-07-04 | No | English, Arabic, Turkish |
| 227 | Culpable Mind | `649b353b89ada068b27335f1` | male | — | India | offline | 4.8 (82) | 2023-07-04 | No | English, Hindi |
| 228 | Clumsy | `64a2ea4d50e06d0767bb0e3c` | male | — | — | offline | — | 2023-07-03 | No | English, Hindi |
| 229 | McLain 🫴🏼🫴🏼🤏🏿👆🏾👉🏽 | `5f0924e707919a369bcda823` | male | — | United States | offline | 4.8 (701) | 2023-07-02 | No | English |
| 230 | Blossom | `62acecc5537b7d0a07e36ad0` | female | — | — | offline | 4.8 (556) | 2023-07-01 | No | English |
| 231 | Clumsy | `649ed7da50e06d85dfb0e2a5` | male | — | — | offline | — | 2023-06-30 | No | English, Hindi |
| 232 | Rishabh | `5bc270252d705a684044a11e` | male | 30 | — | offline | 4.0 (78) | 2023-06-30 | No | English, Hindi |
| 233 | Iratherneverbeback | `649474df68affb8732c7d23d` | female | 27 | India | offline | — | 2023-06-25 | No | Kannada, English, Hindi |
| 234 | الحزین😭 | `62cea17aa389bb652e210eb9` | male | 29 | United States | offline | 3.8 (144) | 2023-06-19 | No | Arabic, Persian (Farsi), English, Russian |
| 235 | Dead Outside | `647ec0ae50e06d37640d0a67` | female | 98 | India | offline | — | 2023-06-10 | No | Hindi, English |
| 236 | Dead Inside | `608a9d295c002c5c7dad15f1` | female | 25 | India | offline | — | 2023-06-03 | No | Hindi, Sanskrit (Saṁskṛta), English, Urdu |
| 237 | Eden Not Garden 🦭 | `646b68a0117b5ab18f1795ff` | female | 28 | India | offline | 5.0 (13) | 2023-06-03 | No | Hindi, English |
| 238 | Idk( manipulatively ) | `6474aeff50e06d51d83bc8af` | female | 27 | India | offline | — | 2023-06-01 | No | Kannada, English, Hindi |
| 239 | John☀️ | `63be7fb99f239bb2cfed129f` | male | — | India | offline | — | 2023-05-29 | No | English, Hindi |
| 240 | Aloo Paratha | `5efb948507919a33ba070a46` | male | 27 | India | offline | 5.0 (522) | 2023-05-19 | No | Hindi, English |
| 241 | Gloomy Sunday | `644251169f239b3673a4e88e` | female | — | — | offline | — | 2023-05-19 | No | Hindi, English |
| 242 | Irathertakeanap | `6446d3bb117b5af599457c2a` | female | 27 | India | offline | — | 2023-04-25 | No | Kannada, English, Hindi |
| 243 | Idk( manipulatively ) | `642343ff128a2c617efeecdd` | female | 27 | India | offline | — | 2023-04-14 | No | Kannada, English, Hindi |
| 244 | K.REDDY | `6416d8f850e06dfcb399532b` | male | 28 | Canada | offline | — | 2023-04-14 | No | English, Telugu, Hindi, Amharic |
| 245 | BaDMaN❣️🙇 | `63f645a8117b5aea9fae7bb5` | male | — | — | offline | 4.3 (32) | 2023-04-14 | No | English, Hindi |
| 246 | Myth | `643175a9ac6e8256a82f512f` | male | — | India | offline | — | 2023-04-09 | No | Hindi, English |
| 247 | OPTIMUS PRIME | `601dd50333bd2e65851637f0` | male | — | — | offline | 4.1 (518) | 2023-04-08 | No | English |
| 248 | Leo | `5e598f0f33bd2e68c93d4d9b` | male | — | — | offline | 3.8 (927) | 2023-04-08 | No | English, Hindi |
| 249 | Desi Bull 🐂 💦 | `642fd711128a2cbe0a385378` | male | — | — | offline | — | 2023-04-08 | No | English, Hindi |
| 250 | HopelessRomantic | `633c885250e06d26f1e6140c` | male | 30 | United Kingdom | offline | 4.8 (71) | 2023-04-07 | No | English, Hindi, Kannada |
| 251 | clumsy | `6426bbf0117b5a88c4cde8e7` | male | 28 | India | offline | — | 2023-04-06 | No | Hindi, English |
| 252 | Yrone Bhai | `63a81aff9f239b43814d8ed3` | male | 28 | India | offline | — | 2023-03-30 | No | Hindi, Sanskrit (Saṁskṛta), English, Urdu |
| 253 | ria | `635eb46aac6e82b7b221f9fb` | female | — | India | offline | — | 2023-03-27 | No | English, Hindi |
| 254 | TheLazyBlogger | `631751daac6e8240c4237003` | male | 29 | — | offline | — | 2023-03-24 | No | Malayalam, English |
| 255 | Summertime Sadness | `63fdb8f16cb516509e1761c2` | female | — | India | offline | 5.0 (16) | 2023-03-23 | No | English, Hindi |
| 256 | BoSonic Vibes | `63e2b3ea128a2cd63a09822c` | male | 29 | India | offline | — | 2023-03-21 | No | Hindi, English |
| 257 | 🕊️Broke🕊️ | `6391e84b6cb5163f42ac0206` | female | — | — | offline | 5.0 (19) | 2023-03-21 | No | English, Finnish |
| 258 | Dirty Sam 😈💦 | `63f31eaeac6e82029d0b7eaf` | male | — | — | offline | — | 2023-02-21 | No | English, Hindi |
| 259 | 🖤❤️‍🔥🖤Aliah🖤❤️‍🔥🖤 | `5f9471f807919a6a25946c74` | female | — | — | offline | — | 2023-02-07 | No | English |
| 260 | Maggi@3am | `63be87d9117b5a320c716c57` | female | 28 | India | offline | — | 2023-01-21 | No | English, Hindi |
| 261 | Gandi Bate Voice Call | `603d7bf433bd2e1a94295077` | male | — | India | offline | 3.6 (486) | 2022-12-20 | No | English, Telugu, Hindi, Kannada, Marathi (Marāṭhī) |
| 262 | made up Knot | `6370cc0c9f239b6c02d5806b` | female | — | — | offline | 5.0 (27) | 2022-12-19 | No | English, Telugu, Hindi |
| 263 | myth | `639499c950e06dee112930ce` | male | — | — | offline | — | 2022-12-15 | No | English, Hindi |
| 264 | Boredd | `639437a3128a2c657b0e4c05` | male | 29 | India | offline | 3.1 (54) | 2022-12-11 | No | English |
| 265 | Tom HoeLand | `63923c806cb5167a66e0679f` | male | — | India | offline | — | 2022-12-09 | No | Hindi, English |
| 266 | double take | `636f25d150e06d8e412a7a98` | female | — | — | offline | — | 2022-11-29 | No | English, Hindi |
| 267 | Miss Anna M | `636edfdb117b5a9a28e0bfac` | female | — | Malaysia | offline | — | 2022-11-19 | No | English, Malay |
| 268 | Samrat | `635832c5128a2caaaee63ec6` | male | — | India | offline | — | 2022-11-16 | No | Hindi, English |
| 269 | Mike | `5a47521ca389bb7383ac200f` | male | — | — | offline | 3.9 (886) | 2022-11-14 | No | English |
| 270 | yroneUwU | `633abd18128a2cee27071f05` | male | — | — | offline | — | 2022-11-14 | No | English, Spanish, Hindi |
| 271 | Raj💕✨ | `6370c4699f239b6bbdadf7fc` | male | — | — | offline | — | 2022-11-14 | No | English, Hindi |
| 272 | Lisa | `62fa93b1117b5a8bac89a29d` | female | — | India | offline | 4.5 (71) | 2022-11-07 | No | English |
| 273 | Romantic Boy | `6360ac7450e06d314e5dd715` | male | — | India | offline | 4.4 (16) | 2022-11-03 | No | English, Hindi |
| 274 | Maze Dene Wala | `6333fd4e128a2ca37bf84c04` | male | 33 | India | offline | — | 2022-11-03 | No | Hindi, English |
| 275 | Do Bacho Ka Bap | `63591c6850e06d60e94651d8` | male | — | India | offline | — | 2022-11-02 | No | Hindi, English |
| 276 | Homework slave For Girls | `632a7fda117b5ad40d74dd14` | male | — | — | offline | — | 2022-10-20 | No | English, Telugu, Hindi |
| 277 | Chris | `613d33a007919a1ba33e9ed8` | male | 40 | United States | offline | 4.2 (259) | 2022-10-19 | No | English |
| 278 | Marco | `6292b842a614378afe4e54d7` | male | — | — | offline | 3.8 (1710) | 2022-10-19 | No | English, German |
| 279 | M.Z | `616031ad5c002c53041017c1` | male | — | — | offline | 4.2 (286) | 2022-10-19 | No | Hindi, English |
| 280 | Samose Chhole 😋😋 | `63273965128a2c3c78dd68e8` | female | 28 | — | offline | — | 2022-10-19 | No | English, Hindi |
| 281 | Bye | `630b9be2117b5afaa4ac3c26` | male | — | — | offline | 4.5 (47) | 2022-10-18 | No | English, Zulu, Hindi, Malayalam, Tamil |
| 282 | Taha Seifi | `5e40262707919a13f87ae761` | male | — | — | offline | 4.8 (78) | 2022-10-17 | No | Persian (Farsi), English |
| 283 | BㅇBㅁ | `63494eb6128a2c799b3b12eb` | female | 30 | India | offline | — | 2022-10-17 | No | Hindi, English |
| 284 | Thomas | `622a4287a61437a2c6a5c553` | male | — | — | offline | — | 2022-10-17 | No | Hindi, English, Spanish |
| 285 | 🕊ZooZoe🕊 | `632fa5c86cb516b541f2c947` | female | — | — | offline | — | 2022-10-13 | No | Filipino, English |
| 286 | Jyoti Sharma | `6348327d117b5a6f45c16e3d` | female | — | India | offline | — | 2022-10-13 | No | English, Hindi |
| 287 | Shannan Ogden | `62bd4668537b7dfeb222a2f4` | female | 19 | United Kingdom | offline | — | 2022-09-27 | No | English, French, Chinese, German, Japanese, Spanish, Italian |
| 288 | Bangalore Domdad | `6328aa34128a2c3cd340dfc2` | male | — | — | offline | — | 2022-09-19 | No | English, Hindi |
| 289 | Pratham S | `63108656ac6e8293aaa962ba` | male | — | India | offline | 4.8 (14) | 2022-09-03 | No | English, Hindi |
| 290 | Tyson | `6311d5d2ac6e829742ae6165` | male | — | — | offline | — | 2022-09-02 | No | Malayalam, Hindi, English, Tamil |
| 291 | Desperate Men🥰 | `630cdc4750e06dad0942c0cc` | male | — | — | offline | 3.3 (62) | 2022-09-01 | No | English, Hindi |
| 292 | Assmita | `5f4566ff5c002c0e012c1291` | female | — | India | offline | 4.6 (131) | 2022-08-31 | No | English, Hindi |
| 293 | Wasolksa | `630f68f39f239bd664495738` | female | — | — | offline | — | 2022-08-31 | No | English |
| 294 | Mumbai Ka Launda | `62faa50d117b5a8c70d0bd2f` | male | 35 | India | offline | — | 2022-08-28 | No | Hindi, English |
| 295 | Xxxtentasian | `623c5192537b7dc7339197d0` | male | 96 | India | offline | — | 2022-08-28 | No | English, Hindi |
| 296 | Tyson | `62f7f8c9ac6e829b3365b5f0` | male | — | — | offline | 4.2 (27) | 2022-08-28 | No | Malayalam, Hindi, English, Tamil |
| 297 | Kamina Ehsaas | `62ef278e128a2c9c370dd6a1` | male | — | — | offline | — | 2022-08-20 | No | English, Hindi |
| 298 | ❤️PAUL WALKER 💙 | `629a5ea32d705ac33900f32d` | male | — | — | offline | 4.3 (144) | 2022-08-18 | No | English, Hindi |
| 299 | Nill | `62fa8b1dac6e829b663e781e` | male | — | India | offline | — | 2022-08-18 | No | Hindi, English |
| 300 | Nill | `62fa8af9ac6e829b1fb11112` | male | — | India | offline | — | 2022-08-15 | No | Hindi, English |
| 301 | Dallisa | `62fa8b1650e06d807ebdd77a` | female | — | — | offline | — | 2022-08-15 | No | English |
| 302 | Mizu The Disappointment | `62d101b9a389bb4578af1c7e` | female | — | — | offline | 4.3 (14) | 2022-08-15 | No | English, Hindi |
| 303 | Felicia Edwards | `62f6c50a6cb516180166cb01` | female | — | — | offline | — | 2022-08-15 | No | English |
| 304 | Abc | `62e5860d50e06d9f4824b70c` | male | — | — | offline | — | 2022-08-10 | No | English, Hindi |
| 305 | Jonny | `62f40106ac6e823519b1d7cf` | male | — | — | offline | — | 2022-08-10 | No | Malayalam, Hindi, English, Tamil |
| 306 | Suraj | `62f2a815ac6e823514b1cf62` | male | — | India | offline | — | 2022-08-09 | No | Hindi |
| 307 | Anonymous | `62e2c9c19f239b74e331a40f` | male | — | — | offline | 4.2 (80) | 2022-07-30 | No | Hindi, Panjabi, Punjabi, English |
| 308 | John☀️ | `62e1845350e06d3d2d8e66dd` | male | — | India | offline | — | 2022-07-28 | No | Hindi, English |
| 309 | Víktór Rásputin | `61c020dd07919a719367c1db` | male | — | — | offline | — | 2022-07-27 | No | Hindi, English, Spanish, Urdu |
| 310 | Troyeeka Chaudhuri | `62c2049ea389bb6ab354e64e` | female | — | India | offline | 3.6 (110) | 2022-07-23 | No | English, Hindi |
| 311 | Ricky | `62b0303d537b7d0ad97d88e5` | male | — | Croatia | offline | 4.0 (228) | 2022-07-14 | No | English, Panjabi, Punjabi, Chinese, Pashto, Pushto, Urdu |
| 312 | Milk Lover | `62cfda122d705a0be37d5e56` | male | — | India | offline | — | 2022-07-14 | No | Hindi, English, Panjabi, Punjabi, Urdu |
| 313 | Karthik | `62cfc7e1a389bb4754bc6633` | male | — | — | offline | — | 2022-07-14 | No | Malayalam, Hindi, English, Tamil |
| 314 | Nill | `62cc05f3a389bbfc97f8cb1c` | male | — | India | offline | — | 2022-07-14 | No | Hindi, English |
| 315 | Nikhil🌝 | `62cc2729a389bbff97e9eec1` | male | 26 | — | offline | — | 2022-07-13 | No | Hindi, English |
| 316 | David | `625eda932d705ac09f6fc30e` | male | — | — | offline | 4.6 (84) | 2022-07-13 | No | English, Malayalam, Hindi |
| 317 | Hard & Wild | `629b1c24537b7d87a1310c1a` | male | — | India | offline | 3.7 (962) | 2022-07-13 | No | English, Hindi |
| 318 | YOUR PET 🐕 | `62a6bf988bd667d690672c06` | male | 31 | India | offline | 4.6 (58) | 2022-07-12 | No | Hindi, English |
| 319 | Amrr Kareem | `62ccdcaaa389bbfd71336d8d` | male | — | — | offline | — | 2022-07-12 | No | English, Russian, Vietnamese, Albanian, Nepali, Filipino, Thai, Indonesian |
| 320 | KI R AN | `6082cf8c33bd2e66f6a15fb1` | male | 30 | — | offline | 4.3 (49) | 2022-07-12 | No | Malayalam, Telugu, Hindi, English, Tamil |
| 321 | Future ... | `5d8dd11d5c002c748471989b` | male | — | — | offline | 5.0 (331) | 2022-07-12 | No | Malayalam, Bengali, Bangla, Hindi, English, Tamil |
| 322 | Kartik | `62cb5a84537b7d77876e6b71` | male | — | — | offline | — | 2022-07-11 | No | Malayalam, Hindi, English, Tamil |
| 323 | 👉 $@~d¥ 🤝 | `5995b531efa50b1c9f283eab` | male | — | India | offline | 5.0 (2882) | 2022-07-10 | No | Telugu, English, Hindi, Bengali, Bangla, Oriya |
| 324 | Manni | `62336fc8a614376b6e2a588e` | male | — | India | offline | 3.9 (81) | 2022-07-10 | No | Hindi, English |
| 325 | Riya | `61fffd6ca8e8c535e124fb24` | female | — | — | offline | 4.5 (29) | 2022-07-09 | No | English, Gujarati, German, Kashmiri, Hindi, Marathi (Marāṭhī) |
| 326 | Paracetamol 500 MG.😍😘 | `6089a6135c002c190cf959ca` | male | — | India | offline | 4.2 (58) | 2022-07-09 | No | Hindi |
| 327 | Stalker🐎🥂🇧🇪 | `6271ba1f2d705a28d6d20e25` | male | — | — | offline | 3.4 (40) | 2022-07-09 | No | English |
| 328 | Sleepy | `62c3699fa614374302119df8` | male | 32 | — | offline | — | 2022-07-09 | No | English, Hindi |
| 329 | PRATIK In Pune | `62341f4aa614376b95f5d5c0` | male | — | India | offline | 4.4 (746) | 2022-07-09 | No | English, Hindi, Marathi (Marāṭhī) |
| 330 | 🥝Aaryan TheYodha🏹 Wakie Viber🍓 | `5f2991ac07919a4203e1adac` | male | — | — | offline | 4.4 (51) | 2022-07-09 | No | Hindi, English |
| 331 | Rahul Kumar | `614d094133bd2e33a76aa8b3` | male | — | India | offline | 3.9 (104) | 2022-07-09 | No | Hindi, English |
| 332 | Zalim Mard 🇵🇰 | `62c963a4a389bb4bed8cc5bf` | male | — | — | offline | 3.8 (26) | 2022-07-09 | No | English, Hindi |
| 333 | Night Rider | `62bf05562d705a50fbdcdbf4` | male | — | — | offline | 4.3 (252) | 2022-07-08 | No | English, Urdu |
| 334 | Naughty Married Man | `62c57fac2d705a094c916179` | male | — | — | offline | — | 2022-07-08 | No | English, Hindi |
| 335 | GandalfTheWhite | `5dbdeb756d0ef356d2d4b668` | male | — | United States | offline | 4.6 (408) | 2022-07-08 | No | English, Hindi |
| 336 | Aashik | `62894d6f8bd6678d8c0aff9d` | male | 31 | India | offline | 3.9 (158) | 2022-07-08 | No | English, Hindi |
| 337 | Ashok | `5fcb0d1f33bd2e32d7534b36` | male | — | — | offline | 4.3 (33) | 2022-07-08 | No | Hindi, Afar, Arabic, Dutch, English |
| 338 | Honey Rawlani | `6283a8a02d705aa55db94af2` | male | — | India | offline | 4.7 (45) | 2022-07-08 | No | Hindi, English |
| 339 | Kabeer... | `62552126a389bb629066e18c` | male | 30 | India | offline | 4.5 (66) | 2022-07-08 | No | Hindi, Panjabi, Punjabi, English |
| 340 | Anonymous | `5f1b5189a8e8c552f3aa0b37` | male | — | India | offline | 4.4 (119) | 2022-07-07 | No | English, Hindi |
| 341 | Daddy | `62ae245da61437985d8cff4f` | male | — | — | offline | 4.3 (114) | 2022-07-07 | No | English, Hindi |
| 342 | Athena | `62984d36537b7d1417bcb987` | female | — | — | offline | — | 2022-07-07 | No | English, Hindi |
| 343 | √Wakie∆§=§∆Donar√ | `605236d207919a52593e1705` | male | — | India | offline | 4.3 (384) | 2022-07-07 | No | English, Hindi |
| 344 | mamamia | `62c70f982d705adc7694d6e6` | female | — | India | offline | 5.0 (12) | 2022-07-07 | No | English |
| 345 | 🇸🇩MHAMED 🇸🇩 | `629479e7537b7d1d6dd6ad12` | male | — | — | offline | 4.4 (130) | 2022-07-06 | No | English, Arabic |
| 346 | Pahadi | `5aeb6d74537b7d1f55a96afb` | male | — | — | offline | 5.0 (355) | 2022-07-06 | No | English |
| 347 | Striker Man | `5eb169455c002c1d3d419ccf` | male | — | — | offline | — | 2022-07-06 | No | Hindi, English, Yoruba, Urdu, Panjabi, Punjabi, Sanskrit (Saṁskṛta), Nuosu, Uyghur, Shona, Volapük |
| 348 | Kush Singh | `617397be5c002c10744a8d52` | male | — | India | offline | — | 2022-07-06 | No | Hindi, English |
| 349 | DADDY 🤤 | `62b57d6a8bd667db5aefac7a` | male | 29 | India | offline | — | 2022-07-06 | No | Bengali, Bangla, English, Hindi |
| 350 | Lover🔥 | `62520066a61437b5ce5d35fb` | male | — | — | offline | — | 2022-07-06 | No | English, Hindi |
| 351 | Vyshak | `62bd41aa2d705afcfec70854` | male | — | — | offline | 4.7 (22) | 2022-07-06 | No | Malayalam, Hindi, English, Tamil |
| 352 | Satoru Gojo | `628e2cb28bd6671694150020` | male | — | — | offline | 4.6 (64) | 2022-07-05 | No | Japanese, Armenian, Tahitian, Malayalam, English, Zulu, Arabic, Tamil |
| 353 | Fun Gai | `62c0957ca614370eb49c2094` | male | — | — | offline | 4.2 (39) | 2022-07-05 | No | English, Kashmiri, Hindi, Urdu |
| 354 | Kay | `5dffd1c107919a7924913797` | female | — | India | offline | 5.0 (212) | 2022-07-05 | No | English |
| 355 | 🤗❤️💕💞🤗 | `62c44b80a389bb84e2180a75` | male | — | — | offline | — | 2022-07-05 | No | English, Hindi, Gujarati, Marathi (Marāṭhī) |
| 356 | Wandering Ghost | `61d03b5c5c002c76bbf16725` | male | — | — | offline | — | 2022-07-05 | No | English |
| 357 | Rayan | `57f5d37231d9d66d3f4babcf` | male | — | Saudi Arabia | offline | 5.0 (323) | 2022-07-05 | No | Arabic, English |
| 358 | Jo Saabko Chahiya | `62aacd63537b7d97af64ace6` | male | 29 | — | offline | — | 2022-07-05 | No | English, Hindi |
| 359 | Ɗá𝖗ƙ࿈ | `61eee5d107919a358929db43` | female | — | — | offline | — | 2022-07-05 | No | English, Arabic, Bengali, Bangla |
| 360 | Yrone Likes Sugar | `6198ec845c002c237c7a9323` | male | — | — | offline | — | 2022-07-04 | No | English, Hindi |
| 361 | 𝐁𝐑𝐎𝐊𝐄𝐍 💔 | `62b9c0a4537b7dd70062a13d` | male | — | India | offline | 4.7 (39) | 2022-07-02 | No | Hindi, English |
| 362 | Uncle 40+ | `6033dd906d0ef351378e1cc8` | male | — | — | offline | 4.2 (764) | 2022-07-02 | No | Hindi, English |
| 363 | CtrlAltDelicious | `62b5eb308bd667d9fbc5a9bb` | male | — | — | offline | — | 2022-07-02 | No | English, Hindi |
| 364 | Injured Soul | `62bdcd56a6143734497f147b` | male | — | India | offline | 4.7 (114) | 2022-07-02 | No | English, Hindi |
| 365 | Roger That | `58ea89ba155f6f013e1da251` | male | — | — | offline | 4.4 (260) | 2022-07-02 | No | English, Hindi |
| 366 | Janak | `62910cc78bd6678dabfec1f8` | male | — | — | offline | — | 2022-07-02 | No | English |
| 367 | Rogue | `62bf4e4b2d705afb3b695b46` | male | — | India | offline | — | 2022-07-01 | No | Hindi, English |
| 368 | अकेला मर्द | `6159518933bd2e3a3d599119` | male | 38 | — | offline | 3.3 (49) | 2022-07-01 | No | Hindi, English |
| 369 | Waiting For My Dream Girl | `62204a2f2d705a16fed2cfc7` | male | — | — | offline | — | 2022-06-30 | No | English |
| 370 | Dad Bod | `62a9acc32d705a464fe87322` | male | — | — | offline | — | 2022-06-29 | No | English |
| 371 | कामुक पुरुष | `62bbf1cb8bd667597e4ae153` | male | — | India | offline | — | 2022-06-29 | No | Hindi, English |
| 372 | Master 😈 | `60630a0d5c002c5390039c51` | male | — | — | offline | 4.5 (1392) | 2022-06-29 | No | Hindi, English |
| 373 | Max | `62baf4012d705a2a62986ad8` | male | — | — | offline | — | 2022-06-29 | No | English |
| 374 | My🇱🇷Sweet Homelander💙Love | `629ad002537b7d881c264010` | female | 25 | — | offline | — | 2022-06-28 | No | English |
| 375 | Dahsahha | `62b5de368bd667daa0a442e1` | female | — | — | offline | — | 2022-06-24 | No | English |
| 376 | Butfirstchai ☕ | `62b46540537b7d67b8380e58` | female | — | — | offline | — | 2022-06-24 | No | Hindi, English |
| 377 | Kaizoku | `62b358f58bd6677ba3610ce1` | male | — | India | offline | — | 2022-06-22 | No | English, Telugu, Hindi |
| 378 | Maddy | `593d19d5d753c77a5a8aafed` | male | — | — | offline | 4.1 (154) | 2022-06-19 | No | English, Hindi |
| 379 | Gonzalez Gregory | `62ad06738bd6676a801b6507` | male | — | — | offline | — | 2022-06-19 | No | English |
| 380 | Awaraa🔥🔥 | `62ab92e3a389bbb0dba66489` | male | 34 | — | offline | — | 2022-06-18 | No | Hindi, English |
| 381 | Palmist | `5eb421276d0ef37667d7c7e0` | male | 31 | India | offline | 4.6 (237) | 2022-06-18 | No | Hindi, English |
| 382 | Successful Tpcerie | `62a32bd3537b7d3b5bd9301c` | male | — | Nigeria | offline | — | 2022-06-18 | No | English |
| 383 | Steven Clint | `629bc0702d705ac4977f453b` | male | 29 | United States | offline | — | 2022-06-18 | No | English |
| 384 | Need A Strict Girl | `62a954fb537b7de61ee5f884` | male | 33 | India | offline | — | 2022-06-16 | No | English, Hindi |
| 385 | I_Love_Cow_Meat | `62a1b1df537b7dc57adfbd4d` | male | — | — | offline | — | 2022-06-15 | No | English, Hindi, Urdu |
| 386 | Python | `62963e8c537b7d14fdb65b92` | male | — | India | offline | — | 2022-06-13 | No | English, Hindi |
| 387 | Master Tubba Tor | `62a39275537b7d374995bea8` | male | 31 | — | offline | — | 2022-06-10 | No | English, Hindi, Filipino, Urdu |
| 388 | ImAManIdiot นิรันดร์ ❤ ลาซูลี่ | `623c1b07a389bbfc2ccc2c08` | male | 35 | France | offline | — | 2022-06-10 | No | French, English, Thai, Spanish |
| 389 | Ritik wadhwa | `615742cd6d0ef305c96de693` | male | 28 | India | offline | 4.2 (218) | 2022-06-10 | No | Hindi, English |
| 390 | Deadshot | `60b7cd6e33bd2e0c19050542` | male | 30 | — | offline | 4.2 (46) | 2022-06-10 | No | English, Hindi, Arabic |
| 391 | 💔 Broken Heart 💔 | `62a14f02a389bb4b0f5458f7` | male | — | — | offline | — | 2022-06-10 | No | English, Hindi |
| 392 | Sean Smith | `61928796a8e8c55554564710` | male | — | United States | offline | 4.2 (22) | 2022-06-08 | No | English |
| 393 | red | `629db3b5a614372f7aca5cac` | female | — | — | offline | — | 2022-06-08 | No | English, Hindi |
| 394 | Karthik | `62835556a389bb9be0c2830f` | male | — | — | offline | 2.4 (74) | 2022-06-04 | No | Malayalam, Hindi, English, Tamil |
| 395 | Justin | `6290aa94a389bbe007cfd646` | male | — | — | offline | 3.1 (26) | 2022-06-04 | No | Malayalam, Hindi, English, Tamil |
| 396 | Garry | `61e38ed25c002c7dc1173b4b` | male | — | — | offline | 4.8 (298) | 2022-06-04 | No | English, Hindi |
| 397 | Putra Sultan | `629af223a614372f0e98335e` | male | — | Indonesia | offline | — | 2022-06-04 | No | Indonesian, English |
| 398 | Milad | `62991a4a537b7d0ba53ddfad` | male | 29 | United States | offline | — | 2022-06-02 | No | English |
| 399 | Abhinav Sharma | `6298fe8ba389bbdb71980409` | male | — | — | offline | — | 2022-06-02 | No | Hindi, English, Panjabi, Punjabi |
| 400 | Kaashi | `6298d20d537b7d0bfe905df8` | female | — | — | offline | — | 2022-06-02 | No | English, Hindi |
| 401 | truce | `62950d7e2d705afac260c322` | female | — | India | offline | — | 2022-06-02 | No | English, Hindi |
| 402 | Lonely | `6291152e537b7d19fcb223b8` | male | — | — | offline | — | 2022-06-02 | No | English, Hindi |
| 403 | ❤️💗 R A M💗❤️ | `620db9d5a61437185eef39f1` | male | 29 | India | offline | — | 2022-06-02 | No | English, Hindi, Gujarati, Panjabi, Punjabi, Kurdish, Persian (Farsi) |
| 404 | Romantic Boy💋❤️ | `625deb93a6143759575af278` | male | — | India | offline | — | 2022-06-02 | No | English, Hindi |
| 405 | Nill | `6278a828a389bbc666b5b61e` | male | — | India | offline | — | 2022-05-31 | No | Hindi, English |
| 406 | CtrlAltDelicious | `628e827e537b7df67f41b9f7` | male | — | — | offline | — | 2022-05-29 | No | English, Hindi |
| 407 | Kunal | `62856450a389bb9af26985fe` | male | — | — | offline | 4.4 (73) | 2022-05-28 | No | English, Hindi |
| 408 | Karthik | `62405bc6a614370b5e2b328e` | male | — | — | offline | 3.8 (62) | 2022-05-27 | No | Malayalam, Hindi, English, Tamil |
| 409 | RISHI 💕 | `612a8903a8e8c5203a6eb20d` | male | — | India | offline | 4.4 (31) | 2022-05-27 | No | English, Telugu, Hindi |
| 410 | Energy_is_life😁 | `5c4424f02d705a31b881f93a` | male | 30 | — | offline | 4.3 (29) | 2022-05-27 | No | English, Hindi, Kannada |
| 411 | kishan | `628f3214537b7df4e5d31edd` | male | — | — | offline | — | 2022-05-27 | No | English, Hindi |
| 412 | Paradox | `58261e2b155f6f3c65cbfa66` | male | — | India | offline | — | 2022-05-26 | No | Hindi, English |
| 413 | ロベルト | `604978066d0ef32d7e3a92e2` | male | — | United States | offline | 4.7 (68) | 2022-05-26 | No | English |
| 414 | Aryan Punjabi | `610ccd9707919a5e6c81d122` | male | — | India | offline | 5.0 (1531) | 2022-05-26 | No | Hindi, Panjabi, Punjabi, English, Urdu, Czech, French, German, Italian, Kashmiri, Portuguese |
| 415 | Aditya | `611826ec5c002c569d038a7e` | male | — | India | offline | 4.8 (332) | 2022-05-26 | No | English, Hindi |
| 416 | ✨Everlasting✨ | `618d67c607919a4063662932` | male | — | India | offline | 4.2 (46) | 2022-05-26 | No | English |
| 417 | Anselam Efficiency David | `5eb420376d0ef3774dd797fd` | male | — | Ghana | offline | 4.7 (1123) | 2022-05-26 | No | English, Igbo |
| 418 | Make Me 🥜 | `622a5b6da61437a10fef0e9b` | male | — | United States | offline | 4.4 (821) | 2022-05-26 | No | English |
| 419 | Sky | `6228f9948bd667d4766cd15a` | male | — | — | offline | 4.6 (75) | 2022-05-26 | No | English |
| 420 | Nameismk | `5a1afc9ba389bb14fba57577` | male | — | — | offline | 4.3 (148) | 2022-05-26 | No | English, Hindi |
| 421 | Cuckoldbf | `628d161aa389bbf8a7eccff8` | male | — | — | offline | — | 2022-05-25 | No | English |
| 422 | 🥀 Z E I S H A🌹 | `58b309fd31d9d616c669030b` | female | — | United States | offline | 5.0 (2314) | 2022-05-25 | No | English, Hindi |
| 423 | Manny | `5870530131d9d61c9d432b37` | male | — | United States | offline | 4.9 (819) | 2022-05-25 | No | English, French, Korean, Japanese, Spanish |
| 424 | Varun R | `62660f1d2d705acd49fdf40f` | male | — | India | offline | — | 2022-05-25 | No | English |
| 425 | Rooh | `5aef097d2d705a3bed127e2c` | female | — | — | offline | 4.7 (85) | 2022-05-25 | No | English |
| 426 | Bluebird | `628b7ed02d705a5c494197cf` | female | 31 | India | offline | — | 2022-05-25 | No | English, Hindi, Urdu |
| 427 | SANJAY | `61aba38333bd2e2f77ae7533` | male | — | — | offline | 4.8 (94) | 2022-05-25 | No | English, Hindi |
| 428 | Professional Measurebator | `625ccb9d8bd66768f3a32d47` | male | — | — | offline | — | 2022-05-25 | No | English, Arabic |
| 429 | Gifted | `59d82c7b537b7d66749e2275` | male | 29 | United States | offline | 4.8 (3157) | 2022-05-25 | No | English |
| 430 | Alex M | `62219a02a614370564748d79` | male | — | United States | offline | 5.0 (36) | 2022-05-25 | No | Korean, English |
| 431 | :) | `628dc1fb8bd66715a92569a1` | male | — | — | offline | — | 2022-05-25 | No | English |
| 432 | Stanziee | `6223c3bca614379b45ef02f1` | male | — | — | offline | 4.7 (37) | 2022-05-25 | No | English |
| 433 | Tdjdndn | `628c5c0c2d705ac4de48d8b2` | male | — | United States | offline | — | 2022-05-25 | No | English |
| 434 | RAHUL SHINDE | `582853cc155f6f2b66529652` | male | 39 | India | offline | 4.2 (353) | 2022-05-25 | No | Hindi, Marathi (Marāṭhī), English |
| 435 | Akshay | `60f86a45a8e8c510abbed6ab` | male | 30 | — | offline | 4.4 (165) | 2022-05-24 | No | English, Hindi |
| 436 | Ayaan | `58eebb40f6c82c6121a3aec3` | male | — | Germany | offline | 3.4 (186) | 2022-05-24 | No | Urdu, Hindi, English |
| 437 | Hiraeth | `627aa5272d705a6a714cd98b` | male | — | India | offline | — | 2022-05-24 | No | Hindi, English |
| 438 | David | `60b9cb8f07919a3c6fb12f4c` | male | — | — | offline | 4.7 (61) | 2022-05-24 | No | English, Hindi, Malayalam |
| 439 | Hoaxer.💜👀 | `628c56efa614377de4f1ce74` | male | — | — | offline | — | 2022-05-24 | No | English, Hindi |
| 440 | Max | `616ee12133bd2e1f9905a4ba` | male | — | — | offline | 4.0 (31) | 2022-05-24 | No | English, Hindi |
| 441 | Dark_Choco🍫 | `6238b1002d705ad8905a8e22` | female | 24 | Nigeria | offline | — | 2022-05-24 | No | English, Korean |
| 442 | ❤Rik❤ sharma ❤ | `626007a08bd66765c39035ce` | male | — | India | offline | — | 2022-05-24 | No | Hindi, English |
| 443 | Jenish Sojitra | `61e7083333bd2e08ebcb41a4` | male | — | — | offline | — | 2022-05-24 | No | English, Hindi |
| 444 | dr engineer | `6244321c2d705a020986b021` | male | — | India | offline | — | 2022-05-21 | No | English |
| 445 | Rol | `627c62332d705a2cb5af15a2` | male | — | — | offline | — | 2022-05-14 | No | French, English |
| 446 | Goofy | `5941989fdb13fa7511798d95` | male | — | — | offline | 3.5 (1466) | 2022-05-07 | No | English, Urdu, Arabic, Czech, Italian |
| 447 | ❤️🥰hazim | `5ee254065c002c2a3aacb3b8` | male | 30 | Iraq | offline | — | 2022-05-07 | No | Arabic, English |
| 448 | Ash | `62752a732d705a6e1cb9605e` | male | — | India | offline | — | 2022-05-06 | No | Hindi, English |
| 449 | Ayushayush | `5b4c6500537b7d2546213745` | male | — | India | offline | 4.6 (564) | 2022-05-06 | No | Hindi, English |
| 450 | Thankyou🔥Next? | `62705fce8bd66795cca8be92` | male | — | India | offline | — | 2022-05-05 | No | Hindi, English |
| 451 | Ben | `6272969ea61437af9176fee9` | male | — | United Kingdom | offline | — | 2022-05-05 | No | English |
| 452 | Humza Khan | `623217d5a389bb94e469f0f7` | male | — | India | offline | 4.8 (44) | 2022-05-04 | No | Hindi, English |
| 453 | Sifou | `608e646f33bd2e2348cc5fd3` | male | 32 | — | offline | 4.4 (37) | 2022-05-04 | No | Arabic, French, English |
| 454 | No Josh | `6237bda8a61437997487c470` | male | — | — | offline | 4.6 (345) | 2022-05-04 | No | English, Hindi |
| 455 | 𝑨𝒏𝒂𝒎𝒊𝒌𝒂 | `62517497537b7d3b581c9d07` | female | — | India | offline | 5.0 (489) | 2022-05-04 | No | English, Hindi, German |
| 456 | blue | `62701726a61437a31cba4b0f` | female | — | — | offline | — | 2022-05-02 | No | English, Malayalam, Tamil |
| 457 | Smart Willing | `626d03fe8bd667d6e8c034cf` | male | — | — | offline | — | 2022-05-01 | No | English, Hausa |
| 458 | flamgirlant🏳️‍🌈 | `626c1faf537b7d49dcaa6381` | female | — | — | offline | — | 2022-05-01 | No | English |
| 459 | Michael Owen | `626bc7f12d705a7f97c79bec` | male | — | — | offline | — | 2022-05-01 | No | English |
| 460 | Hakeem Bababob | `5e4ad0f233bd2e074f3e011f` | male | — | India | offline | — | 2022-04-29 | No | Telugu, Hindi, English |
| 461 | Minhaj Ahmed | `5dc6efb06d0ef33992f1e33b` | male | 33 | India | offline | — | 2022-04-29 | No | English, Hindi |
| 462 | Raj💕 | `6262aa97a6143750617dbb1a` | male | — | India | offline | 3.9 (56) | 2022-04-29 | No | English, Hindi |
| 463 | Sarim | `5e6dfa045c002c38719f09e5` | male | — | — | offline | 4.7 (617) | 2022-04-28 | No | Urdu, Hindi, Panjabi, Punjabi, English |
| 464 | Rajveer | `62547181a6143765b3c6173f` | male | 31 | India | offline | 4.6 (17) | 2022-04-28 | No | Panjabi, Punjabi, Hindi, English |
| 465 | Jabob Paul | `61c4b92ba8e8c56020602fb0` | male | — | India | offline | — | 2022-04-26 | No | English, Malayalam, Kannada, Filipino, Hindi, Fijian, Telugu, Indonesian, Tamil |
| 466 | Momento morì | `5c5e37de5c002c43baaa55a0` | male | — | — | offline | — | 2022-04-22 | No | English |
| 467 | Dominant Girl? | `625cd35d537b7dc5670bfd2e` | male | 33 | India | offline | — | 2022-04-22 | No | English, Hindi |
| 468 | Rakesh Rao | `609a020307919a44dfa3e012` | male | — | — | offline | 4.7 (207) | 2022-04-22 | No | Hindi |
| 469 | hduxhcufifi | `625dc154a6143758e3559557` | female | — | — | offline | — | 2022-04-22 | No | English |
| 470 | ❤️Delhi - NCR❤️ | `616f1a2007919a5c9869ee11` | male | — | — | offline | 4.6 (65) | 2022-04-22 | No | Hindi, Panjabi, Punjabi, English, Russian |
| 471 | Hbk | `5d687b3d07919a6312cd86bd` | male | — | — | offline | 4.9 (470) | 2022-04-22 | No | English, French |
| 472 | 🤫😅 | `62610261a389bbe9d603e1ae` | female | — | — | offline | — | 2022-04-21 | No | English |
| 473 | Rishi ✨️✨️ | `614e40ada8e8c56f3337fc03` | male | — | United Kingdom | offline | 4.7 (507) | 2022-04-21 | No | English, Telugu, Hindi, Panjabi, Punjabi |
| 474 | 𝚅𝚎𝚐 𝙲𝚑𝚘𝚠𝚖𝚎𝚒𝚗 | `5d80ce065c002c07b45994f7` | male | — | — | offline | 4.6 (368) | 2022-04-21 | No | Hindi, Bengali, Bangla, English, Assamese |
| 475 | Tharki_ladka👻 | `625978fba614375aeac28138` | male | 25 | India | offline | — | 2022-04-21 | No | English, Hindi |
| 476 | G.O.A.T🐐 | `625bcb00537b7dc49cae5b86` | male | 29 | — | offline | — | 2022-04-20 | No | Tamil, Hindi, English, Telugu, Malayalam |
| 477 | fanatics Call | `61a7a05aa8e8c57809b4efa4` | male | — | India | offline | 4.7 (100) | 2022-04-20 | No | English, Hindi |
| 478 | Boo Lover | `5efd90a46d0ef3481deac0c4` | male | — | — | offline | 4.9 (51) | 2022-04-20 | No | English, Hindi |
| 479 | Nishant | `625eda69a389bbeb8b2b484c` | male | 31 | India | offline | 4.9 (24) | 2022-04-20 | No | English, Hindi |
| 480 | C😎😎L 🙋‍♂  β🌀Y | `5f256f0da8e8c528613b0f46` | male | — | — | offline | 4.7 (573) | 2022-04-20 | No | Hindi, English |
| 481 | ⟅ĐᏕ⟆ Rocky😊 | `5e118bff6d0ef32185885402` | male | — | — | offline | 4.6 (132) | 2022-04-20 | No | Hindi, English |
| 482 | Herry | `625ece17537b7dc49cd8dab0` | male | 29 | — | offline | — | 2022-04-20 | No | English |
| 483 | Robin | `61406ad733bd2e211f886227` | male | — | — | offline | — | 2022-04-20 | No | English |
| 484 | Arun Kumar | `625888018bd667cfb79cee4f` | male | — | India | offline | — | 2022-04-20 | No | Hindi, English |
| 485 | Eric UN | `62329a95a389bb9279287c92` | male | — | — | offline | — | 2022-04-20 | No | English |
| 486 | Sweeto Khan | `625fa1868bd66765752e496d` | male | 23 | Japan | offline | — | 2022-04-20 | No | English, Japanese |
| 487 | Naughty Boy | `625e8fc98bd66765f4936e22` | male | 31 | India | offline | — | 2022-04-20 | No | English, Hindi |
| 488 | Yash | `61606f75a8e8c5727a351b5d` | male | 30 | — | offline | — | 2022-04-20 | No | English |
| 489 | ᴍʀ. ᴍᴜsᴀʙ | `5f89fe8b6d0ef31454fba2a3` | male | — | United Kingdom | offline | 4.0 (1182) | 2022-04-20 | No | Arabic, Persian (Farsi), English, Thai |
| 490 | Octavian | `6247d7e4537b7da7a14202fb` | male | 31 | Romania | offline | — | 2022-04-20 | No | Romanian, English |
| 491 | Pandeyji | `5e75c5de5c002c23b68e3493` | male | — | India | offline | — | 2022-04-20 | No | Hindi, English |
| 492 | Anurag | `60776c58a8e8c538da061d5a` | male | 29 | India | offline | 4.6 (12) | 2022-04-20 | No | English, Malagasy, Armenian, Avestan, Akan, Inuktitut, Chechen, Hindi, Arabic |
| 493 | Gddfhjgdxdg | `623e413ca389bb631c3f704b` | male | — | — | offline | — | 2022-04-20 | No | English |
| 494 | Sahil Sahil | `61ff0b6833bd2e3efb60fc4d` | male | — | India | offline | — | 2022-04-20 | No | Hindi, English |
| 495 | Paul Pheonix | `5e7ffefc6d0ef32dd62935fe` | male | 26 | United Kingdom | offline | 3.9 (189) | 2022-04-20 | No | English |
| 496 | Boy | `625edc02a389bbe99c42b0f6` | male | — | — | offline | — | 2022-04-20 | No | English, Zulu, Bihari, Urdu, Malayalam |
| 497 | Dengerous dàæddy | `623f6f1c2d705a0767397270` | male | — | — | offline | 4.0 (36) | 2022-04-20 | No | English |
| 498 | 😑😑😑😑😑😑 | `625b6bfc8bd66764ffc5886d` | female | — | — | offline | — | 2022-04-20 | No | English |
| 499 | ⚡Sultan Mirza⚡ | `625ba1342d705ac09f33f1ed` | male | 31 | India | offline | — | 2022-04-19 | No | English, Hindi |
| 500 | Samuel Moses❤ | `625cb27f2d705ac09f48dd23` | male | — | — | offline | — | 2022-04-18 | No | English, German |
| 501 | Pari🧚🏻‍♀️ | `625410f8537b7d3d0828a875` | female | — | Iran | offline | — | 2022-04-17 | No | English, Persian (Farsi), Arabic, Turkish |
| 502 | Mustapha Leigh | `6255c66d537b7d121724fb6a` | male | 29 | Gambia | offline | — | 2022-04-17 | No | English |
| 503 | clumsy | `624703188bd667d73d6df817` | male | 99 | — | offline | 5.0 (41) | 2022-04-15 | No | English, Hindi |
| 504 | Everybodyhatesyrone :( | `621bb308a389bb3c5d24131f` | male | 29 | — | offline | — | 2022-04-13 | No | English |
| 505 | shadooby | `60bd511407919a6dbfbbf041` | male | — | United Kingdom | offline | — | 2022-04-07 | No | English, Hindi, Tamil |
| 506 | Mr Stark | `622a5466a389bbf6e5d401a5` | male | — | — | offline | 4.8 (26) | 2022-03-31 | No | English, Hindi |
| 507 | Justin | `6245715f537b7db42377cb07` | male | — | — | offline | 3.3 (69) | 2022-03-31 | No | Malayalam, Hindi, English, Tamil |
| 508 | Veer | `62440dc42d705a03670b91ed` | male | — | — | offline | — | 2022-03-30 | No | English, Hindi |
| 509 | Tranquility To Your Heart | `61d1370ba8e8c56219c99f45` | male | — | United Arab Emirates | offline | 5.0 (88) | 2022-03-30 | No | Hindi, English |
| 510 | ❤️💕💓 | `6232ecda8bd6670762a48e36` | male | — | — | offline | — | 2022-03-27 | No | English, Hindi |
| 511 | Explorer | `6159eb6507919a7e51e67456` | male | 31 | India | offline | 5.0 (198) | 2022-03-27 | No | English, Hindi |
| 512 | Neha | `615ec5d26d0ef357815c321c` | female | — | — | offline | 4.9 (37) | 2022-03-27 | No | English, Hindi |
| 513 | Omar Badjie | `623eeca5a61437d805fc8f32` | male | 29 | Gambia | offline | — | 2022-03-26 | No | English |
| 514 | lonely tunes | `623eac722d705a04dfcb3bef` | male | — | — | offline | — | 2022-03-26 | No | English, Hindi |
| 515 | Nanchi | `623e10a1a389bb631c3baac1` | male | — | — | offline | 4.4 (190) | 2022-03-26 | No | Telugu, English, Hindi |
| 516 | Meoww🐈 | `623b2ee4537b7d68c2c7a9d8` | female | — | India | offline | — | 2022-03-25 | No | English, Hindi |
| 517 | Shobhagya Mishra | `623c5a7e537b7dc3eaa99860` | male | — | India | offline | — | 2022-03-25 | No | English, Hindi |
| 518 | Broken Heart 💔 | `623b04b98bd667b4251475b4` | male | 29 | — | offline | 4.4 (53) | 2022-03-25 | No | Bengali, Bangla, English, Hindi |
| 519 | BNE+ 💕 | `623d8eef8bd667ae9592a1ff` | male | — | — | offline | — | 2022-03-25 | No | English |
| 520 | Pringles | `6217dd578bd66723ed4d8b7b` | male | — | — | offline | 4.9 (49) | 2022-03-24 | No | Hindi, English |
| 521 | .🏳️ | `62339f83537b7d0f046dde7f` | female | — | — | offline | — | 2022-03-24 | No | English |
| 522 | Nero | `61c0b0e107919a483de5fd83` | male | 32 | Maldives | offline | — | 2022-03-24 | No | English, Thai |
| 523 | Miles Montego | `6239f078537b7dd56fa3b111` | male | — | Nigeria | offline | — | 2022-03-24 | No | English |
| 524 | The Only One | `623441968bd66707eb72248e` | female | — | India | offline | — | 2022-03-20 | No | English, Hindi |
| 525 | Ken Sama | `6235dda5a614376da27866b8` | male | 30 | India | offline | — | 2022-03-19 | No | Hindi, English, Marathi (Marāṭhī) |
| 526 | Kaustabh | `5c517fe65e2d0858f69bcb48` | male | — | — | offline | 4.5 (2442) | 2022-03-18 | No | English |
| 527 | Your Step Daddy | `616fea665c002c0b49b3fd86` | male | — | Canada | offline | 3.6 (916) | 2022-03-18 | No | Panjabi, Punjabi, Hindi, English |
| 528 | Ben | `6231ff3d2d705acbd23e174f` | male | — | United Kingdom | offline | — | 2022-03-18 | No | English |
| 529 | Sammy | `623341b1a614376bd411ab4c` | male | 26 | Canada | offline | — | 2022-03-18 | No | English |
| 530 | Gym-Addiction | `5bdd66218bd667744dcb4414` | male | — | — | offline | 4.1 (813) | 2022-03-18 | No | English, Hindi |
| 531 | Raj (Experience matters) | `5e133b6933bd2e1916ff14e8` | male | — | — | offline | 4.6 (1416) | 2022-03-18 | No | Hindi, English |
| 532 | Gift Gold | `6233e03fa389bb92793b5f67` | female | — | — | offline | — | 2022-03-18 | No | English, Hausa |
| 533 | Tragicomedy | `6204f7ef07919a6a13d4b8e8` | male | 32 | — | offline | 5.0 (27) | 2022-03-17 | No | English, Hindi |
| 534 | Precious gifted | `6208e203a8e8c578ffcdfc89` | male | — | Nigeria | offline | — | 2022-03-17 | No | English, Hausa |
| 535 | kentarbel | `61de7cb86d0ef3056c15088b` | female | 23 | Myanmar | offline | — | 2022-03-16 | No | English |
| 536 | Raj Solanki | `623174f7537b7dca0ebef4e0` | female | — | United States | offline | — | 2022-03-16 | No | English |
| 537 | -SamB | `61bee62933bd2e70546312ab` | male | — | — | offline | 4.7 (168) | 2022-03-14 | No | English, Hindi |
| 538 | SuperCool | `61228a4b5c002c391469e951` | male | — | — | offline | 5.0 (766) | 2022-03-14 | No | English, Bengali, Bangla, Zulu, Indonesian, Portuguese, Hindi, German, Chinese |
| 539 | Pahadi ☺☺☺ | `5ffec85d07919a14a4d32d8b` | male | — | India | offline | 4.4 (315) | 2022-03-14 | No | Hindi, English |
| 540 | तुम और मैं | `60f2d67033bd2e1d1533e246` | male | — | — | offline | 4.2 (31) | 2022-03-14 | No | English, Hindi |
| 541 | 𝐂𝐡𝐞𝐟 𝐏 💣 | `57eaf969155f6f026d766ed8` | female | 32 | — | offline | — | 2022-03-14 | No | English, French |
| 542 | Jeremiah | `5fa05b5d07919a1f6ee5a8a5` | male | 24 | United States | offline | 4.6 (646) | 2022-03-14 | No | English |
| 543 | Sam | `622cb47aa389bbac508de9e6` | male | 33 | Australia | offline | — | 2022-03-14 | No | English |
| 544 | Captain Jack | `5c2776872d705a7c2eb89cef` | male | 29 | — | offline | — | 2022-03-14 | No | English, Czech, Persian (Farsi), Arabic, Kurdish |
| 545 | 88 | `622eeb85537b7ddecef981af` | male | 31 | India | offline | — | 2022-03-14 | No | English |
| 546 | Vishal | `622edca3a389bbdc2e7935b2` | male | 30 | India | offline | — | 2022-03-14 | No | English, Hindi |
| 547 | 😎POU😎 | `622c9018a389bbade36a39bd` | male | — | Myanmar | offline | — | 2022-03-13 | No | Burmese, English |
| 548 | clumsy | `62280ec82d705abdeea6348d` | male | — | India | offline | — | 2022-03-09 | No | Hindi, English |
| 549 | Pat | `61a02d586d0ef32321c55400` | male | 51 | Canada | offline | 5.0 (543) | 2022-03-03 | No | English |
| 550 | Sind Bad | `61f909eb07919a40957d6b27` | male | — | — | offline | 4.4 (17) | 2022-03-03 | No | English, Malayalam, Urdu, Sinhala, Sinhalese, Hindi, Zulu, Arabic, Tamil |
| 551 | Demetrio Fuentes | `621e69ea2d705a1f9ceb5d50` | male | 37 | Spain | offline | — | 2022-03-03 | No | Spanish, English, Italian |
| 552 | ......................... | `6108e556a8e8c5668ae4c1db` | male | — | — | offline | 4.8 (26) | 2022-03-03 | No | Arabic, English |
| 553 | Tunnu | `60cf8d9aa8e8c525e534a90f` | female | — | — | offline | 5.0 (62) | 2022-03-02 | No | Hindi, English, Panjabi, Punjabi, Bulgarian |
| 554 | tired tbh | `61fb9f2d33bd2e49b26ebb4a` | female | — | — | offline | — | 2022-03-01 | No | English |
| 555 | ࿗clumsy࿘ | `621d9ccc2d705a37f8fe55d1` | male | — | — | offline | — | 2022-03-01 | No | Hindi, English |
| 556 | Inferno | `6216802c2d705a42539f69e4` | male | — | — | offline | 5.0 (111) | 2022-02-27 | No | Hindi, Swahili, English |
| 557 | ZALIM AFGHANI | `611079e86d0ef368031f5487` | male | 27 | — | offline | 4.4 (96) | 2022-02-26 | No | Hindi, English |
| 558 | Pure Soul | `60a16c9233bd2e4cd0afc03e` | male | — | India | offline | 4.7 (29) | 2022-02-26 | No | English, Hindi |
| 559 | Mimosa | `62168c5c537b7d47862ed13a` | female | — | India | offline | — | 2022-02-24 | No | Hindi, English |
| 560 | Bluebird | `62152743a6143752ea7ca4b0` | female | 31 | India | offline | — | 2022-02-23 | No | Hindi, English |
| 561 | Maggie | `6212348ca61437194e0d752c` | female | — | India | offline | — | 2022-02-21 | No | Hindi, English |
| 562 | Rocky Powerful | `5ef4c97c6d0ef32fc7405ceb` | male | 31 | India | offline | 4.1 (23) | 2022-02-16 | No | English |
| 563 | Алексей | `620d317ca389bb0c461b4602` | male | 38 | Belarus | offline | — | 2022-02-16 | No | Russian, English, Belarusian |
| 564 | Maybe Yrone Def Not UwU | `60067d6807919a5ea9b835cf` | male | 29 | — | offline | — | 2022-02-16 | No | English |
| 565 | Sahil💞 | `620561d1a8e8c57d884c582e` | male | — | — | offline | — | 2022-02-16 | No | English, Hindi |
| 566 | Francis | `620bb0e902b350f10b849d88` | male | — | Nigeria | offline | — | 2022-02-16 | No | English |
| 567 | KhinLay | `620d2523a6143716e2653de8` | male | 26 | Romania | offline | — | 2022-02-16 | No | English |
| 568 | Julz! | `620c4686edf6733940ab937b` | female | — | — | offline | — | 2022-02-16 | No | English, Chichewa, Chewa, Nyanja, Divehi, Dhivehi, Maldivian, Fula, Fulah, Pulaar, Pular, Limburgish, Limburgan, Limburger, Luxembourgish, Letzeburgesch, Old Church Slavonic, Church Slavonic, Old Bulgarian, Tibetan Standard, Tibetan, Central, Venda, Arabic |
| 569 | yrOwOne_UwU | `61e228db6d0ef32397811272` | male | 29 | — | offline | — | 2022-02-10 | No | English |
| 570 | Hari🌤 | `612358346d0ef314c3d076d9` | male | 27 | India | offline | — | 2022-02-08 | No | English |
| 571 | Bluebird | `61fd4c435c002c199788f49e` | female | 31 | India | offline | — | 2022-02-05 | No | Hindi, English |
| 572 | Vinu K | `61f77df407919a05680aa982` | male | — | — | offline | — | 2022-02-01 | No | Hindi, English |
| 573 | MU ❤️ | `5e1aa576a8e8c518ab6a0930` | male | — | — | offline | 4.0 (1974) | 2022-02-01 | No | English |
| 574 | Krissh | `5a283b512d705a31a5ad2043` | male | 28 | — | offline | — | 2022-01-31 | No | English, Gujarati, Hindi |
| 575 | Truce | `608735fe5c002c23e4d67c32` | female | — | — | offline | — | 2022-01-29 | No | Hindi, English |
| 576 | crest🤪 | `614011155c002c5fb898a0b9` | female | — | India | offline | 4.8 (21) | 2022-01-28 | No | English |
| 577 | Bluebird | `61f2cc6ea8e8c535b7036d2c` | female | 31 | India | offline | — | 2022-01-28 | No | Hindi, English |
| 578 | Disco Babu | `61f29483a8e8c5721192a4e8` | male | — | — | offline | — | 2022-01-28 | No | English, Telugu, Hindi, Indonesian |
| 579 | Pringles | `61cdaa465c002c78337d04bb` | male | — | — | offline | 4.4 (32) | 2022-01-26 | No | Hindi, English |
| 580 | Err⭕r | `603b1d21a8e8c545462c9f93` | male | — | — | offline | 4.8 (178) | 2022-01-25 | No | English, Hindi |
| 581 | Lonely 🥺 Man | `6199ee2b6d0ef359b694fcd5` | male | — | — | offline | 3.8 (139) | 2022-01-25 | No | English |
| 582 | wdym | `61d5d79ba8e8c563b574437e` | female | — | — | offline | — | 2022-01-20 | No | Hindi, English |
| 583 | Clüms | `61e6f6eda8e8c556c5f29b30` | male | — | India | offline | — | 2022-01-19 | No | English, Hindi |
| 584 | Shantanu Sharma | `61ccbd5307919a58ea3fab57` | male | 32 | — | offline | 4.3 (39) | 2022-01-16 | No | English, Hindi, Spanish |
| 585 | Abhimanyu | `5f513ab75c002c57d3426c3b` | male | — | India | offline | 4.9 (2082) | 2022-01-16 | No | English, Hindi |
| 586 | Parzival | `61e3fe4533bd2e3dfc104180` | male | 31 | India | offline | — | 2022-01-16 | No | Malayalam, Hindi, English, Tamil |
| 587 | yawn | `5d99856f33bd2e55ec2e1e7e` | female | — | — | offline | 5.0 (69) | 2022-01-16 | No | English |
| 588 | Bluebird | `61e0446b6d0ef37f532c2c2c` | female | 31 | India | offline | — | 2022-01-14 | No | Hindi, English |
| 589 | Tiwari Vinayak | `61c94fff6d0ef35fc1ddc193` | male | — | India | offline | — | 2022-01-05 | No | Hindi, English |
| 590 | MR KK | `5b825a45a389bb446e280fec` | male | — | — | offline | 4.4 (224) | 2022-01-05 | No | English, Panjabi, Punjabi, Hindi, Sindhi, Urdu |
| 591 | Schneider | `61d4056e6d0ef35e8f68fbb8` | male | — | Canada | offline | 5.0 (52) | 2022-01-04 | No | English, French, Basque, Azerbaijani, Aragonese, Chichewa, Chewa, Nyanja, Hindi, Interlingua, Sanskrit (Saṁskṛta), Telugu |
| 592 | 💕❤️💓❣️❤️ | `61d32a2ea8e8c561832dc5e5` | male | — | — | offline | — | 2022-01-04 | No | English, Hindi |
| 593 | Inferno | `607707296d0ef30fa8101064` | male | 32 | — | offline | 5.0 (25) | 2022-01-03 | No | Hindi, English, Gujarati |
| 594 | Aditya | `61c87189a8e8c5412bb95038` | male | — | India | offline | 4.9 (25) | 2022-01-03 | No | Hindi |
| 595 | Nobita🥃 | `61a84f5433bd2e4053f499d9` | male | — | — | offline | — | 2022-01-03 | No | Hindi, Bihari, English, Bengali, Bangla, Assamese |
| 596 | 💕💓❤️❣️❣️💕 | `61d0c7aa33bd2e2646e5771e` | male | — | — | offline | — | 2022-01-03 | No | English, Hindi |
| 597 | Sasha | `61cfdda833bd2e24d0070542` | male | 26 | United States | offline | — | 2022-01-01 | No | English |
| 598 | Great Things Takes Time | `61cd4dee07919a577bbd35bb` | female | — | — | offline | — | 2021-12-30 | No | English, Hindi |
| 599 | Lord Thompson | `5d4c22cf33bd2e609155f801` | male | — | — | offline | 4.8 (290) | 2021-12-29 | No | English, Hindi, Thai, Urdu, Panjabi, Punjabi, Chinese |
| 600 | Neji | `61c29ebc33bd2e496749304b` | male | — | — | offline | — | 2021-12-29 | No | English, Hindi, Welsh |
| 601 | Rakesh | `61c8366933bd2e092b756da9` | male | — | India | offline | — | 2021-12-27 | No | Hindi, English |
| 602 | Yrone_UwU_ | `6022075da8e8c504a6a4ec8e` | male | 74 | India | offline | — | 2021-12-26 | No | English, Hindi, Chinese, Norwegian, Turkish, Bihari, Dutch, Japanese, Old Church Slavonic, Church Slavonic, Old Bulgarian |
| 603 | Bluebird | `61c2b6cd33bd2e4bbeb6f256` | female | 31 | India | offline | — | 2021-12-24 | No | Hindi, English, Urdu |
| 604 | Black Bull | `608c97de6d0ef31f2eda83ab` | male | — | India | offline | 4.4 (102) | 2021-12-11 | No | English, Hindi |
| 605 | Paapi Panda 🐼 | `61ab09c707919a7c66068033` | male | 30 | India | offline | — | 2021-12-11 | No | Hindi, English |
| 606 | Saam | `5f79d8b66d0ef32b03f91748` | male | — | Pakistan | offline | 1.9 (11) | 2021-12-11 | No | English, French, Urdu, Portuguese |
| 607 | Harman | `61473c5107919a63311b4ac6` | male | — | — | offline | 5.0 (160) | 2021-12-11 | No | Hindi, English |
| 608 | BoSonic's_waifu | `61ab143ba8e8c55f7a49c38c` | female | 30 | India | offline | — | 2021-12-11 | No | English, Hindi |
| 609 | Moral | `60d1c9b907919a40e1948308` | male | 24 | — | offline | 3.4 (198) | 2021-12-10 | No | Persian (Farsi), English |
| 610 | ❤Chibuike Grace❤ | `615eff2f07919a2af78adf33` | male | 29 | — | offline | — | 2021-12-10 | No | English, Hausa |
| 611 | Peace | `5ee37f975c002c14ef5c1cf4` | male | — | — | offline | 4.0 (393) | 2021-12-10 | No | Hindi, English |
| 612 | Youni Younus | `5db596676d0ef34ff40b5337` | male | — | — | offline | 3.9 (144) | 2021-12-10 | No | Urdu, English, Arabic |
| 613 | P) | `6192d1d4a8e8c555aee182c4` | male | — | — | offline | — | 2021-12-09 | No | English, Hindi |
| 614 | टॉम | `5cfcfd496d0ef3239d81254f` | male | — | India | offline | — | 2021-12-08 | No | English, Hindi |
| 615 | Drey Chaana | `61b03e5da8e8c56a06bb9f67` | male | 26 | Nigeria | offline | — | 2021-12-08 | No | English |
| 616 | Joma Lucky | `6197f60107919a53c22f4741` | male | — | — | offline | — | 2021-12-08 | No | English |
| 617 | Bluebird | `61acda535c002c4013f81947` | female | 31 | India | offline | — | 2021-12-06 | No | Hindi, English |
| 618 | Varun R | `6195565507919a199013381f` | male | — | India | offline | — | 2021-12-06 | No | English |
| 619 | ᴅᴇᴠɪʟ ᴍᴀɴ ♂️ | `61adc7925c002c58b465e397` | male | — | — | offline | — | 2021-12-06 | No | English, Hindi |
| 620 | Faizan Ahmad | `61adce006d0ef353bb333327` | male | — | India | offline | — | 2021-12-06 | No | Hindi |
| 621 | Rick | `6178e46c33bd2e63c3cdb51c` | male | — | India | offline | 2.8 (59) | 2021-12-06 | No | English, Tamil |
| 622 | Byebye 4 Aug | `60bfd2a35c002c2733f49851` | male | 34 | India | offline | 4.7 (44) | 2021-12-05 | No | Hindi, English |
| 623 | Kem✨'s_Seiko🚬🤍 | `5ed95a43a8e8c5548b848695` | male | 25 | — | offline | 4.6 (15) | 2021-12-04 | No | English, Hindi, Gujarati, Marathi (Marāṭhī) |
| 624 | मायूस मीना 🥀 | `61a11d5da8e8c524e48c64b5` | female | — | India | offline | 5.0 (56) | 2021-11-26 | No | Hindi, English |
| 625 | Manikarnika | `61749bbb33bd2e61a147a842` | female | — | — | offline | — | 2021-11-24 | No | Hindi, English |
| 626 | Sanah's Buddy 😌 | `619ccce46d0ef34dd38ea777` | male | 33 | India | offline | — | 2021-11-23 | No | English, Telugu, Hindi, Tamil |
| 627 | SnuggleMonkey 🏴 🐺 | `619abd8aa8e8c578e2da99e9` | male | — | United Kingdom | offline | — | 2021-11-23 | No | English |
| 628 | Lone traveller | `617f6f6d07919a197fb64645` | male | — | India | offline | — | 2021-11-23 | No | English, Hindi |
| 629 | 🕊Broke🕊 | `5b42394a2d705a4d0d12a7b2` | female | — | — | offline | — | 2021-11-21 | No | English |
| 630 | Don Jason | `619002876d0ef302f0b37d14` | male | 49 | United States | offline | — | 2021-11-20 | No | English |
| 631 | Attila | `6092d41a6d0ef338d8ded9e2` | male | 27 | — | offline | 4.8 (76) | 2021-11-19 | No | English, Hindi |
| 632 | Bluebird | `6197649c5c002c5688e35575` | female | 31 | India | offline | — | 2021-11-19 | No | Hindi, English |
| 633 | Riddhi ❤️🌈🌈 , | `617e0fa707919a1c872acd0c` | female | 30 | India | offline | — | 2021-11-17 | No | Hindi, English |
| 634 | Bööbless | `6177b57e07919a607cb0ce31` | male | — | — | offline | 4.5 (73) | 2021-11-17 | No | Hindi, English |
| 635 | dyrroth | `619189f05c002c2bf7a2df12` | male | — | India | offline | — | 2021-11-16 | No | Hindi, English, Spanish |
| 636 | SHAWTY PULLER #frawgindisguise | `5a13c4212d705a6a32da7428` | male | — | India | offline | — | 2021-11-15 | No | Hindi, English |
| 637 | Charlamagne ♣ | `61905a9c6d0ef37f4cdbe8ed` | female | 30 | — | offline | — | 2021-11-14 | No | English |
| 638 | Muh Rayyan Arham | `618fe7996d0ef37fafd60600` | male | 30 | Indonesia | offline | — | 2021-11-14 | No | Indonesian, English |
| 639 | //////////////$///////////// | `5e8ad9fa07919a0215876ad1` | male | — | — | offline | — | 2021-11-05 | No | English, Hindi, Arabic, Urdu, Herero |
| 640 | Bluebird | `6183705f5c002c2e7f1df414` | female | 31 | — | offline | — | 2021-11-05 | No | English, Hindi |
| 641 | Sam | `6183414033bd2e5310a24f86` | male | — | — | offline | — | 2021-11-04 | No | English |
| 642 | Stubborn Love | `605e2a95a8e8c54253cc80f2` | male | — | — | offline | 3.9 (633) | 2021-11-02 | No | English |
| 643 | Álfsól Arevik Áine | `617be1c133bd2e4a858489a9` | female | — | — | offline | 5.0 (22) | 2021-10-30 | No | Hindi, English |
| 644 | -Narak- | `6132950ba8e8c56651d11787` | male | — | India | offline | 5.0 (38) | 2021-10-29 | No | Hindi, English, Urdu |
| 645 | miss beehive | `61797305a8e8c554f9ef2948` | female | — | India | offline | 4.6 (11) | 2021-10-29 | No | English |
| 646 | Cheeni Uzumaki😶 | `5f986183a8e8c5356b30eae2` | male | — | Singapore | offline | 4.9 (384) | 2021-10-29 | No | Hindi, English, Akan, Panjabi, Punjabi, Urdu, Sanskrit (Saṁskṛta) |
| 647 | Bad Wolf | `61212fe5a8e8c528ca07f2f2` | male | — | — | offline | — | 2021-10-28 | No | Hindi, English |
| 648 | Chunnu Munnu | `617a75a033bd2e60cc6a7c5a` | female | 29 | India | offline | — | 2021-10-28 | No | Hindi, English |
| 649 | John☀️ | `616c305c6d0ef371ad36e34d` | male | — | India | offline | — | 2021-10-28 | No | English, Hindi |
| 650 | Topic Not Found | `616955436d0ef34a3f95a324` | female | 28 | India | offline | — | 2021-10-27 | No | Hindi, English |
| 651 | I PISS on Ram,Hanuman | `605c6f37a8e8c54b0fd4c777` | male | — | — | offline | — | 2021-10-26 | No | English, Hindi |
| 652 | WildFlower | `5ca0d07b33bd2e51898566d7` | female | 35 | India | offline | — | 2021-10-25 | No | English, Hindi |
| 653 | Madeyln John | `6175fcada8e8c544298af0bd` | female | 30 | Senegal | offline | — | 2021-10-25 | No | English |
| 654 | Parzival | `60f08f9b33bd2e451e308364` | male | 31 | India | offline | — | 2021-10-23 | No | Malayalam, English, Hindi, Marathi (Marāṭhī), Sanskrit (Saṁskṛta), Tamil |
| 655 | Autistic Guitar | `58af1fe231d9d60f076a4848` | male | — | — | offline | 5.0 (198) | 2021-10-23 | No | Hindi, English, Urdu |
| 656 | Melanie Pedro | `60fcc58c5c002c6d79eeb724` | female | 46 | — | offline | — | 2021-10-22 | No | English, Hausa |
| 657 | Cute Fruit | `61713c1133bd2e1ca947a47d` | male | — | — | offline | — | 2021-10-22 | No | English |
| 658 | viki the robot🤖 | `60bb30606d0ef36c22c20a37` | female | — | — | offline | — | 2021-10-22 | No | English, Greek (modern), Gujarati, Urdu, Japanese, Hindi, Telugu, Arabic, Spanish, Malayalam |
| 659 | Pyaari Fufu 💜 | `5ec24f62a8e8c553b37f28c9` | female | 35 | Somalia | offline | 5.0 (122) | 2021-10-22 | No | Somali, English |
| 660 | Lot'll vain | `608748915c002c22b8b7da80` | female | — | India | offline | 4.9 (11) | 2021-10-22 | No | English, Hindi |
| 661 | 亗亗 | `5f87e58a5c002c10a709e669` | male | — | — | offline | — | 2021-10-22 | No | English |
| 662 | Schneider | `61532ce607919a42572c67b5` | male | — | — | offline | — | 2021-10-22 | No | English, Azerbaijani, Lithuanian, Hindi, Avaric, Telugu, Arabic, Norwegian |
| 663 | BoSonic Vibes | `5e6f2f6533bd2e1b2a2ec81e` | male | 30 | India | offline | — | 2021-10-22 | No | Hindi, Bengali, Bangla, Bihari, English |
| 664 | Yashwi Gupta | `61687f7a6d0ef36124ed0dd5` | female | — | India | offline | — | 2021-10-15 | No | English, Hindi |
| 665 | g 🧛🏻‍♀️ | `615547cc33bd2e641960b319` | female | — | — | offline | — | 2021-10-14 | No | English |
| 666 | Bluebird. | `611e7e1a07919a78bd437d58` | female | 31 | — | offline | — | 2021-10-14 | No | English, Hindi |
| 667 | Rick | `6168263da8e8c57392bcb613` | male | — | — | offline | — | 2021-10-14 | No | Hindi, English |
| 668 | WhakkyLeaks 💯 | `614eb80a07919a11d2a63a8d` | male | 100 | — | offline | — | 2021-10-11 | No | Hindi, English |
| 669 | Chibuike Nzerem | `612eaac55c002c02e6578cf9` | male | 30 | Nigeria | offline | — | 2021-10-09 | No | English |
| 670 | Drahya | `5c8aa6d833bd2e7d5d0ffea2` | female | 25 | Belgium | offline | 4.1 (14) | 2021-10-08 | No | English, Persian (Farsi), French |
| 671 | Billa Mausa 🐱 | `614da5d7a8e8c50fc8d74448` | male | — | — | offline | — | 2021-10-08 | No | Hindi, English, Urdu, Sanskrit (Saṁskṛta), Panjabi, Punjabi |
| 672 | Clumsy | `615a58bb6d0ef3067c132343` | male | — | — | offline | — | 2021-10-08 | No | Hindi, English |
| 673 | Santiago | `5f2de3ca07919a2b0b6b119d` | male | — | — | offline | — | 2021-10-03 | No | Spanish, English |
| 674 | Chibuike Daniel | `6150dc206d0ef37fa2135f1d` | male | — | — | offline | — | 2021-09-29 | No | English |
| 675 | Schneider | `614183e55c002c554fe27b94` | male | — | — | offline | — | 2021-09-15 | No | English, Hindi, Avaric, Arabic |
| 676 | // | `613714935c002c2025808600` | male | — | — | offline | — | 2021-09-08 | No | English, Hindi |
| 677 | Julien | `5d5934385c002c6f40394636` | male | — | — | offline | 4.6 (1736) | 2021-09-07 | No | French, English |
| 678 | Lexi | `5ebed04433bd2e333d03c31d` | female | 26 | — | offline | 4.9 (58) | 2021-09-01 | No | English |
| 679 | Alexander Supertramp | `5ca661115c002c0cb23c8d52` | male | — | — | offline | 4.2 (66) | 2021-08-29 | No | Hindi, English |
| 680 | vibe rater Ki tashrif | `6129e56f33bd2e5909450240` | male | 11 | — | offline | — | 2021-08-28 | No | English, Hindi |
| 681 | Jess | `612212906d0ef31439ff25a8` | female | 34 | — | offline | — | 2021-08-27 | No | English |
| 682 | Rooh | `60eefff15c002c7ae7b4a181` | female | — | — | offline | — | 2021-08-18 | No | English |
| 683 | Augustine Ferrao | `5f8c2b246d0ef36faede06d6` | male | — | — | offline | 4.6 (533) | 2021-08-17 | No | English, Hindi |
| 684 | Polar Bear🌚 | `61180dd46d0ef3544b91bf86` | male | — | — | offline | — | 2021-08-16 | No | English, Hindi, Telugu |
| 685 | NANA Baba Power | `611863f207919a1243191aeb` | male | 30 | Ghana | offline | — | 2021-08-16 | No | English |
| 686 | Queen tehssy | `6112448e07919a7f17b78d58` | female | 29 | Nigeria | offline | — | 2021-08-10 | No | English |
| 687 | NoFame Name | `61061a90a8e8c56700274549` | female | — | — | offline | — | 2021-08-10 | No | Hindi, English |
| 688 | ti | `610588b45c002c14c9b4ac12` | female | — | — | offline | — | 2021-08-09 | No | Hindi, English |
| 689 | 🍄 Pari 🧚🏻‍♀️ | `60cbbadb6d0ef33c2f64947b` | female | — | — | offline | — | 2021-08-08 | No | English, Persian (Farsi), Turkish |
| 690 | Me ) | `610f8922a8e8c51629ab2bcf` | male | 28 | — | offline | — | 2021-08-08 | No | English |
| 691 | Viktor Rasputin | `60d5b1d5a8e8c56fa3eaf93b` | male | — | — | offline | — | 2021-08-08 | No | Hindi, English |
| 692 | Ursula | `61003a0007919a136543ba4e` | female | 26 | Ukraine | offline | — | 2021-07-27 | No | English, Russian, Ukrainian |
| 693 | Frooty✨🦋 | `60fd90bc6d0ef343a89c05a1` | female | — | — | offline | 5.0 (64) | 2021-07-26 | No | Hindi, English |
| 694 | गंदा लड़का | `5d66d7406d0ef30d6d6937a9` | male | — | India | offline | 4.1 (95) | 2021-07-21 | No | Hindi, English |
| 695 | Hara Dhaniya 🌿 | `60f61fa4a8e8c50d536e2836` | male | — | India | offline | — | 2021-07-20 | No | Hindi, English |
| 696 | Guerreior Arya | `60c79ca05c002c5446915983` | female | — | India | offline | — | 2021-07-18 | No | Hindi, English |
| 697 | Banned Eeyore #hashtag | `60cf6e436d0ef34f1f2ca402` | male | — | — | offline | — | 2021-07-17 | No | English |
| 698 | fuck off kindly | `60389f6a6d0ef3751ec3754b` | female | 32 | — | offline | — | 2021-07-05 | No | English |
| 699 | Schicklgruber | `5fd25ffa5c002c2881edb69e` | male | 26 | — | offline | 5.0 (15) | 2021-07-04 | No | Telugu, Hindi, English |
| 700 | Rahul | `5e83244ba8e8c5407dc08760` | male | — | India | offline | 4.3 (743) | 2021-07-03 | No | Kannada, English, Hindi, Malayalam, Tamil |
| 701 | Maggie🍜 | `60cdab1733bd2e7543e42ed1` | female | 28 | India | offline | 4.9 (19) | 2021-07-03 | No | Hindi, English |
| 702 | Lilbunnyfufu! | `60d0968f07919a7f6454ba0b` | male | — | — | offline | — | 2021-06-28 | No | English |
| 703 | Kartik | `60786a5da8e8c53a5b72b0ec` | male | 27 | India | offline | — | 2021-06-24 | No | English, Hindi |
| 704 | Avo🥑 | `600448a76d0ef368f73141b7` | female | — | Australia | offline | 4.9 (23) | 2021-06-21 | No | Hindi, English |
| 705 | Brutally F | `60ce5264a8e8c52339e36692` | female | — | — | offline | — | 2021-06-21 | No | English, Ewe |
| 706 | nika | `60a7885407919a08cbabdd52` | female | — | Philippines | offline | 5.0 (29) | 2021-06-20 | No | Filipino, English, Chinese |
| 707 | Typical Gamer | `60434cbfa8e8c570f3ccaa76` | male | — | — | offline | 4.6 (94) | 2021-06-19 | No | English, Hindi |
| 708 | ✨sparkles✨ | `60af283f07919a5fddb77a5d` | female | 23 | — | offline | 4.9 (16) | 2021-06-19 | No | Hindi, English |
| 709 | oi | `60c1cc9ea8e8c5623e92607d` | female | — | India | offline | — | 2021-06-15 | No | English |
| 710 | Kolega | `60c60c06a8e8c535775ccff9` | male | 30 | Turkey | offline | 5.0 (15) | 2021-06-14 | No | English |
| 711 | Clumsy | `60c17242a8e8c56123947878` | male | 27 | — | offline | — | 2021-06-14 | No | English |
| 712 | Kneel Armsthong | `60c063916d0ef358dfce679e` | male | — | — | offline | — | 2021-06-13 | No | Urdu, Persian (Farsi), Hindi, Arabic, English |
| 713 | A ❤️ | `60be186d6d0ef36e19ff215d` | male | — | — | offline | — | 2021-06-08 | No | Hindi, English |
| 714 | Seji | `60b777ff07919a3949f56284` | female | — | — | offline | — | 2021-06-08 | No | English, Hindi |
| 715 | Maggie 🍜 | `60a4bf40a8e8c559de9a0022` | female | 28 | India | offline | — | 2021-06-07 | No | English |
| 716 | Koshér | `5fbe21485c002c022f9a53b6` | male | — | — | offline | — | 2021-06-07 | No | Urdu, Hindi, English |
| 717 | Hindus drink cow piss,dung.🤮 | `605c70fa5c002c2e27ca8674` | male | — | — | offline | — | 2021-06-07 | No | English, Hindi |
| 718 | Zaeni Badri | `60bd187033bd2e13eaad5e19` | male | — | Indonesia | offline | — | 2021-06-06 | No | Indonesian, English |
| 719 | John☀️ | `5e6ba6f66d0ef356994f8821` | male | — | India | offline | 4.9 (34) | 2021-06-06 | No | English, Hindi |
| 720 | Alone____@heart | `60bb0a406d0ef36ebd0fb3d1` | male | — | — | offline | — | 2021-06-06 | No | Hindi, English |
| 721 | Tom | `60ab9d2533bd2e476c6862ea` | male | — | — | offline | — | 2021-06-02 | No | English, Hindi, Spanish |
| 722 | Star | `60ac6d0a33bd2e49b2805d87` | male | — | — | offline | — | 2021-05-28 | No | English, Urdu |
| 723 | نوح | `5e6587c55c002c04fb9e6261` | male | 28 | — | offline | — | 2021-05-23 | No | Arabic |
| 724 | Maggie🍜 | `60a1729b07919a06ade45c4d` | female | — | — | offline | — | 2021-05-21 | No | Hindi, English |
| 725 | Kush Singh | `5d507cc56d0ef373735182b0` | male | — | India | offline | 3.4 (41) | 2021-05-21 | No | Hindi, English |
| 726 | pyaasa lund👅💦 | `6049ac5f07919a52bb6af445` | male | 28 | — | offline | — | 2021-05-21 | No | English, Hindi, Thai |
| 727 | SOULMATE (♂️) | `59b4615bf0ca8546f92ca4d1` | male | — | — | offline | 4.6 (288) | 2021-05-16 | No | English, Hindi, Arabic |
| 728 | Rishi | `609ade236d0ef35c3c259791` | male | — | — | offline | 4.5 (27) | 2021-05-14 | No | Hindi, English |
| 729 | Alpha Male | `6087b80c33bd2e08dafcecaf` | male | — | — | offline | 4.9 (358) | 2021-05-14 | No | English |
| 730 | Tyler Durden | `5e25c74ea8e8c559b59d4b96` | male | 29 | — | offline | — | 2021-05-14 | No | English, Tamil |
| 731 | Thatdarkkchocolate | `5a50f6c32d705a7cdf894a6b` | male | — | — | offline | 4.4 (0) | 2021-05-14 | No | English, Hindi |
| 732 | دكتور روحاني | `5fce5c8407919a7741acacf4` | male | — | — | offline | — | 2021-05-14 | No | Arabic |
| 733 | Wolf | `5fcffd5b5c002c5df4febb6b` | male | — | Turkey | offline | — | 2021-05-14 | No | Arabic |
| 734 | DB | `58d4e704155f6f474958a105` | male | — | United States | offline | 4.8 (358) | 2021-05-14 | No | Tamil, Telugu, English |
| 735 | Mutaeib | `5fd5b71c33bd2e1868dc7f9c` | male | — | Saudi Arabia | offline | 5.0 (717) | 2021-05-14 | No | Arabic |
| 736 | دكتورك | `5e4c3d6207919a1d47a9d09c` | male | — | Jordan | offline | 4.7 (419) | 2021-05-14 | No | Arabic |
| 737 | Vip | `603ddb9507919a3cdbb1e3cd` | male | 41 | Saudi Arabia | offline | 4.2 (379) | 2021-05-14 | No | Arabic |
| 738 | Saif | `5dbdcfca6d0ef354edff0479` | male | — | — | offline | 2.9 (319) | 2021-05-14 | No | Arabic |
| 739 | Omar | `5a07d20ba389bb700e1ce891` | female | — | Saudi Arabia | offline | 4.2 (1683) | 2021-05-14 | No | Arabic |
| 740 | حسوني انين الصمت | `5de2edde33bd2e775b6704dc` | male | 29 | Iraq | offline | 3.8 (454) | 2021-05-14 | No | Arabic |
| 741 | A7 | `5e0bb58f5c002c266751bebb` | male | — | Saudi Arabia | offline | 4.7 (292) | 2021-05-14 | No | Arabic |
| 742 | فهد | `60125de633bd2e374dfce923` | male | 29 | Saudi Arabia | offline | 3.2 (543) | 2021-05-14 | No | Arabic |
| 743 | وسيم | `5efef9a707919a70160f8357` | male | — | Palestine | offline | — | 2021-05-14 | No | Arabic |
| 744 | Rahul Naughty | `5fd6fe2333bd2e1aa8ead717` | male | — | India | offline | 4.1 (102) | 2021-05-14 | No | English, Hindi |
| 745 | Bart | `5de18aa75c002c74a26304d1` | male | — | Netherlands | offline | 5.0 (21) | 2021-05-14 | No | Dutch, English |
| 746 | Perfectly IMPERFECT | `609e30605c002c7c88534ca7` | male | — | — | offline | — | 2021-05-14 | No | English, Hindi |
| 747 | [☃] 🙂🙂🙂 | `5e8165636d0ef32d3d050ad0` | male | — | — | offline | 4.0 (113) | 2021-05-14 | No | English |
| 748 | Salman | `5c6893235c002c5af7655367` | male | — | — | offline | 4.4 (339) | 2021-05-14 | No | Hindi, English, Urdu |
| 749 | Darshan 👷 | `605c8c9307919a27a9a6c3c1` | male | — | — | offline | 4.9 (77) | 2021-05-13 | No | English, Gujarati, Urdu, Hindi, Arabic, Indonesian |
| 750 | Mahii Lesbian 🌈🤩 | `5b0314662d705a1a3cbe6f19` | female | — | — | offline | 4.1 (983) | 2021-05-13 | No | English, Hindi |
| 751 | rohit | `5f4c867707919a0fff5f3f07` | male | — | — | offline | 2.3 (564) | 2021-05-13 | No | English, Hindi |
| 752 | Akshay ✅ | `5e4f85d66d0ef325d5abcc05` | male | — | — | offline | 4.9 (77) | 2021-05-13 | No | English, Hindi |
| 753 | Sany | `601fc8c26d0ef351212a136f` | male | — | — | offline | 4.9 (51) | 2021-05-13 | No | English, Hindi |
| 754 | Adam Tufail | `5ef4e9696d0ef331a7586a2c` | male | — | — | offline | 5.0 (70) | 2021-05-13 | No | English |
| 755 | Kartik ✈ | `5fe082c333bd2e137e9449d1` | male | — | — | offline | 5.0 (256) | 2021-05-13 | No | English, Urdu, Hindi, French, Gujarati |
| 756 | Dr. Cholera mbbs | `6088221607919a6beb40631f` | male | — | — | offline | 4.2 (24) | 2021-05-13 | No | English, Malayalam, Hindi, Tamil |
| 757 | MartyTheZebra | `5caeceb833bd2e57b0431002` | male | — | United States | offline | 4.6 (997) | 2021-05-13 | No | English, Hindi |
| 758 | Let's talk | `5fe3ce225c002c7866718b1c` | male | — | United Kingdom | offline | 4.4 (1716) | 2021-05-13 | No | English |
| 759 | Nobody | `5d093973a8e8c5086ecce34b` | male | — | — | offline | — | 2021-05-13 | No | Hindi, English, Panjabi, Punjabi |
| 760 | Abhinav Srivastav | `5b648dea537b7d7963c6fb92` | male | — | — | offline | 4.8 (67) | 2021-05-13 | No | English |
| 761 | H2O | `5ffe760c33bd2e5bae5536cb` | male | 29 | India | offline | — | 2021-05-13 | No | Hindi, English |
| 762 | NoneOfYourBusiness | `5ecac5f133bd2e15c937b35c` | male | 31 | — | offline | 4.6 (23) | 2021-05-13 | No | English, Telugu, Hindi, Kannada |
| 763 | Grace | `5ee292c433bd2e54f0175112` | female | — | — | offline | 3.5 (48) | 2021-05-13 | No | English |
| 764 | HopelessRomantic | `5fa3a7ea5c002c68b3b25edc` | male | 31 | — | offline | 4.1 (987) | 2021-05-12 | No | English, Hindi, Kannada |
| 765 | Vish_wa1807 | `6097f85aa8e8c515cc14d106` | male | — | — | offline | 4.8 (52) | 2021-05-12 | No | Tamil, Telugu, Hindi, English, Kannada |
| 766 | Mileman | `5a020d4d2d705a5a6688890f` | male | 34 | — | offline | 5.0 (80) | 2021-05-12 | No | Serbian, German, English, Spanish |
| 767 | UNCLE👍🏻👍🏻 | `5dc5aaa707919a3002a2fb7e` | male | — | — | offline | — | 2021-05-12 | No | English, Arabic |
| 768 | abinash singh | `5fb550c45c002c789471bc73` | male | — | India | offline | 4.5 (83) | 2021-05-12 | No | Hindi, Bengali, Bangla, English |
| 769 | Arjun | `5fd2460907919a6c0cc37eaf` | male | 31 | India | offline | 4.0 (33) | 2021-05-12 | No | Hindi, English |
| 770 | Osss | `5e57c2f85c002c01ab0f05f5` | male | 31 | — | offline | 3.6 (31) | 2021-05-12 | No | English, German |
| 771 | German Guy | `5a8932b3537b7d766020ddaa` | male | — | — | offline | 3.9 (68) | 2021-05-12 | No | English |
| 772 | rabi nayak🥳 | `6062cd7833bd2e1d48ff4548` | male | 36 | India | offline | 3.5 (20) | 2021-05-12 | No | Oriya, Bengali, Bangla, Hindi, English |
| 773 | Thae Thae | `60709b24a8e8c50c209ced85` | female | 22 | Myanmar | offline | — | 2021-05-12 | No | English |
| 774 | Ritik | `6024d89a5c002c11c4566e7c` | male | — | — | offline | 4.1 (65) | 2021-05-11 | No | Hindi, English |
| 775 | Why | `606e798607919a30fe3f3a78` | male | — | India | offline | — | 2021-05-11 | No | English, Hindi |
| 776 | Butt acne | `6092a66733bd2e1ede0883e8` | female | 26 | India | offline | — | 2021-05-10 | No | Hindi, English |
| 777 | Aha😈 | `609634aa5c002c390e1503c5` | female | — | — | offline | — | 2021-05-10 | No | English |
| 778 | justtheone | `5c82807607919a6a1fd1b466` | female | — | — | offline | — | 2021-05-09 | No | English, Hindi |
| 779 | letters to opus crow | `6096574233bd2e2019ff5464` | female | — | India | offline | — | 2021-05-09 | No | English |
| 780 | LordBro | `6093c95507919a6ab8cb8588` | male | — | — | offline | — | 2021-05-09 | No | English, French, Hindi |
| 781 | 😵 Anna 😵 | `604c6048a8e8c5617b8b88f7` | female | — | — | offline | — | 2021-05-09 | No | English, Malay |
| 782 | MK | `5bf8e164537b7d63aecddfe8` | male | 26 | India | offline | 4.3 (1086) | 2021-05-09 | No | Hindi, Gujarati, English |
| 783 | Dazai | `5fc225aa07919a3757ac5056` | female | 24 | Bangladesh | offline | — | 2021-05-08 | No | Bengali, Bangla, English |
| 784 | Bluebird | `60951faa5c002c1238e0302a` | female | 31 | — | offline | — | 2021-05-07 | No | Hindi, Urdu, English |
| 785 | Richie | `6092e1355c002c45469f833a` | male | — | India | offline | — | 2021-05-07 | No | English, Hindi |
| 786 | 🥃🍺Unfortunate..🍺🥃 | `5ff9f22b07919a4f5039ec61` | male | — | — | offline | 4.5 (75) | 2021-05-07 | No | Hindi, English |
| 787 | Any Girl Wanna See Me Jerk? | `6094a6525c002c44a7494237` | male | 32 | India | offline | — | 2021-05-07 | No | English, Hindi |
| 788 | Karan | `5ddacdb96d0ef33666419320` | male | — | — | offline | — | 2021-05-07 | No | Panjabi, Punjabi, English, Hindi |
| 789 | Walker isGonnaDieAlone | `60911aff6d0ef338d8cb7089` | male | — | India | offline | 3.8 (33) | 2021-05-07 | No | English, Persian (Farsi), French, Urdu, Hindi |
| 790 | Starscream44 | `607ef89307919a6b628b8609` | male | — | — | offline | — | 2021-05-07 | No | English, Korean |
| 791 | Mayur Oberoi | `5d929a5907919a199815d1ed` | male | — | India | offline | 4.0 (439) | 2021-05-07 | No | English |
| 792 | Be +ive! | `60146cf233bd2e27ad8a50bd` | male | — | — | offline | 4.4 (265) | 2021-05-07 | No | Panjabi, Punjabi, Hindi, English |
| 793 | Lost With Purpose | `59bd9f962d705a6c26b7aac4` | male | — | Austria | offline | 4.1 (24) | 2021-05-06 | No | English, Russian, Korean, German, Turkish, Urdu, Persian (Farsi), Spanish, French, Armenian |
| 794 | Aryan | `6092eaf4a8e8c50ab41a9982` | male | — | India | offline | — | 2021-05-05 | No | English, Hindi |
| 795 | kArthik Ram 🥊🥊 | `5fb1a8a65c002c7e40a96e4b` | male | 32 | India | offline | — | 2021-05-05 | No | English, Hindi, Tamil, Kannada, Malayalam, Telugu |
| 796 | ....... | `608f00b85c002c7c0883fc93` | male | — | — | offline | 4.9 (427) | 2021-05-05 | No | Hindi, English |
| 797 | Yuvraj | `6090e9a007919a6b18216d94` | male | 30 | India | offline | — | 2021-05-05 | No | Hindi, English |
| 798 | Adhi | `609174485c002c42b4dfb195` | male | 24 | India | offline | — | 2021-05-05 | No | English |
| 799 | Utopian Dreamer | `5fb0118733bd2e15f1a65ed2` | male | 34 | India | offline | 4.7 (288) | 2021-05-05 | No | English, Hindi |
| 800 | Murat | `60928f485c002c42b4f10df5` | male | — | — | offline | — | 2021-05-05 | No | Turkish, English |
| 801 | Stevie143 | `6092349a6d0ef339376fd94f` | male | — | United States | offline | — | 2021-05-05 | No | English |
| 802 | LONELY | `609233f8a8e8c509435f59c6` | male | — | — | offline | — | 2021-05-05 | No | English, Hindi |
| 803 | Tom | `5b59d6c1a389bb3a8741d177` | male | — | — | offline | 4.9 (18) | 2021-05-05 | No | Hindi, English |
| 804 | Maanav | `6078ab8033bd2e55b788f327` | male | — | — | offline | 4.3 (59) | 2021-05-04 | No | English |
| 805 | South Hero | `609025ab6d0ef33ac037e3d5` | male | — | India | offline | 4.0 (78) | 2021-05-04 | No | English, Hindi, Tamil, Malayalam |
| 806 | Gregorylisa | `5f542b16a8e8c51af7ae30e1` | female | 31 | — | offline | — | 2021-05-04 | No | English |
| 807 | HookUp | `608e2c4c33bd2e24f1f9b9cd` | female | — | — | offline | — | 2021-05-04 | No | English |
| 808 | Guerreior Arya | `608d727007919a62053be3c9` | female | — | India | offline | — | 2021-05-04 | No | Hindi, English |
| 809 | goldfishlover | `601da8895c002c07e051c3cd` | female | — | — | offline | 4.7 (402) | 2021-05-02 | No | English |
| 810 | シᴿᵒᵀᵗᴱⁿꪮ᥅ꪖꪀᧁꫀシ | `5f64c0d6a8e8c56b4ed3c947` | male | — | — | offline | 4.7 (57) | 2021-05-02 | No | English, Hindi, Japanese, German, Polish, Panjabi, Punjabi, French, Russian |
| 811 | Gp Muthu Fans😌 | `5f3ea62233bd2e530fbe0703` | male | — | India | offline | 4.5 (65) | 2021-05-01 | No | English, Telugu, Hindi, Tamil |
| 812 | Quiet thinker | `5c227ec2537b7d16f92cc1af` | male | — | — | offline | 3.5 (214) | 2021-05-01 | No | English, Panjabi, Punjabi, Hindi |
| 813 | Mofo | `5bf433b0d0086d0b9ad958b3` | male | — | India | offline | — | 2021-05-01 | No | English, French |
| 814 | 🐵ballermonke🏀 | `5d8eafbfa8e8c56de239eead` | male | — | India | offline | — | 2021-05-01 | No | Hindi, English, Panjabi, Punjabi |
| 815 | I ANAL hindu slaves | `605b9f2307919a26cd9cda6e` | male | — | — | offline | — | 2021-05-01 | No | English, Hindi |
| 816 | Nobody | `6033d46833bd2e7e89e8be73` | male | — | — | offline | — | 2021-04-30 | No | English |
| 817 | 🦅Đǝɐd Souł | `607b338007919a51647f5282` | female | — | — | offline | — | 2021-04-30 | No | Hindi, English |
| 818 | ࿐ AHAM ɃɌȺĦMȺSMƗ ࿐ | `5f43fbb2a8e8c5751a49a84a` | male | — | India | offline | — | 2021-04-30 | No | English, Chinese, Panjabi, Punjabi, Arabic, Hindi, Indonesian, Spanish |
| 819 | Illegitimis non carborundum | `5da5e5e05c002c5f714e8ba1` | male | 28 | — | offline | 5.0 (39) | 2021-04-30 | No | Hindi, English |
| 820 | J’Shady© Is History | `5f73c29507919a5fcd64e611` | male | — | Netherlands | offline | 4.9 (16) | 2021-04-30 | No | Dutch, English |
| 821 | sabudana vada | `608b0548a8e8c5520485bd96` | male | — | India | offline | — | 2021-04-29 | No | English, Hindi |
| 822 | n a u x y | `60427d85a8e8c56eca461271` | female | — | — | offline | — | 2021-04-29 | No | English |
| 823 | Parzival | `5f66382ea8e8c56a98575703` | male | 31 | India | offline | 5.0 (32) | 2021-04-29 | No | Malayalam, Hindi, English, Tamil |
| 824 | Isaac Clarke | `5e45d6cda8e8c52730a6ba94` | male | — | India | offline | 4.8 (94) | 2021-04-29 | No | English, Bengali, Bangla, Hindi |
| 825 | Maggie🍜🤤 | `60771e6a6d0ef33e3f642093` | female | 28 | — | offline | 5.0 (67) | 2021-04-29 | No | English, Hindi |
| 826 | Qu | `6089a53f6d0ef354a98a23e7` | female | — | India | offline | — | 2021-04-29 | No | English |
| 827 | Not On My Smashed Avo🥑 | `5fd44ca45c002c17cf15d9c9` | female | 32 | Australia | offline | 5.0 (15) | 2021-04-29 | No | Hindi, German, Urdu, English |
| 828 | Köyhä }~\|(~)~ | `5fa6e2f5a8e8c55c15c53e9c` | male | — | Finland | offline | — | 2021-04-29 | No | Finnish, English |
| 829 | Ritwik Sharma | `5f99b9bd5c002c5fec39c4a6` | male | — | — | offline | 2.4 (395) | 2021-04-28 | No | English, Hindi, Spanish |
| 830 | Douglas Anthony | `6064d86d6d0ef35470301c51` | male | — | — | offline | — | 2021-04-28 | No | English |
| 831 | Not Really Boring But Boring | `608464cba8e8c5791e3818fe` | female | 30 | — | offline | 5.0 (197) | 2021-04-28 | No | English, Telugu |
| 832 | Arjun | `604a16e807919a561247610b` | male | — | — | offline | 4.2 (104) | 2021-04-28 | No | Malayalam, Hindi, English, Tamil |
| 833 | ☹️----☹️ | `608446935c002c6c48870cf2` | male | — | — | offline | — | 2021-04-28 | No | Hindi, English |
| 834 | Eric | `6089772433bd2e69417cdc6a` | male | — | Spain | offline | — | 2021-04-28 | No | English, Spanish |
| 835 | Schneider | `5fe40ed807919a5a02236402` | male | — | — | offline | — | 2021-04-28 | No | English, Telugu, Hindi, Arabic |
| 836 | Gilfoyle🥃 | `57fa9886155f6f3c46bc880f` | male | — | — | offline | 5.0 (587) | 2021-04-27 | No | Hindi, English |
| 837 | Umesh Regar Regar | `6087d4e7a8e8c5549d293a3b` | male | 30 | India | offline | — | 2021-04-27 | No | English, Hindi |
| 838 | Clumsy | `603a5fb25c002c6c7dbbb2d0` | male | — | — | offline | — | 2021-04-27 | No | Hindi, English |
| 839 | MTT.Retard | `58a4848731d9d65c0dbf6a04` | male | 81 | India | offline | 4.9 (261) | 2021-04-27 | No | English, Russian, Turkish, Italian, Persian (Farsi), Hindi, Japanese, Thai |

---

## 2. People I faved (`sent`) — 2 users

| # | Name | User ID | Gender | Age | Country | Status | Rating | Faved on | Languages |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | nunoff | `6b185af52d705a7ce6ec0f22` | female | — | — | offline | — | 2026-12-12 | English |
| 2 | clumsy | `6ae0ac389f8893b19ca94c48` | male | 27 | — | offline | — | 2026-12-09 | English, Hindi |

---

## All fields captured per fave user

The raw item is stored in `faves.raw` and the parsed fields are stored per row:

| Column | Description |
| --- | --- |
| `account_token` | Owning app account |
| `direction` | `sent` (I faved) or `received` (faved me) |
| `user_id` | Wakie user id |
| `fave_id` | Fave relationship id (`item.id`) — pagination cursor |
| `name`, `avatar_url` | Profile identity (avatar resolved to 304px) |
| `gender`, `age`, `country`, `status`, `timezone` | Profile attributes |
| `languages` | JSON array of `user_languages` |
| `rating_value`, `rating_count` | User rating |
| `in_faves` | `yes` if user is in my fave list (mutual flag) |
| `fave_created_at` | When the fave happened (`item.created`) |
| `confirmed_at` | When confirmed (`item.confirmed`) |
| `fetched_at`, `fetched_date` | Local capture timestamp/date |
| `raw` | Full JSON item from Wakie |
