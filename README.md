# Hero Scroll Animation Project

## Overview
Yo! Yeh project ekdum modern aur high-end scroll-driven hero section ke liye banaya gaya hai. Isme advanced animations ka use kiya gaya hai jo user ke scroll behavior ke saath interact karte hain.

### Humne ye dir kyon banai hai? (Why?)
Is directory ko banane ka main reason yeh tha ki ek aisa playground mil sake jahan hum Next.js, Tailwind CSS, aur GSAP (GreenSock Animation Platform) ko ek saath use karke premium user experience create kar sakein. Yeh project specifically modern web trends, jaise smooth object movement aur bold typography, ko implement karne ke liye hai.

### Yeh kya kaam kar rahi hai? (What it does?)
- **GSAP Animations**: Page load hote hi headline aur stats ko mast tarike se animate karti hai.
- **ScrollTrigger**: Jaise hi user scroll karta hai, car image aur texts apni positions smooth tarike se change karte hain (parallax effects).
- **Responsive Design**: Tailwind CSS ki wajah se yeh mobile aur desktop dono par ekdum sahi chalti hai.
- **Premium Look**: Glassmorphism aur subtle gradients ka use karke ek elite aur clean feel deti hai.

### Iske na karte toh kya hota? (What if not?)
Agar yeh project/dir nahi hoti, toh:
1. Hume scrolling aur animation logic ko test karne ke liye ek alag aur saaf workspace nahi milta.
2. Direct production mein itne heavy animations test karna risky hota, performance issues aa sakte thhe.
3. GSAP aur Next.js ke integration ka ek solid reference miss ho jata jo aage kaam aa sakta hai.

---

## Important Files ka Overview

1. **[`app/page.tsx`](file:///c:/Users/mayan/vickey/hero-scroll-animation/app/page.tsx)**:
   - Yeh page ka main brain hai. Saare GSAP animations (Entrance Timeline aur ScrollTrigger) yahin likhe gaye hain. Car image aur headline bhi isi file mein handle hoti hain.

2. **[`app/layout.tsx`](file:///c:/Users/mayan/vickey/hero-scroll-animation/app/layout.tsx)**:
   - Yeh app ka main (shell) hai. Fonts (Inter) load karna aur website ka title/description define karna isi ka kaam hai.

3. **[`app/globals.css`](file:///c:/Users/mayan/vickey/hero-scroll-animation/app/globals.css)**:
   - Saari global styling aur Tailwind imports yahin hain. Page ka background color aur premium effects isi se control hote hain.

4. **[`package.json`](file:///c:/Users/mayan/vickey/hero-scroll-animation/package.json)**:
   - Isme sari important libraries (gsap, next, react, tailwind) aur project chalane ke scripts ki list hoti hai.

5. **[`tailwind.config.ts`](file:///c:/Users/mayan/vickey/hero-scroll-animation/tailwind.config.ts)**:
   - Tailwind ke custom colors aur themes ko extend karne ke liye yeh file use hoti hai.

---

*Umeed hai yeh README aapko project samajhne mein help karega!*

---

## Project Kaise Run Karein? (How to Run)

1. Pehle apne system mein **Node.js** install kar lijiye.
2. Is project folder (**vickey/hero-scroll-animation**) ko terminal ya command prompt mein open karein.
3. dependencies install karne ke liye yeh command chalayein: `npm install`
4. Jab installation khatam ho jaye, tab dev server start karein: `npm run dev`
5. Ab apna browser open karein aur `http://localhost:3000` par jayein.
6. Bas! Aapka project live ho jayega aur aap animations dekh payenge.
7. Kisi bhi error ke liye check karein ki Node version update hai ya nahi.
8. Stop karne ke liye terminal mein `Ctrl + C` dabayein.

---

## GitHub par code kaise bhejein? (Push to GitHub)

1. GitHub par account banakar ek **New Repository** create karein.
2. Terminal mein project folder ke andar `git init` command chalayein.
3. Files add karne ke liye: `git add .` (Check karlein ki `.gitignore` hai ya nahi).
4. Pehla commit karein: `git commit -m "Initial commit"`
5. Apne repo ko link karein: `git remote add origin [aapka-repo-link]`
6. Code push karein: `git push -u origin main` (ya master).

---

## Project Live Kaise Karein? (Hosting)

Next.js project ke liye **Vercel** sabse best platform hai:

1. [Vercel.com](https://vercel.com) par jayein aur GitHub se login karein.
2. **"Add New"** -> **"Project"** par click karein.
3. Apna GitHub repo select karke **"Import"** button dabayein.
4. Kuch settings change karne ki zaroorat nahi hai, bas **"Deploy"** par click karein.
5. 1 minute mein aapka project ek live URL par chalne lagega!
