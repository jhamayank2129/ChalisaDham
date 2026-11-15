// Original editorial copy informed by the references in SEO-RESEARCH.md.
// Prayer editions remain exclusively in chalisa-texts.json.
export type ChalisaPageContent = { description: string; intro: string; summary: string; about: string[]; question: string; answer: string };
export const homeContent = {
  "title": "Chalisa Lyrics in Hindi - Hanuman, Shiv, Durga | DevPaath",
  "heading": "Chalisa Lyrics in Hindi",
  "description": "Hanuman, Shiv, Ganesh aur Durga ki Chalisa se lekar Om Jai Jagdish Hare tak, 10 Chalisa aur 69 Aarti ke poore Hindi lyrics DevPaath par padhein.",
  "intro": "Hanuman Chalisa se Om Jai Jagdish Hare tak, apni pasand ka paath yahan padhein. Ghar ki puja aur roz ke paath ke liye 10 Chalisa aur 69 Aartiyan."
};
export const chalisaPageContent: Record<string, ChalisaPageContent> = {
  "hanuman-chalisa": {
    "description": "Hanuman Chalisa ke poore Hindi lyrics padhein. Goswami Tulsidas ki rachna, shuruaati dohon se lekar 40 chaupaiyon aur aakhri dohe tak, ek jagah.",
    "intro": "Goswami Tulsidas ki Hanuman Chalisa, shuruaati dohon se aakhri dohe tak. Neeche poora Hindi paath diya hai.",
    "summary": "Hanuman ji ke dohe aur chaupaiyan",
    "about": [
      "Hanuman Chalisa mein Hanuman ji ke bal, buddhi aur Shri Ram ke prati unki bhakti ka varnan hai. Unki seva, vinamrata aur Ram-kaaj ke liye samarpan is paath ka mukhya bhaav hai.",
      "Paath do dohon se shuru hota hai. Uske baad 40 chaupaiyan aur ant mein ek doha hai, jismein Shri Ram, Lakshman aur Sita ji ke saath Hanuman ji ko hriday mein basne ki prarthana ki gayi hai."
    ],
    "question": "Hanuman Chalisa mein kitni chaupaiyan hain?",
    "answer": "Ismein 40 chaupaiyan hain. Shuruaat ke do dohe aur ant ka ek doha inse alag hain. Yahan sabhi bhaag poore kram mein diye gaye hain."
  },
  "shiv-chalisa": {
    "description": "Shiv Chalisa ke poore Hindi lyrics, dohe aur chaupaiyon ke saath padhein. Roz ki puja aur Maha Shivaratri par Mahadev ki stuti ka poora paath yahan hai.",
    "intro": "Shiv ji ki Chalisa dohe aur chaupaiyon ke saath padhein. Neeche Mahadev ki stuti ka poora Hindi paath hai.",
    "summary": "Mahadev ki stuti aur Hindi paath",
    "about": [
      "Shiv Chalisa mein Mahadev ki mahima aur unki kripa ka varnan hai. Girijapati aur Neelkanth ke roop mein unka smaran kiya gaya hai. Shuruaati dohe aur aakhri panktiyon mein Ayodhyadas ka naam aata hai.",
      "Bhakt ise roz ki puja aur Maha Shivaratri jaise avsaron par padhte hain. Yahan paath Ganesh ji ke smaran se shuru hota hai aur samapan ke dohon tak poora diya gaya hai."
    ],
    "question": "Shiv Chalisa ka paath kahan se shuru hota hai?",
    "answer": "Yahan paath Ganesh ji ke smaran wale dohe se shuru hota hai. Phir Shiv ji ki stuti ki chaupaiyan hain aur ant mein samapan ke dohe."
  },
  "ganesh-chalisa": {
    "description": "Ganesh Chalisa ke poore Hindi lyrics, dohe aur chaupaiyon ke saath padhein. Ganpati ji ki vandana aur unki mahima ka paath shuru se ant tak yahan hai.",
    "intro": "Ganpati ji ki Chalisa ka poora Hindi paath padhein. Shuruaati doha, chaupaiyan aur ant ke dohe neeche diye hain.",
    "summary": "Ganpati Bappa ki stuti aur dohe",
    "about": [
      "Ganesh Chalisa mein Ganpati ji ki vandana aur unki mahima ka varnan hai. Unhe Girijalal, Gajbadan aur Ganraj kehkar yaad kiya gaya hai. Paath ki shuruaat mangal aur kripa ki prarthana se hoti hai.",
      "Ganesh ji ki ek se zyada Chalisayein milti hain. Yahan shuruaati dohe, chaupaiyon aur ant ke dohon wala paath diya hai. Apni pustak se milate samay pehle dohe aur pehli chaupai ko dekh sakte hain."
    ],
    "question": "Ganesh Chalisa ke alag paath kyun milte hain?",
    "answer": "Ganesh ji ko samarpit alag-alag Chalisayein aur unke prachalit paath hain. Isliye shuruaat ke bol, kuchh shabd ya dohrav alag mil sakte hain."
  },
  "durga-chalisa": {
    "description": "Durga Chalisa ke poore Hindi lyrics padhein. Navratri ki puja aur roz ke paath ke liye Maa Durga, Amba aur Bhavani ki stuti ki sabhi chaupaiyan yahan hain.",
    "intro": "Maa Durga ki stuti ka poora Hindi paath padhein. Navratri ki puja ho ya roz ka paath, sabhi chaupaiyan neeche milengi.",
    "summary": "Maa Durga ki sampoorn stuti",
    "about": [
      "Durga Chalisa mein Maa Durga ke roopon, unki shakti aur bhakton ke prati karuna ka varnan hai. Maa ko Amba, Jagadamba aur Bhavani jaise naamon se yaad kiya gaya hai.",
      "Navratri, Durga Puja aur roz ki Devi-prarthana mein bhi yeh paath padha jaata hai. Yahan sabhi chaupaiyan ek hi jagah di gayi hain."
    ],
    "question": "Durga Chalisa kab padhi jaati hai?",
    "answer": "Bhakt ise Navratri, Durga Puja aur roz ki prarthana mein padhte hain. Samay aur puja ka tareeka ghar ki parampara ke hisaab se alag ho sakta hai."
  },
  "ram-chalisa": {
    "description": "Ram Chalisa ke poore Hindi lyrics padhein. Ram Navami aur roz ki puja ke liye Shri Ram ki stuti, chaupaiyon aur samapan ke dohon ke saath yahan hai.",
    "intro": "Shri Ram ki Chalisa ka poora Hindi paath padhein. Chaupaiyon ke baad samapan ke dono dohe bhi diye gaye hain.",
    "summary": "Shri Ram ki stuti aur samapan dohe",
    "about": [
      "Ram Chalisa mein Shri Ram ko Raghubir aur Raghunath kehkar yaad kiya gaya hai. Unki kripa ki prarthana ke saath Hanuman ji aur Ram-bhakti ka varnan bhi milta hai.",
      "Bhakt ise Ram Navami aur roz ki puja mein padhte hain. Yahan paath seedhe chaupaiyon se shuru hota hai aur do dohon ke saath samaapt hota hai."
    ],
    "question": "Ram Chalisa mein Shri Ram ke kaunse naam aate hain?",
    "answer": "Shri Ram ko Raghubir aur Raghunath kehkar yaad kiya gaya hai. In naamon ke saath unki kripa aur bhakton ki sahayata ka varnan hai."
  },
  "krishna-chalisa": {
    "description": "Krishna Chalisa ke poore Hindi lyrics padhein. Janmashtami aur roz ki puja ke liye Kanhaiya ki stuti, shuruaati dohon se lekar aakhri dohe tak yahan hai.",
    "intro": "Shri Krishna ki Chalisa dohe aur chaupaiyon ke saath padhein. Kanhaiya ki stuti ka poora Hindi paath neeche diya hai.",
    "summary": "Shri Krishna ki leelaon ka smaran",
    "about": [
      "Krishna Chalisa mein Kanhaiya ke roop, unki leelaon aur bhakton ke prati prem ka smaran hai. Unhe Yadunandan, Devaki Nandan aur Nand ke dulare kehkar yaad kiya gaya hai.",
      "Paath mein Govardhan, Sudama aur Arjun ko diye Gita ke gyaan ka bhi zikr hai. Janmashtami aur roz ki Krishna-prarthana mein ise padha jaata hai."
    ],
    "question": "Krishna Chalisa mein kin leelaon ka zikr hai?",
    "answer": "Ismein Krishna ji ki baal leelaon, Govardhan aur Sudama se jude prasang hain. Arjun ko diye Gita ke gyaan ka bhi smaran kiya gaya hai."
  },
  "saraswati-chalisa": {
    "description": "Saraswati Chalisa ke poore Hindi lyrics padhein. Maa Saraswati se vidya, buddhi aur gyaan ki prarthana, shuruaati dohon aur samapan ke dohon ke saath.",
    "intro": "Maa Saraswati ki Chalisa ka poora Hindi paath padhein. Is vandana mein Maa se vidya, buddhi aur gyaan ki prarthana hai.",
    "summary": "Vidya aur buddhi ki prarthana",
    "about": [
      "Saraswati Chalisa mein Maa se vidya, buddhi aur gyaan ki prarthana ki gayi hai. Veena aur hans ke saath unke roop ka varnan milta hai. Maa ko Amba aur Jagadamba bhi kaha gaya hai.",
      "Yahan shuruaat ke dohe, chaupaiyan aur ant ke dohe poore kram mein diye hain."
    ],
    "question": "Saraswati Chalisa mein kis baat ki prarthana hai?",
    "answer": "Maa Saraswati se vidya, buddhi, gyaan aur kripa ki prarthana hai. Bhakti aur vinamrata ke saath Maa ko yaad karna is paath ka mukhya bhaav hai."
  },
  "lakshmi-chalisa": {
    "description": "Lakshmi Chalisa ke poore Hindi lyrics padhein. Maa Lakshmi ki stuti aur kripa ki prarthana, shuruaati dohe, soratha, chaupaiyon aur ant ke dohon ke saath.",
    "intro": "Maa Lakshmi ki Chalisa ka poora Hindi paath padhein. Dohe, soratha aur chaupaiyan apne kram mein neeche diye hain.",
    "summary": "Maa Lakshmi ka doha, soratha aur paath",
    "about": [
      "Lakshmi Chalisa mein Maa Lakshmi ki stuti aur unki kripa ki prarthana hai. Maa ko Sindhu Suta aur Jagadambika kehkar yaad kiya gaya hai. Gyaan, buddhi aur daya ki vinati bhi is paath mein milti hai.",
      "Yahan paath ek dohe aur soratha se shuru hota hai. Phir chaupaiyan aur ant mein samapan ke dohe hain."
    ],
    "question": "Lakshmi Chalisa mein soratha kahan hai?",
    "answer": "Shuruaati dohe ke turant baad soratha diya hai. Uske baad chaupaiyan shuru hoti hain. Har bhaag ka naam paath ke upar likha hai."
  },
  "shani-chalisa": {
    "description": "Shani Chalisa ke poore Hindi lyrics padhein. Shri Shani Dev ki stuti, Ganesh ji ke smaran wale dohe se shuru hokar chaupaiyon aur ant ke dohe tak.",
    "intro": "Shri Shani Dev ki Chalisa ka poora Hindi paath padhein. Shuruaati dohe, chaupaiyan aur ant ka doha neeche diya hai.",
    "summary": "Shani Dev ki stuti aur dohe",
    "about": [
      "Shani Chalisa mein Shani Dev ki stuti aur unki kripa ki prarthana hai. Unhe Ravi Tanay aur Chhaya Nandan kehkar yaad kiya gaya hai. Paath mein unse judi paramparik kathao ka bhi zikr milta hai.",
      "Shuruaat mein Ganesh ji ka smaran aur Shani Dev se vinati hai. Uske baad chaupaiyan aur ant mein ek doha diya gaya hai."
    ],
    "question": "Shani Chalisa ki shuruaat kis smaran se hoti hai?",
    "answer": "Pehle dohe mein Ganesh ji ka smaran hai. Agle dohe mein Shani Dev se vinati ki gayi hai. Phir unki stuti ki chaupaiyan shuru hoti hain."
  },
  "vishnu-chalisa": {
    "description": "Vishnu Chalisa ke poore Hindi lyrics padhein. Bhagwan Vishnu ki mahima aur Shri Hari ki kripa ki prarthana, shuruaati dohe aur sabhi chaupaiyon ke saath.",
    "intro": "Bhagwan Vishnu ki Chalisa ka poora Hindi paath padhein. Shuruaati dohe ke baad Shri Hari ki stuti ki chaupaiyan di gayi hain.",
    "summary": "Bhagwan Vishnu aur Shri Hari ki stuti",
    "about": [
      "Vishnu Chalisa mein Bhagwan Vishnu ki mahima aur unki kripa ka varnan hai. Peetambar, Baijanti mala, shankh, chakra aur gada ke saath unke roop ko yaad kiya gaya hai.",
      "Yahan paath ek dohe se shuru hota hai. Uske baad sabhi chaupaiyan kram se di gayi hain."
    ],
    "question": "Vishnu Chalisa mein Bhagwan Vishnu ka kaisa varnan hai?",
    "answer": "Paath mein peetambar, Baijanti mala aur shankh, chakra, gada ke saath Bhagwan Vishnu ka varnan hai. Bhakton ki raksha aur Shri Hari ki kripa ka bhi smaran hai."
  }
};
