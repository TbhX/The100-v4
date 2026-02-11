# CENTxt Platform 🚀

Revolutionary advertising platform with tower-based pricing and performance-driven metrics.

## 🎯 Features

- **5 Tower Types**: ZERO, ONE, TEN, HUNDRED, THOUSAND
- **7 Content Types**: Product, Social Post, Video, Link, Banner, Music, Photo Gallery
- **Smart Pricing**: Performance-based dynamic pricing
- **User Roles**: Visitors see content, logged-in users see stats + can rent
- **Smooth UX**: Parallax swipe, rubber banding, 60fps animations

## 🚀 Quick Deploy to Vercel

### Method 1: One-Click Deploy (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/VOTRE-USERNAME/centxt)

### Method 2: Manual Deploy

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Production Deploy**
```bash
vercel --prod
```

## 💻 Local Development

1. **Install dependencies**
```bash
npm install
```

2. **Run development server**
```bash
npm run dev
```

3. **Open browser**
```
http://localhost:3000
```

## 📁 Project Structure

```
centxt-platform/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Main app component
│   └── globals.css        # Global styles
├── public/                # Static assets
├── package.json           # Dependencies
├── next.config.js         # Next.js config
├── tailwind.config.js     # Tailwind config
└── README.md             # This file
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 + Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel
- **Language**: JavaScript

## 📱 Platform Logic

### Floor Display Logic

| Floor State | User Type | Content | Stats | CTA |
|------------|-----------|---------|-------|-----|
| **Rented** | Visitor | ✅ Full | ❌ | ❌ |
| **Rented** | Logged In | ✅ Full | ❌ | ❌ |
| **Available** | Visitor | ✅ Full | ❌ | "Sign In" |
| **Available** | Logged In | ✅ Full | ✅ Collapsible | "Rent" |

### Content Types

1. **Product** - E-commerce with CTA
2. **Social Post** - Instagram-style with engagement
3. **Video** - YouTube-style with play button
4. **Link** - Call-to-action with preview
5. **Banner** - Full-screen gradient ad
6. **Music** - Streaming service style
7. **Photo Gallery** - 4-image grid

## 🎨 Tower Configuration

```javascript
ZERO:     1 floor   | $0 base    | Purple
ONE:      1 floor   | $100 base  | Orange
TEN:      10 floors | $50 base   | Pink
HUNDRED:  100 floors| $10 base   | Blue
THOUSAND: 1000 floors| $1 base   | Green
```

## 📊 Pricing Model

```
Final Price = Base Price + Performance Fee
Performance Fee = Clicks × $0.01
```

## 🔧 Environment Variables

No environment variables required for basic deployment.

Optional for analytics:
```env
# .env.local
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

## 🚦 Build & Deploy

### Build locally
```bash
npm run build
```

### Start production server
```bash
npm start
```

### Deploy to Vercel
```bash
vercel --prod
```

## 📈 Performance

- ✅ 60fps animations
- ✅ GPU-accelerated transitions
- ✅ Optimized images (picsum.photos)
- ✅ Mobile-first responsive
- ✅ <100ms interaction time

## 🔐 Security

- ✅ No sensitive data in client
- ✅ CSP headers via Vercel
- ✅ HTTPS only
- ✅ XSS protection

## 📝 License

MIT

## 👨‍💻 Author

Created with ❤️ for revolutionary advertising

## 🙏 Credits

- Icons: [Lucide](https://lucide.dev)
- Images: [Picsum](https://picsum.photos)
- Framework: [Next.js](https://nextjs.org)
- Deployment: [Vercel](https://vercel.com)

---

**Ready to deploy?** Just run `vercel` in this directory! 🚀
