# Aarti collection review — 15 November 2026

## Scope and sources

69 complete selected editions covering 46 deities / devotional subjects, alongside the existing 10 Chalisas. This is a broad collection, not a claim to contain every regional Aarti in existence.

The primary text witness for each entry is its linked Drik Panchang Devanagari page. The research examined 84 catalogue entries. No source introductions, translations, videos, recordings or artwork were copied. Additional witnesses consulted: the SHDVEF Aarti Sangrah (27-page PDF), and Webdunia's Ram and Saraswati Aarti pages. Secondary witnesses show differences in spelling, repeated refrains and additional stanzas: they were not silently merged into a composite text. Entries with only one source are explicitly recorded as such in the data; they have not received independent multi-source authentication. `verifiedOn` records the transcription review date, not a claim of religious authority or independent expert certification.

The anthology PDF's extracted Devanagari is visibly damaged (for example शिव becomes विि); it was useful as a secondary structural witness, not a transcription source. The attempted secondary Shani article was inaccessible; Shani therefore retains only its primary text source.

## Editorial handling

- Preserve all main-edition stanzas, their order and internal line breaks. Stanza lengths vary; Aartis are not forced into Chalisa verse counts.
- Choose the main reading consistently where the source explicitly marks a parenthetical alternate. Alternate readings are not extra stanzas of the selected edition.
- Retain repetition instructions as ×2 / ×3; expand abbreviated chorus cues using the complete refrain from the same page.
- Publish the two distinct Gayatri Aartis as separate routes. Keep Bagalamukhi's closing doha with its Aarti rather than creating a false additional Aarti.
- श्री रामचन्द्र कृपालु भजु मन and पितु मातु सहायक are stuti/prayer texts and are not presented here as standalone Aartis.
- Defer modern songs / entries with attribution requiring further review: Om Jai Hanumat Vira, Banke Bihari Teri Aarti Gau, Yaksha Kubera, Om Jai Parashudhari, Ambe Tu Hai Jagdambe Kali, Maiya Sharda Tore Darvara, Khatu Shyam, Sai Guruvar, Om Jai Mahavir, Gangaram, Pretraj, Jaharveer, Rani Sati and Pitar. These are omissions for this collection, not a finding that every deferred text is copyrighted or inauthentic.
- Original devotional words are kept as published in the selected witness. Do not treat variant spellings as permission to invent or rewrite verses. Some source attributions are traditional and disputed; no definitive authorship claims are made.
- Aarti pages say “संपूर्ण देवनागरी पाठ”, not “expert certified”. Source provenance remains internal, consistent with the existing collection.

## Implementation and verification

`src/data/aarti-texts.json` is the complete text with provenance; `aarti-catalog.json` is the text-free public discovery catalogue. `/aarti/` provides search by deity, Hindi/English title and opening line, family/deity filters and saved Aartis. Each edition has a static `/aarti/<slug>/` route, canonical metadata, related Aartis and a sitemap entry. Existing Chalisa routes and texts are retained.

`scripts/aarti-editions.json` pins the reviewed stanza counts and text fingerprints. `npm run verify` checks the original Chalisas and all Aarti exports, including every rendered line, links, catalog consistency and sitemap entries. Fingerprints detect later accidental changes; they do not prove theological authenticity. Future text corrections require a documented source review and an intentional fingerprint update.

## Edition inventory

| Deity / subject | Aarti | Stanzas | Text witness |
|---|---|---:|---|
| गणेश | श्री गणेशजी की आरती | 7 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-ganesh/jay-ganesh-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| गणेश | आरती गजबदन विनायक की | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-ganesh/gajavadan-vinayaka-aarti.html?lang=hi&ck=1) |
| गणेश | आरती श्री गणपति जी | 20 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-ganesh/ganapati-seva/ganapati-seva-aarti.html?lang=hi&ck=1) |
| हनुमान | आरती श्री हनुमानजी | 6 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-hanuman/shree-hanuman-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| हनुमान | श्री पवनसुत हनुमान आरती | 5 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-hanuman/shri-pavanasuta-hanuman-aarti.html?lang=hi&ck=1) |
| कृष्ण | आरती कुंजबिहारी की, श्री गिरिधर कृष्ण मुरारी की | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-krishna/kunj-bihari-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| कृष्ण | श्री गोपाल की आरती | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-krishna/shri-gopala-aarti.html?lang=hi&ck=1) |
| कृष्ण | भगवान नटवर आरती | 12 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-krishna/lord-natavara-aarti.html?lang=hi&ck=1) |
| कृष्ण | आरती श्रीकृष्ण कन्हैया की | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-krishna/shri-krishna-kanhaiya-aarti.html?lang=hi&ck=1) |
| कृष्ण | भगवान गिरिधारी आरती | 20 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-krishna/lord-giridhari-aarti.html?lang=hi&ck=1) |
| कृष्ण | श्री यशोदालाल आरती | 4 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-krishna/shri-yashodalala-aarti.html?lang=hi&ck=1) |
| राम | श्री रघुवर आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-rama/shri-raghuvar-aarti.html?lang=hi&ck=1) · [Secondary](https://hindi.webdunia.com/aarti-chalisa/aarti-kijiye-shri-raghuvar-ji-ki-120080500031_1.html) |
| राम | श्री राम रघुवीर आरती | 12 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-rama/shri-rama-raghuvira-aarti.html?lang=hi&ck=1) |
| राम | श्री सीताराम आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-rama/shri-sitarama-aarti.html?lang=hi&ck=1) |
| राम | श्री जानकीनाथ आरती | 14 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-rama/shri-janakinatha-aarti.html?lang=hi&ck=1) |
| राम | श्री राम रघुपति आरती | 9 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-rama/shri-rama-raghupati-aarti.html?lang=hi&ck=1) |
| शिव | शिवजी की आरती | 24 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-shiva/shiva-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| शिव | श्री शिवशंकरजी की आरती | 22 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-shiva/mahadev-aarti.html?lang=hi&ck=1) |
| शिव | भगवान शंकर आरती | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-shiva/lord-shankara-aarti.html?lang=hi&ck=1) |
| शिव | भगवान गङ्गाधर आरती | 18 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-shiva/lord-gangadhara-aarti.html?lang=hi&ck=1) |
| शिव | भगवान कैलासवासी आरती | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-shiva/lord-kailasavasi-aarti.html?lang=hi&ck=1) |
| विष्णु | आरती श्री जगदीशजी | 18 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-narayan/jai-jagdish-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| लक्ष्मीनारायण | श्री लक्ष्मीनारायण आरती | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-narayan/shri-lakshminarayana-aarti.html?lang=hi&ck=1) |
| बदरीनाथ | भगवान बदरीनाथ आरती | 12 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-narayan/lord-badarinatha-aarti.html?lang=hi&ck=1) |
| सत्यनारायण | आरती श्री सत्यनारायणजी | 18 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-narayan/shree-satyanarayan-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| पुरुषोत्तम | श्री पुरुषोत्तम देव की आरती | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-purushottam/lord-purushottam-aarti.html?lang=hi&ck=1) |
| रामायण | श्री रामायणजी की आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shree-ramayan/shree-ramayan-aarti.html?lang=hi&ck=1) |
| सूर्य | आरती श्री सूर्य जी | 14 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-surya/surya-deva-aarti.html?lang=hi&ck=1) |
| शनि | शनिदेव की आरती | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-shanidev/shri-shanidev-aarti.html?lang=hi&ck=1) |
| नरसिंह | श्री नृसिंह भगवान की आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-narasimha/om-jai-narsingh-hare.html?lang=hi&ck=1) |
| नरसिंह | आरती श्री नृसिंह भगवान जी की | 4 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-narasimha/aarti-kijai-narsingh-kunwarki.html?lang=hi&ck=1) |
| गोवर्धन | आरती श्री गोवर्धन महाराज की | 6 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shri-govardhan/shri-govardhan-aarti.html?lang=hi&ck=1) |
| चित्रगुप्त | श्री चित्रगुप्त जी की आरती | 22 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-chitragupta/lord-chitragupta-aarti.html?lang=hi&ck=1) |
| धन्वन्तरि | आरती श्री धन्वन्तरि जी की | 14 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-dhanvantari/lord-dhanvantari-aarti.html?lang=hi&ck=1) |
| विश्वकर्मा | श्री विश्वकर्मा आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-vishwakarma/shri-vishwakarma-aarti.html?lang=hi&ck=1) |
| भैरव | श्री भैरव आरती | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-bhairava/shri-bhairava-aarti.html?lang=hi&ck=1) |
| भैरव | श्री बटुक भैरव आरती | 14 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lord-bhairava/batuka-bhairava-aarti.html?lang=hi&ck=1) |
| गोवर्धन | श्री गिरिराज आरती | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shri-giriraj/shri-giriraj-aarti.html?lang=hi&ck=1) |
| दुर्गा | आरती श्री अम्बा जी | 26 | [Primary](https://www.drikpanchang.com/lyrics/aarti/ambe-mata/ambe-mata-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| लक्ष्मी | आरती श्री लक्ष्मी जी | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lakshmi-mata/lakshmi-mata-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| सन्तोषी | आरती श्री सन्तोषी माँ | 24 | [Primary](https://www.drikpanchang.com/lyrics/aarti/santoshi-mata/santoshi-mata-aarti.html?lang=hi&ck=1) · [Secondary](https://www.shdvef.com/wp-content/uploads/2020/11/Aarti-Sangrah.pdf) |
| सरस्वती | आरती श्री सरस्वती जी | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/saraswati-mata/saraswati-mata-aarti.html?lang=hi&ck=1) · [Secondary](https://hindi.webdunia.com/aarti-chalisa/saraswati-aarti-117013000059_1.html) |
| वैष्णो देवी | आरती श्री वैष्णो देवी | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/vaishno-mata/vaishno-mata-aarti.html?lang=hi&ck=1) |
| गंगा | आरती श्री गंगाजी | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/ganga-mata/ganga-mata-aarti.html?lang=hi&ck=1) |
| गंगा | गंगा माता आरती | 12 | [Primary](https://www.drikpanchang.com/lyrics/aarti/ganga-mata/ganga-bhagiratha-nandini-aarti.html?lang=hi&ck=1) |
| अहोई | आरती अहोई माता की | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/ahoi-mata/ahoi-mata-aarti.html?lang=hi&ck=1) |
| एकादशी | एकादशी माता की आरती | 30 | [Primary](https://www.drikpanchang.com/lyrics/aarti/ekadashi/ekadashi-aarti.html?lang=hi&ck=1) |
| पार्वती | श्री पार्वती माता की आरती | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/parvati-mata/parvati-mata-aarti.html?lang=hi&ck=1) |
| ललिता | आरती ललिता माता की | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/lalita-mata/lalita-mata-aarti.html?lang=hi&ck=1) |
| तुलसी | श्री तुलसी जी की आरती | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/tulasi-mata/tulasi-mata-aarti.html?lang=hi&ck=1) |
| गायत्री | जयति जय गायत्री माता | 22 | [Primary](https://www.drikpanchang.com/lyrics/aarti/gayatri-mata/gayatri-mata-aarti.html?lang=hi&ck=1) |
| गायत्री | आरती श्री गायत्रीजी की | 12 | [Primary](https://www.drikpanchang.com/lyrics/aarti/gayatri-mata/gayatri-mata-aarti.html?lang=hi&ck=1) |
| शीतला | श्री शीतला माता की आरती | 22 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shitala-mata/shitala-mata-aarti.html?lang=hi&ck=1) |
| गौ माता | श्री गौमाताजी की आरती | 12 | [Primary](https://www.drikpanchang.com/lyrics/aarti/gau-mata/gau-mata-aarti.html?lang=hi&ck=1) |
| विन्ध्येश्वरी | श्री विन्ध्येश्वरी माता जी की आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/vindhyeshwari-mata/vindhyeshwari-mata-aarti.html?lang=hi&ck=1) |
| महाकाली | श्री महाकाली माता जी की आरती | 26 | [Primary](https://www.drikpanchang.com/lyrics/aarti/kali-mata/mahakali-mata-aarti.html?lang=hi&ck=1) |
| राधा | श्री राधा माता जी की आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shri-radha/shri-radha-aarti.html?lang=hi&ck=1) |
| राधा | देवी राधिका आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shri-radha/devi-radhika-aarti.html?lang=hi&ck=1) |
| अन्नपूर्णा | श्री अन्नपूर्णा माता जी की आरती | 6 | [Primary](https://www.drikpanchang.com/lyrics/aarti/annapurna-mata/annapurna-mata-aarti.html?lang=hi&ck=1) |
| बगलामुखी | श्री बगलामुखी माता जी की आरती | 11 | [Primary](https://www.drikpanchang.com/lyrics/aarti/bagalamukhi-mata/bagalamukhi-mata-aarti.html?lang=hi&ck=1) |
| नर्मदा | श्री नर्मदा माता जी की आरती | 14 | [Primary](https://www.drikpanchang.com/lyrics/aarti/narmada-mata/narmada-mata-aarti.html?lang=hi&ck=1) |
| शाकम्भरी | श्री शाकम्भरी माता जी की आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shakambhari-mata/shakambhari-mata-aarti.html?lang=hi&ck=1) |
| सीता | जानकी माता आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/sita-mata/janaki-mata-aarti.html?lang=hi&ck=1) |
| सीता | सीता माता आरती | 8 | [Primary](https://www.drikpanchang.com/lyrics/aarti/sita-mata/sita-mata-aarti.html?lang=hi&ck=1) |
| यमुना | यमुना माता आरती | 14 | [Primary](https://www.drikpanchang.com/lyrics/aarti/yamuna-mata/yamuna-mata-aarti.html?lang=hi&ck=1) |
| रामदेव | श्री रामदेव आरती | 10 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shri-ramdev/shri-ramdev-aarti.html?lang=hi&ck=1) |
| रविदास | आरती श्री रविदास जी की | 4 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shri-ravidas/shri-ravidas-aarti.html?lang=hi&ck=1) |
| गोरखनाथ | गोरख आरती | 9 | [Primary](https://www.drikpanchang.com/lyrics/aarti/shri-gorakha/shri-gorakha-aarti.html?lang=hi&ck=1) |
| भगवद् गीता | श्रीमद भगवद गीता आरती | 16 | [Primary](https://www.drikpanchang.com/lyrics/aarti/bhagavad-gita/bhagavad-gita-aarti.html?lang=hi&ck=1) |
