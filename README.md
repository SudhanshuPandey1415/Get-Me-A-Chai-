# 🍵 Get Me a Chai

A professional crowdfunding platform for creators to receive support from their fans "one chai at a time". Built with Next.js, Tailwind CSS, MongoDB, and Razorpay.

![Banner](public/tea.gif)

## 🚀 Features

- **Creator Profiles**: Custom landing pages for creators to showcase their work.
- **Support with Chai**: Fans can support creators by buying them a "chai" (donations).
- **Dashboard**: Creators can manage their profile, bio, and payment settings.
- **Razorpay Integration**: Secure payment gateway for processing transactions.
- **NextAuth Integration**: Secure login with GitHub.
- **Search**: Discover your favorite creators easily.

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), Tailwind CSS, Framer Motion
- **Backend**: Next.js Server Actions, MongoDB (Mongoose)
- **Authentication**: NextAuth.js (GitHub Provider)
- **Payments**: Razorpay
- **Icons**: Lucide React
- **Notifications**: React Toastify

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/get-me-a-chai.git
   cd get-me-a-chai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env.local` file in the root directory and add the following (refer to `.env.example`):
   ```env
   GITHUB_ID=...
   GITHUB_SECRET=...
   NEXT_PUBLIC_KEY_ID=...
   KEY_SECRET=...
   NEXT_PUBLIC_URL=http://localhost:3000
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=...
   MONGO_URI=...
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👤 Author

**Sudhanshu Pandey**
- GitHub: [@Sudhanshu-Pandey](https://github.com/Sudhanshu-Pandey)

---
Developed with ❤️ by Sudhanshu Pandey.
