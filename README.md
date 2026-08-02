# वानखेडे कोचिंग क्लासेस — संकेतस्थळ

आनंद नगर रोड, वसंत नगर, नांदेड — ४३१६०२.
React 18 · Vite 5 · Tailwind CSS 3 · lucide-react. इतर कोणतीही runtime dependency नाही.

निर्मिती : **Shiv Solutions**

---

## स्थानिक पातळीवर चालवण्यासाठी

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview
```

## Vercel वर deploy करण्यासाठी

GitHub repo मध्ये push करा → Vercel वर **Add New Project** → repo import करा.
Vercel आपोआप Vite ओळखते (`npm run build` → `dist`). `vercel.json` मध्ये SPA rewrite आणि
`/img`, `/assets` साठी cache headers आधीच दिलेले आहेत. डेमोसाठी कोणतेही environment variable लागत नाही.

CLI : `npm i -g vercel && vercel --prod`

---

## भाषा

संपूर्ण UI मराठीत आहे — नेव्हिगेशन, बटणे, फॉर्मची लेबले, चुकांचे संदेश, हॉल तिकीट आणि फूटर.
आकडे देवनागरीत दाखवले जातात (१२ वर्षे, ९९.६०%, १ मार्च २०२६). `src/data/site.js` मधील
`mr()` हे छोटे फंक्शन इंग्रजी अंकांचे देवनागरी अंकांत रूपांतर करते — जागांची संख्या,
बैठक क्रमांक अशा गणना केलेल्या आकड्यांसाठी ते वापरले आहे.

फक्त CBSE, NEET, WhatsApp हे शब्द इंग्रजीत ठेवले आहेत, कारण तेच प्रचलित आहेत.

---

## रंग व अक्षरे

रंग संस्थेच्या लोगोमधूनच घेतले आहेत :

| टोकन | रंग | कुठून |
|---|---|---|
| `maroon` | `#7F1D1D` | लोगोची लाल कडा |
| `gold` | `#D4A24C` | ट्रॉफी |
| `leaf` | `#3A7D44` | हिरवी रिबन |
| `cream` | `#FCF8F1` | कागद |

अक्षरे : **Rozha One** (मथळे — उंच, ठसठशीत देवनागरी), **Mukta** (मजकूर व UI),
**Khand** (मोठे आकडे — टक्केवारी, फोन नंबर, जागा).

---

## तयार असलेली खरी छायाचित्रे

`public/img/` मधील सर्व फाइल्स तुम्ही दिलेल्या साहित्यातूनच काढल्या आहेत :

| फाइल | कुठून |
|---|---|
| `logo.png` | भिंतीवरील लोगो — मागील पार्श्वभूमी काढून, कडा साफ करून |
| `favicon.png` | तोच लोगो, १८० px चौकोनी |
| `topper-naman.jpg` | प्रथम क्रमांक सत्कार छायाचित्र |
| `topper-varad.jpg` | द्वितीय क्रमांक सत्कार छायाचित्र |
| `hero-felicitation.jpg` | मुख्यपृष्ठासाठी रुंद क्रॉप |
| `motorcycle.png` | जाहिरात पोस्टरमधून, पार्श्वभूमी काढून |
| `laptop.png` | जाहिरात पोस्टरमधून, पार्श्वभूमी काढून |

### उरलेली छायाचित्रे भरण्यासाठी

गॅलरीतील सहा चौकटी अजून रिकाम्या आहेत. फाइल `public/img/` मध्ये ठेवा आणि
`src/data/site.js` → `GALLERY` मधील त्या नोंदीत `src` टाका. आकार आधीच ठरलेले असल्याने
मांडणी हलणार नाही. सुचवलेला आकार : गॅलरी १४००×९०० , प्रत्येक फाइल ३०० KB पेक्षा कमी.

---

## मजकूर कुठे बदलायचा

| काय | कुठे |
|---|---|
| पत्ता, फोन, WhatsApp, सोशल लिंक | `src/data/site.js` → `SANSTHA` |
| बॅचची नावे, तारखा, जागा | `BATCHES` |
| हुशार विद्यार्थी, टक्केवारी, विषयनिहाय गुण | `HUSHAR` |
| बक्षिसांची माहिती | `BAKSHISE` |
| गॅलरीतील छायाचित्रे व मथळे | `GALLERY` |
| शिष्यवृत्ती परीक्षेचे तपशील | `PARIKSHA` |
| पालकांचे अभिप्राय | `ABHIPRAY` |
| फिरती पट्टी (ticker) | `TICKER` |
| रंग व अक्षरे | `tailwind.config.js` |
| Title, meta description, schema.org | `index.html` |

---

## MERN backend जोडणी

एकच write endpoint आहे — शिष्यवृत्ती नोंदणी फॉर्म.
`src/components/Shishyavrutti.jsx` → `submit()` मध्ये खरी API call आधीच comment स्वरूपात लिहिली आहे :

```js
const res = await fetch(`${import.meta.env.VITE_API_URL}/api/scholarship/register`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
const data = await res.json();
setTicket({ ...form, id: data.ticketId, seat: data.seatNo });
```

Vercel → Settings → Environment Variables मध्ये `VITE_API_URL` टाका आणि Express च्या
CORS मध्ये Vercel चे domain परवानगी द्या. `QrNaksha` सध्या ठराविक नक्षी काढते —
backend कडून खरी हॉल तिकीट लिंक मिळाल्यावर `qrcode.react` वापरा.

`src/data/site.js` मधील बाकीचे प्रत्येक export एका collection शी जुळते. import च्या जागी
fetch टाकले की components मध्ये काहीच बदलावे लागत नाही.

---

## तांत्रिक तपशील

- सुमारे ६२ KB gzipped JS, ६.६ KB gzipped CSS
- सर्व छायाचित्रे मिळून सुमारे २५० KB, कायमस्वरूपी cache
- गॅलरी keyboard ने चालते (`Esc`, `←`, `→`), icon बटणांना ARIA label
- `prefers-reduced-motion` चालू असल्यास सर्व animation बंद होते
- `EducationalOrganization` JSON-LD मध्ये मराठी नाव, पत्ता व तिन्ही फोन नंबर आहेत;
  domain जोडल्यावर `index.html` मधील canonical URL बदला
