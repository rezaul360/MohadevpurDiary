# 📒 মহাদেবপুর জরুরি ডায়েরি

মহাদেবপুর উপজেলার সাধারণ মানুষের জন্য একটি আধুনিক, দ্রুত এবং অফলাইন-সক্ষম জরুরি
ফোনবুক অ্যাপ।

এই অ্যাপের মাধ্যমে ব্যবহারকারী খুব সহজেই বিভিন্ন সরকারি, বেসরকারি ও জরুরি সেবার
গুরুত্বপূর্ণ ফোন নম্বর খুঁজে পাবে এবং এক ট্যাপেই কল করতে পারবে।

---

## ✨ Features

- 📞 এক ট্যাপে সরাসরি ফোন কল
- 📂 ক্যাটাগরি ভিত্তিক ফোন নম্বর
- 🔍 দ্রুত তথ্য খুঁজে পাওয়া
- 📢 Firebase থেকে Notice Sync
- 📦 SQLite Offline Database
- ☁️ Firestore → SQLite Sync
- 📱 সুন্দর ও আধুনিক UI
- ⚡ দ্রুত Performance
- 📶 Offline Support
- 🔄 Repository Pattern Architecture

---

## 🛠️ Technology Stack

- Expo SDK 57
- React Native
- Expo Router
- TypeScript
- Firebase Firestore
- Expo SQLite
- NativeWind
- Lucide Icons

---

## 📂 Project Structure

```
app/
├── (tabs)/
├── details/
└── ...

src/
├── components/
├── config/
├── database/
├── repository/
├── services/
├── types/
└── utils/

assets/
```

---

## 🗄️ Database Architecture

```
Firestore
      │
      ▼
 Sync Service
      │
      ▼
SQLite Database
      │
      ▼
Repository Pattern
      │
      ▼
UI
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/your-username/mohadevpur-diary.git
```

### Install Dependencies

```bash
npm install
```

### Start Project

```bash
npx expo start
```

---

## 📱 Build

### Development Build

```bash
eas build --profile development --platform android
```

### Production Build

```bash
eas build --profile production --platform android
```

---

## 🔄 Data Flow

```
Firestore
      │
      ▼
Sync Service
      │
      ▼
SQLite
      │
      ▼
Repository
      │
      ▼
Screens
```

---

## 📦 Offline Support

অ্যাপটি প্রথমবার ইন্টারনেট সংযোগ থাকলে Firebase Firestore থেকে তথ্য সংগ্রহ করে
SQLite Database-এ সংরক্ষণ করে।

পরবর্তীতে ইন্টারনেট না থাকলেও ব্যবহারকারী সংরক্ষিত তথ্য ব্যবহার করতে পারবেন।

---

## 👨‍💻 Developer

**রেজাউল করিম**

Software Developer

📧 Email

rezaulkarim3162@gmail.com

🌐 Website

https://rezaul360.netlify.app/

🔗 Linktree

https://linktr.ee/rezaul360

🐙 GitHub

https://github.com/rezaul360

---

## ❤️ Vision

প্রযুক্তির মাধ্যমে মহাদেবপুর উপজেলার সাধারণ মানুষের দৈনন্দিন জীবনকে আরও সহজ,
দ্রুত এবং তথ্যসমৃদ্ধ করা।

---

## 📄 License

Copyright © 2026 Rezaul Karim

All Rights Reserved.
