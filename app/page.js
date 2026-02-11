'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Eye, Target, TrendingUp, TrendingDown, Mail, Lock, Calendar, RotateCcw, CheckCircle, Sparkles, BarChart3, DollarSign, Activity, Flame, Star, Award, ExternalLink, Play, Heart, MessageCircle, Share2, ShoppingCart, Music, Headphones, Camera, ChevronDown } from 'lucide-react';

const CENTxtApp = () => {
  const [currentTower, setCurrentTower] = useState(2);
  const [selectedFloor, setSelectedFloor] = useState(null);
  const [isZooming, setIsZooming] = useState(false);
  const [clickedPosition, setClickedPosition] = useState(null);
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showRental, setShowRental] = useState(false);
  const [duration, setDuration] = useState(7);
  const [autoRenew, setAutoRenew] = useState(true);
  const [balance, setBalance] = useState(1000);
  const [towers, setTowers] = useState([]);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [swipeProgress, setSwipeProgress] = useState(0);
  const [showStats, setShowStats] = useState(false);
  const containerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, time: 0 });
  const velocityRef = useRef(0);
  const touchThreshold = 80;
  const maxSwipe = 300;

  const configs = [
    { id: 'zero', name: 'ZERO', desc: 'Preview', floors: 1, base: 0, color: '#A855F7', gradient: 'from-purple-500 to-fuchsia-600' },
    { id: 'one', name: 'ONE', desc: 'Spotlight', floors: 1, base: 100, color: '#F59E0B', gradient: 'from-amber-500 to-orange-600' },
    { id: 'ten', name: 'TEN', desc: 'Elite', floors: 10, base: 50, color: '#EC4899', gradient: 'from-pink-500 to-rose-600' },
    { id: 'hundred', name: 'HUNDRED', desc: 'Classic', floors: 100, base: 10, color: '#3B82F6', gradient: 'from-blue-500 to-cyan-600' },
    { id: 'thousand', name: 'THOUSAND', desc: 'Infinite', floors: 1000, base: 1, color: '#10B981', gradient: 'from-emerald-500 to-teal-600' }
  ];

  const contentTypes = ['product', 'social-post', 'video', 'link', 'banner', 'music', 'photo-gallery'];
  const sampleBrands = ['Nike', 'Apple', 'Tesla', 'Netflix', 'Spotify', 'Airbnb', 'Amazon', 'PlayStation', 'Supreme', 'Adidas', 'Google', 'Adobe', 'Discord'];
  const sampleProducts = [
    { name: 'Air Max 97', category: 'Sneakers', brand: 'Nike' },
    { name: 'MacBook Pro', category: 'Tech', brand: 'Apple' },
    { name: 'Model S', category: 'Auto', brand: 'Tesla' },
    { name: 'Premium Plan', category: 'Streaming', brand: 'Spotify' },
    { name: 'AirPods Pro', category: 'Audio', brand: 'Apple' },
    { name: 'PS5 Console', category: 'Gaming', brand: 'PlayStation' }
  ];

  useEffect(() => {
    const generated = configs.map(cfg => ({
      ...cfg,
      floors: Array.from({ length: cfg.floors }, (_, i) => {
        const num = cfg.floors - i;
        const mult = Math.pow(1.05, (num / cfg.floors) * 100);
        const fixed = cfg.base * mult;
        const clicks = Math.floor(Math.random() * 500) + 50;
        const clickFee = clicks * 0.01;
        const views = Math.floor(clicks * 2.5);
        const trend = Math.random() - 0.5;
        const trendPercent = (trend * 50).toFixed(1);
        
        const contentType = contentTypes[Math.floor(Math.random() * contentTypes.length)];
        const brand = sampleBrands[Math.floor(Math.random() * sampleBrands.length)];
        const product = sampleProducts[Math.floor(Math.random() * sampleProducts.length)];
        
        let content = null;
        
        if (contentType === 'product') {
          content = {
            type: 'product',
            brand: product.brand,
            name: product.name,
            category: product.category,
            price: Math.floor(Math.random() * 500) + 50,
            image: `https://picsum.photos/seed/${num}-${cfg.id}/400/300`,
            cta: 'Shop Now',
            link: `https://${product.brand.toLowerCase()}.com/product/${num}`
          };
        } else if (contentType === 'social-post') {
          content = {
            type: 'social-post',
            brand,
            text: `Check out our latest ${['drop', 'release', 'collection', 'update'][Math.floor(Math.random() * 4)]}! 🔥`,
            likes: Math.floor(Math.random() * 10000) + 1000,
            comments: Math.floor(Math.random() * 500) + 50,
            shares: Math.floor(Math.random() * 200) + 20,
            image: `https://picsum.photos/seed/social-${num}/600/600`
          };
        } else if (contentType === 'video') {
          content = {
            type: 'video',
            brand,
            title: `New ${product.category} Launch`,
            description: 'Discover the future of innovation',
            duration: '0:' + (15 + Math.floor(Math.random() * 45)),
            thumbnail: `https://picsum.photos/seed/video-${num}/800/450`,
            views: (Math.random() * 100).toFixed(1) + 'K'
          };
        } else if (contentType === 'link') {
          content = {
            type: 'link',
            brand,
            title: `Exclusive ${['Deal', 'Offer', 'Promo', 'Sale'][Math.floor(Math.random() * 4)]}`,
            description: `Limited time only - ${Math.floor(Math.random() * 50) + 10}% off`,
            url: `${brand.toLowerCase()}.com/promo`,
            image: `https://picsum.photos/seed/link-${num}/600/400`
          };
        } else if (contentType === 'banner') {
          content = {
            type: 'banner',
            brand,
            headline: ['NEW ARRIVALS', 'FLASH SALE', 'LIMITED EDITION', 'COMING SOON'][Math.floor(Math.random() * 4)],
            subtext: `${product.category} Collection`,
            discount: Math.floor(Math.random() * 40) + 10
          };
        } else if (contentType === 'music') {
          content = {
            type: 'music',
            artist: brand,
            track: `${['Summer', 'Night', 'New', 'Love'][Math.floor(Math.random() * 4)]} ${['Vibes', 'Dreams', 'Wave', 'Song'][Math.floor(Math.random() * 4)]}`,
            album: 'Latest Release',
            plays: (Math.random() * 500).toFixed(0) + 'K',
            image: `https://picsum.photos/seed/music-${num}/600/600`
          };
        } else {
          content = {
            type: 'photo-gallery',
            brand,
            title: `${product.category} Showcase`,
            photos: 4,
            images: Array(4).fill(0).map((_, idx) => `https://picsum.photos/seed/gallery-${num}-${idx}/400/400`)
          };
        }
        
        return {
          id: `${cfg.id}-${num}`,
          number: num,
          tower: cfg.name,
          price: { 
            fixed: parseFloat(fixed.toFixed(2)), 
            clicks: parseFloat(clickFee.toFixed(2)), 
            total: parseFloat((fixed + clickFee).toFixed(2)) 
          },
          views,
          clicks,
          ctr: parseFloat((2 + Math.random() * 3).toFixed(1)),
          score: Math.floor(50 + (num / cfg.floors) * 50),
          revenue: parseFloat((clicks * 0.25).toFixed(2)),
          isRented: cfg.id === 'zero' || Math.random() > 0.7,
          trending: trend,
          trendPercent: parseFloat(trendPercent),
          rank: num,
          isHot: Math.random() > 0.85,
          isPremium: num / cfg.floors > 0.9,
          content: content
        };
      })
    }));
    setTowers(generated);
  }, []);

  const applyRubberBanding = (offset) => {
    const resistance = 0.5;
    
    if (offset > 0 && currentTower === 0) {
      return offset * resistance * (1 - offset / maxSwipe);
    }
    
    if (offset < 0 && currentTower === configs.length - 1) {
      return offset * resistance * (1 - Math.abs(offset) / maxSwipe);
    }
    
    return offset;
  };

  const handleTouchStart = (e) => {
    if (isTransitioning) return;
    
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now()
    };
    velocityRef.current = 0;
  };

  const handleTouchMove = (e) => {
    if (isTransitioning || !touchStartRef.current.x) return;
    
    const touch = e.touches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    
    if (Math.abs(deltaX) > 15) {
      if (Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
        e.preventDefault();
        
        const deltaTime = Date.now() - touchStartRef.current.time;
        velocityRef.current = deltaX / Math.max(deltaTime, 1);
        
        const limitedDelta = Math.max(-maxSwipe, Math.min(maxSwipe, deltaX));
        const rubberBanded = applyRubberBanding(limitedDelta);
        
        setSwipeOffset(rubberBanded);
        
        const progress = Math.abs(rubberBanded) / touchThreshold;
        setSwipeProgress(Math.min(progress, 1));
      }
    }
  };

  const handleTouchEnd = () => {
    if (isTransitioning || !touchStartRef.current.x) return;
    
    const velocity = velocityRef.current;
    const absVelocity = Math.abs(velocity);
    const absOffset = Math.abs(swipeOffset);
    
    const shouldChange = absOffset > touchThreshold || absVelocity > 0.5;
    
    if (shouldChange) {
      setIsTransitioning(true);
      
      if (swipeOffset > 0 && currentTower > 0) {
        setCurrentTower(prev => prev - 1);
        if (navigator.vibrate) navigator.vibrate(10);
      } else if (swipeOffset < 0 && currentTower < configs.length - 1) {
        setCurrentTower(prev => prev + 1);
        if (navigator.vibrate) navigator.vibrate(10);
      }
      
      setTimeout(() => {
        setIsTransitioning(false);
        setSwipeOffset(0);
        setSwipeProgress(0);
      }, 350);
    } else {
      setSwipeOffset(0);
      setSwipeProgress(0);
    }
    
    touchStartRef.current = { x: 0, y: 0, time: 0 };
    velocityRef.current = 0;
  };

  const handleFloorClick = (floor, event) => {
    if (Math.abs(swipeOffset) > 5) return;
    
    const rect = event.currentTarget.getBoundingClientRect();
    setClickedPosition({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height
    });
    
    setIsZooming(true);
    setShowStats(false);
    
    setTimeout(() => {
      setSelectedFloor(floor);
      setIsZooming(false);
    }, 400);
  };

  const handleCloseDetails = () => {
    setIsZooming(true);
    setSelectedFloor(null);
    setShowStats(false);
    
    setTimeout(() => {
      setIsZooming(false);
      setClickedPosition(null);
    }, 400);
  };

  const FullContentDisplay = ({ content, floor, cfg }) => {
    if (!content) return null;

    return (
      <div className="w-full h-full flex flex-col">
        {content.type === 'product' && (
          <div className="flex-1 flex flex-col">
            <div className="w-full aspect-[4/3] bg-zinc-900 rounded-2xl overflow-hidden mb-4">
              <img src={content.image} alt={content.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col">
              <div className="text-sm text-white/50 uppercase font-bold tracking-wide mb-2">{content.brand}</div>
              <h2 className="text-3xl font-black text-white mb-2">{content.name}</h2>
              <div className="text-lg text-white/70 mb-4">{content.category}</div>
              <div className="mt-auto">
                <div className="text-4xl font-black text-white mb-4">${content.price}</div>
                <button className={`w-full py-4 rounded-xl bg-gradient-to-r ${cfg.gradient} text-white font-bold text-lg shadow-2xl active:scale-95 transition-transform flex items-center justify-center gap-2`}>
                  <ShoppingCart className="w-5 h-5" />
                  {content.cta}
                </button>
              </div>
            </div>
          </div>
        )}

        {content.type === 'social-post' && (
          <div className="flex-1 flex flex-col">
            <div className="w-full aspect-square bg-zinc-900 rounded-2xl overflow-hidden mb-4">
              <img src={content.image} alt="Post" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold">
                {content.brand[0]}
              </div>
              <div className="text-xl font-bold text-white">{content.brand}</div>
            </div>
            <p className="text-lg text-white/90 mb-6">{content.text}</p>
            <div className="mt-auto flex items-center gap-6 text-white/70">
              <div className="flex items-center gap-2">
                <Heart className="w-6 h-6" />
                <span className="text-lg font-semibold">{(content.likes / 1000).toFixed(1)}K</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                <span className="text-lg font-semibold">{content.comments}</span>
              </div>
              <div className="flex items-center gap-2">
                <Share2 className="w-6 h-6" />
                <span className="text-lg font-semibold">{content.shares}</span>
              </div>
            </div>
          </div>
        )}

        {content.type === 'video' && (
          <div className="flex-1 flex flex-col">
            <div className="w-full aspect-video bg-zinc-900 rounded-2xl overflow-hidden mb-4 relative">
              <img src={content.thumbnail} alt={content.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center">
                  <Play className="w-10 h-10 text-black ml-1" fill="black" />
                </div>
              </div>
              <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-black/80 text-white text-sm font-bold">
                {content.duration}
              </div>
            </div>
            <div className="text-sm text-white/50 uppercase font-bold tracking-wide mb-2">{content.brand}</div>
            <h2 className="text-2xl font-black text-white mb-2">{content.title}</h2>
            <p className="text-base text-white/70 mb-4">{content.description}</p>
            <div className="flex items-center gap-2 text-white/60 mt-auto">
              <Eye className="w-5 h-5" />
              <span className="text-lg font-semibold">{content.views} views</span>
            </div>
          </div>
        )}

        {content.type === 'link' && (
          <div className="flex-1 flex flex-col">
            <div className="w-full aspect-[3/2] bg-zinc-900 rounded-2xl overflow-hidden mb-4">
              <img src={content.image} alt={content.title} className="w-full h-full object-cover" />
            </div>
            <div className="text-sm text-white/50 uppercase font-bold tracking-wide mb-2">{content.brand}</div>
            <h2 className="text-3xl font-black text-white mb-3">{content.title}</h2>
            <p className="text-lg text-white/80 mb-6">{content.description}</p>
            <div className="mt-auto">
              <button className={`w-full py-4 rounded-xl bg-gradient-to-r ${cfg.gradient} text-white font-bold text-lg shadow-2xl active:scale-95 transition-transform flex items-center justify-center gap-2`}>
                Visit {content.brand}
                <ExternalLink className="w-5 h-5" />
              </button>
              <div className="text-center text-sm text-white/40 mt-3">{content.url}</div>
            </div>
          </div>
        )}

        {content.type === 'banner' && (
          <div className={`flex-1 relative overflow-hidden rounded-2xl bg-gradient-to-br ${cfg.gradient} p-8 flex flex-col justify-between`}>
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h30v30H0zM30 30h30v30H30z' fill='%23fff'/%3E%3C/svg%3E")`
            }} />
            <div className="relative">
              <div className="text-xl font-black text-white/90 uppercase tracking-wider mb-4">{content.brand}</div>
              <h1 className="text-5xl font-black text-white uppercase tracking-tight leading-tight">{content.headline}</h1>
            </div>
            <div className="relative">
              <div className="text-xl text-white/90 mb-4">{content.subtext}</div>
              <div className="text-6xl font-black text-white">{content.discount}% OFF</div>
            </div>
          </div>
        )}

        {content.type === 'music' && (
          <div className="flex-1 flex flex-col">
            <div className="w-full aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl mb-4 flex items-center justify-center overflow-hidden">
              {content.image ? (
                <img src={content.image} alt={content.track} className="w-full h-full object-cover" />
              ) : (
                <Music className="w-32 h-32 text-white" />
              )}
            </div>
            <div className="text-sm text-white/50 uppercase font-bold tracking-wide mb-2 flex items-center gap-2">
              <Headphones className="w-4 h-4" />
              {content.artist}
            </div>
            <h2 className="text-3xl font-black text-white mb-2">{content.track}</h2>
            <div className="text-lg text-white/70 mb-6">{content.album}</div>
            <div className="mt-auto">
              <div className="text-xl text-white/60 mb-4">{content.plays} plays</div>
              <button className={`w-full py-4 rounded-xl bg-gradient-to-r ${cfg.gradient} text-white font-bold text-lg shadow-2xl active:scale-95 transition-transform flex items-center justify-center gap-2`}>
                <Play className="w-5 h-5" fill="white" />
                Listen Now
              </button>
            </div>
          </div>
        )}

        {content.type === 'photo-gallery' && (
          <div className="flex-1 flex flex-col">
            <div className="text-sm text-white/50 uppercase font-bold tracking-wide mb-2 flex items-center gap-2">
              <Camera className="w-4 h-4" />
              {content.brand}
            </div>
            <h2 className="text-2xl font-black text-white mb-4">{content.title}</h2>
            <div className="flex-1 grid grid-cols-2 gap-2">
              {content.images.map((img, idx) => (
                <div key={idx} className="bg-zinc-900 rounded-xl overflow-hidden aspect-square">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const FloorDetails = () => {
    if (!selectedFloor) return null;
    const cfg = configs[currentTower];
    const roi = ((selectedFloor.revenue - selectedFloor.price.total) / selectedFloor.price.total * 100).toFixed(0);
    const content = selectedFloor.content;
    const isRented = selectedFloor.isRented;

    // Logique d'affichage:
    // - Floor LOUÉ : contenu promo uniquement (pas de stats, pas de CTA)
    // - Floor DISPONIBLE + Non connecté : contenu promo + CTA "Sign in"
    // - Floor DISPONIBLE + Connecté : contenu promo + stats (collapsible) + CTA "Rent"

    return (
      <div className="fixed inset-0 z-50 bg-black/98 backdrop-blur-2xl flex flex-col animate-fade-in">
        {/* Header minimal */}
        <div className="flex-shrink-0 px-5 pt-5 pb-3">
          <div className="flex items-center justify-between mb-2">
            <button 
              onClick={handleCloseDetails} 
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95 transition-transform"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            
            <div className="flex items-center gap-2">
              {selectedFloor.isHot && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40">
                  <Flame className="w-3.5 h-3.5 text-orange-400" />
                </div>
              )}
              {selectedFloor.isPremium && (
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40">
                  <Star className="w-3.5 h-3.5 text-amber-400" />
                </div>
              )}
              <div className={`px-3 py-1.5 rounded-full bg-gradient-to-r ${cfg.gradient} text-white text-xs font-bold uppercase`}>
                #{selectedFloor.number}
              </div>
            </div>
          </div>
        </div>

        {/* Content principal - FULL SCREEN pour le contenu promo */}
        <div className="flex-1 overflow-y-auto px-5 pb-5">
          {content && <FullContentDisplay content={content} floor={selectedFloor} cfg={cfg} />}
          
          {!content && (
            <div className="h-full flex items-center justify-center">
              <div className="text-white/40 text-center">
                <div className="text-4xl mb-2">📢</div>
                <div className="text-sm">No promotional content</div>
              </div>
            </div>
          )}
        </div>

        {/* Stats section - UNIQUEMENT si: connecté ET floor NON loué */}
        {user && !isRented && (
          <div className="flex-shrink-0 border-t border-white/10 bg-gradient-to-t from-black via-black/98 to-transparent">
            <button 
              onClick={() => setShowStats(!showStats)}
              className="w-full px-5 py-3 flex items-center justify-between text-white/80 hover:text-white transition-colors"
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="text-sm font-semibold">View Performance Stats</span>
              </div>
              <ChevronDown className={`w-5 h-5 transition-transform ${showStats ? 'rotate-180' : ''}`} />
            </button>
            
            {showStats && (
              <div className="px-5 pb-5 space-y-3 animate-fade-in">
                {/* Performance Score */}
                <div className={`relative overflow-hidden rounded-xl p-4 bg-gradient-to-br ${cfg.gradient}`}>
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h40v40H0z' fill='none'/%3E%3Cpath d='M0 0h20v20H0zM20 20h20v20H20z' fill='%23fff'/%3E%3C/svg%3E")`
                  }} />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/90 text-xs font-bold uppercase tracking-wide">Performance Score</span>
                      <span className="text-white text-2xl font-black">{selectedFloor.score}/100</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-white/90 text-xs">
                      <div>
                        <div className="text-white/60 mb-0.5">Views</div>
                        <div className="font-bold">{selectedFloor.views.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-white/60 mb-0.5">CTR</div>
                        <div className="font-bold">{selectedFloor.ctr}%</div>
                      </div>
                      <div>
                        <div className="text-white/60 mb-0.5">ROI</div>
                        <div className="font-bold">+{roi}%</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: Eye, label: 'Daily Views', value: selectedFloor.views.toLocaleString() },
                    { icon: Target, label: 'Daily Clicks', value: selectedFloor.clicks },
                    { icon: Activity, label: 'Click Rate', value: `${selectedFloor.ctr}%` },
                    { icon: Award, label: 'Tower Rank', value: `#${selectedFloor.rank}` }
                  ].map((stat, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-3 backdrop-blur-xl">
                      <stat.icon className="w-3.5 h-3.5 text-white/40 mb-1.5" />
                      <div className="text-base font-bold text-white mb-0.5">{stat.value}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-wide">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Price */}
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/60 text-xs font-medium uppercase tracking-wide">Price per day</span>
                    <span className={`text-2xl font-black bg-gradient-to-r ${cfg.gradient} bg-clip-text text-transparent`}>
                      ${(selectedFloor.price.total * 100).toFixed(0)}
                    </span>
                  </div>
                  <div className="text-white/50 text-xs">
                    Base ${(selectedFloor.price.fixed * 100).toFixed(0)} + Performance ${(selectedFloor.price.clicks * 100).toFixed(0)}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CTA Bottom - UNIQUEMENT si floor disponible (loué = pas de CTA) */}
        {!isRented && (
          <div className="flex-shrink-0 p-5 border-t border-white/10 bg-black">
            {!user ? (
              <button
                onClick={() => setShowAuth(true)}
                className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-sm shadow-2xl active:scale-95 transition-transform"
              >
                Sign in to rent this floor
              </button>
            ) : (
              <button
                onClick={() => setShowRental(true)}
                className={`w-full py-3.5 rounded-xl bg-gradient-to-r ${cfg.gradient} text-white font-bold text-sm shadow-2xl active:scale-95 transition-transform`}
              >
                Rent Floor #{selectedFloor.number}
              </button>
            )}
          </div>
        )}

        {/* Floor loué : pas de CTA, juste le contenu promotionnel */}
      </div>
    );
  };

  const FloorContentPreview = ({ content, floor, cfg, isCurrent }) => {
    if (!content || floor.isRented) return null;

    return (
      <div className="absolute inset-0 p-3 overflow-hidden">
        {content.type === 'product' && (
          <div className="h-full flex gap-2">
            <div className="w-20 h-full bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
              <img src={content.image} alt={content.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-white/50 uppercase font-bold tracking-wide">{content.brand}</div>
                <div className="text-sm font-bold text-white truncate">{content.name}</div>
                <div className="text-xs text-white/60">{content.category}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-lg font-black text-white">${content.price}</div>
                <div className={`ml-auto px-2 py-1 rounded-md bg-gradient-to-r ${cfg.gradient} text-white text-[9px] font-bold uppercase flex items-center gap-1`}>
                  <ShoppingCart className="w-2.5 h-2.5" />
                  {content.cta}
                </div>
              </div>
            </div>
          </div>
        )}

        {content.type === 'social-post' && (
          <div className="h-full flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                {content.brand[0]}
              </div>
              <div className="text-xs font-bold text-white">{content.brand}</div>
            </div>
            <div className="text-xs text-white/80 mb-2 line-clamp-2">{content.text}</div>
            <div className="mt-auto flex items-center gap-3 text-[10px] text-white/50">
              <div className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                {(content.likes / 1000).toFixed(1)}K
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3" />
                {content.comments}
              </div>
              <div className="flex items-center gap-1">
                <Share2 className="w-3 h-3" />
                {content.shares}
              </div>
            </div>
          </div>
        )}

        {content.type === 'video' && (
          <div className="h-full flex gap-2">
            <div className="w-24 h-full bg-zinc-900 rounded-lg overflow-hidden flex-shrink-0 relative">
              <img src={content.thumbnail} alt={content.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                  <Play className="w-4 h-4 text-black ml-0.5" fill="black" />
                </div>
              </div>
              <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-white text-[9px] font-bold">
                {content.duration}
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-white/50 uppercase font-bold tracking-wide">{content.brand}</div>
                <div className="text-sm font-bold text-white line-clamp-2">{content.title}</div>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/60">
                <Eye className="w-3 h-3" />
                {content.views} views
              </div>
            </div>
          </div>
        )}

        {content.type === 'link' && (
          <div className="h-full flex flex-col justify-between p-1">
            <div>
              <div className="text-[10px] text-white/50 uppercase font-bold tracking-wide mb-1">{content.brand}</div>
              <div className="text-sm font-bold text-white mb-1">{content.title}</div>
              <div className="text-xs text-white/60">{content.description}</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-xs text-white/40">{content.url}</div>
              <ExternalLink className="w-3 h-3 text-white/40 ml-auto" />
            </div>
          </div>
        )}

        {content.type === 'banner' && (
          <div className={`h-full relative overflow-hidden rounded-lg bg-gradient-to-br ${cfg.gradient} p-3 flex flex-col justify-between`}>
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h30v30H0zM30 30h30v30H30z' fill='%23fff'/%3E%3C/svg%3E")`
            }} />
            <div className="relative">
              <div className="text-xs font-black text-white/90 uppercase tracking-wider">{content.brand}</div>
              <div className="text-lg font-black text-white uppercase tracking-tight leading-tight">{content.headline}</div>
            </div>
            <div className="relative">
              <div className="text-xs text-white/80">{content.subtext}</div>
              <div className="text-2xl font-black text-white mt-1">{content.discount}% OFF</div>
            </div>
          </div>
        )}

        {content.type === 'music' && (
          <div className="h-full flex gap-2">
            <div className="w-16 h-full bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Music className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-white/50 uppercase font-bold tracking-wide flex items-center gap-1">
                  <Headphones className="w-2.5 h-2.5" />
                  {content.artist}
                </div>
                <div className="text-sm font-bold text-white truncate">{content.track}</div>
                <div className="text-xs text-white/60">{content.album}</div>
              </div>
              <div className="text-xs text-white/50">{content.plays} plays</div>
            </div>
          </div>
        )}

        {content.type === 'photo-gallery' && (
          <div className="h-full flex flex-col">
            <div className="text-[10px] text-white/50 uppercase font-bold tracking-wide mb-1 flex items-center gap-1">
              <Camera className="w-2.5 h-2.5" />
              {content.brand}
            </div>
            <div className="text-sm font-bold text-white mb-2">{content.title}</div>
            <div className="grid grid-cols-2 gap-1 flex-1">
              {content.images.slice(0, 4).map((img, idx) => (
                <div key={idx} className="bg-zinc-800 rounded overflow-hidden">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const TowerView = ({ towerIndex, offset }) => {
    const tower = towers[towerIndex];
    const cfg = configs[towerIndex];
    
    if (!tower) return null;

    const isCurrent = towerIndex === currentTower;
    
    const parallaxFactor = isCurrent ? 1 : 0.7;
    const actualOffset = offset * parallaxFactor;
    
    let scale = 1;
    let opacity = 1;
    let blur = 0;
    
    if (!isCurrent) {
      const distance = Math.abs(actualOffset) / window.innerWidth;
      scale = 0.85 + (0.15 * (1 - distance));
      opacity = 0.4 + (0.6 * (1 - distance));
      blur = distance * 3;
    } else {
      const swipeAmount = Math.abs(swipeOffset) / maxSwipe;
      scale = 1 - (swipeAmount * 0.05);
      opacity = 1 - (swipeAmount * 0.2);
    }

    return (
      <div 
        className="absolute inset-0 overflow-y-auto overflow-x-hidden smooth-scroll"
        style={{ 
          transform: `translateX(${actualOffset}px) scale(${scale})`,
          opacity,
          filter: `blur(${blur}px)`,
          transition: isTransitioning ? 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)' : 'filter 0.2s ease-out',
          perspective: '1200px',
          perspectiveOrigin: 'center center',
          pointerEvents: isCurrent && !isTransitioning ? 'auto' : 'none'
        }}
      >
        <div 
          className="fixed inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${cfg.color}${isCurrent ? '15' : '08'} 0%, transparent 70%)`,
            opacity: isCurrent && !isZooming ? 1 : 0
          }}
        />

        <div className="min-h-[200vh] py-32 px-4">
          <div className="max-w-2xl mx-auto space-y-2">
            {tower.floors.map((floor, index) => {
              const progress = index / tower.floors.length;
              const minHeight = tower.floors.length === 1 ? '240px' : (floor.isRented ? '80px' : '140px');
              
              return (
                <div
                  key={floor.id}
                  onClick={(e) => isCurrent && handleFloorClick(floor, e)}
                  className={`
                    relative group
                    transition-all duration-300 ease-out
                    cursor-pointer
                    ${!isCurrent || isZooming ? 'pointer-events-none' : ''}
                  `}
                  style={{
                    transform: `
                      perspective(1200px)
                      rotateX(${progress * 1.5}deg)
                      scale(${1 - progress * 0.03})
                    `,
                    transformOrigin: 'center center',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  <div className={`
                    relative overflow-hidden rounded-2xl
                    transition-all duration-300
                    ${floor.isRented 
                      ? 'bg-gradient-to-br from-zinc-900/60 to-zinc-800/60 border border-zinc-700/30' 
                      : `bg-gradient-to-br from-black/60 to-black/40 border border-white/20 hover:border-white/40`
                    }
                    ${!floor.isRented && isCurrent ? 'hover:scale-[1.01] hover:shadow-2xl' : ''}
                  `}
                  style={{
                    backdropFilter: 'blur(20px)',
                    minHeight
                  }}>
                    <div className="absolute top-2 left-2 z-10 flex items-center gap-1">
                      <div className={`px-2 py-1 rounded-lg ${floor.isRented ? 'bg-zinc-800/80' : `bg-gradient-to-r ${cfg.gradient}`} backdrop-blur-xl border border-white/10`}>
                        <span className={`text-xs font-black ${floor.isRented ? 'text-zinc-500' : 'text-white'}`}>
                          #{floor.number}
                        </span>
                      </div>
                      
                      {!floor.isRented && floor.isHot && (
                        <div className="flex items-center gap-1 px-1.5 py-1 rounded-lg bg-orange-500/20 border border-orange-500/40 backdrop-blur-xl">
                          <Flame className="w-2.5 h-2.5 text-orange-400" />
                        </div>
                      )}
                      
                      {!floor.isRented && floor.isPremium && (
                        <div className="flex items-center gap-1 px-1.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 backdrop-blur-xl">
                          <Star className="w-2.5 h-2.5 text-amber-400" />
                        </div>
                      )}
                    </div>

                    {!floor.isRented && (
                      <div className="absolute top-2 right-2 z-10 flex items-center gap-1">
                        <div className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-xl border border-white/10 flex items-center gap-1.5">
                          <Eye className="w-3 h-3 text-white/60" />
                          <span className="text-xs text-white/80 font-semibold">{(floor.views / 1000).toFixed(1)}K</span>
                        </div>
                        
                        <div className={`px-2 py-1 rounded-lg flex items-center gap-1 backdrop-blur-xl border ${
                          floor.trending > 0 
                            ? 'bg-emerald-500/20 border-emerald-500/40' 
                            : 'bg-red-500/20 border-red-500/40'
                        }`}>
                          {floor.trending > 0 ? (
                            <TrendingUp className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <TrendingDown className="w-3 h-3 text-red-400" />
                          )}
                          <span className={`text-xs font-bold ${
                            floor.trending > 0 ? 'text-emerald-400' : 'text-red-400'
                          }`}>
                            {floor.trendPercent > 0 ? '+' : ''}{floor.trendPercent}%
                          </span>
                        </div>
                      </div>
                    )}

                    {!floor.isRented && floor.content && isCurrent && (
                      <FloorContentPreview content={floor.content} floor={floor} cfg={cfg} isCurrent={isCurrent} />
                    )}

                    {!floor.isRented && (
                      <div className="absolute bottom-2 right-2 z-10 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-xl border border-white/20">
                        <div className="text-base font-black text-white">
                          ${(floor.price.total * 100).toFixed(0)}
                          <span className="text-[10px] text-white/40 ml-0.5 font-normal">/day</span>
                        </div>
                      </div>
                    )}

                    {!floor.isRented && isCurrent && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                        
                        {floor.isPremium && (
                          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-60" />
                        )}

                        <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          <div className={`px-2.5 py-1 rounded-lg bg-gradient-to-r ${cfg.gradient} text-white text-[10px] font-bold uppercase tracking-wide shadow-lg`}>
                            View Content
                          </div>
                        </div>
                      </>
                    )}

                    {floor.isRented && (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-zinc-600 text-sm font-bold">RENTED</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const AuthModal = () => (
    <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-end animate-slide-up" onClick={() => setShowAuth(false)}>
      <div className="w-full bg-gradient-to-b from-zinc-900 to-black rounded-t-3xl p-5 pb-8 border-t border-white/10 max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-5" />
        
        <h2 className="text-xl font-black text-white mb-1">{authMode === 'login' ? 'Welcome Back' : 'Get Started'}</h2>
        <p className="text-white/50 text-xs mb-5">Join CENTxt advertising platform</p>

        <form onSubmit={(e) => {
          e.preventDefault();
          setUser({ email: e.target.email.value, balance });
          setShowAuth(false);
        }} className="space-y-3">
          <div>
            <label className="text-white/60 text-xs font-medium mb-1.5 block">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input name="email" type="email" required placeholder="you@company.com" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-3.5 py-3 text-sm text-white placeholder-white/30 focus:border-white/30 focus:outline-none transition-colors" />
            </div>
          </div>

          <div>
            <label className="text-white/60 text-xs font-medium mb-1.5 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input name="password" type="password" required placeholder="••••••••" className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-3.5 py-3 text-sm text-white placeholder-white/30 focus:border-white/30 focus:outline-none transition-colors" />
            </div>
          </div>

          <button type="submit" className="w-full py-3 rounded-xl bg-white text-black font-bold text-sm mt-4 active:scale-95 transition-transform">
            {authMode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <button onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} className="w-full text-center text-white/50 text-xs mt-3">
          {authMode === 'login' ? "Don't have an account?" : 'Already have an account?'}
        </button>
      </div>
    </div>
  );

  const RentalModal = () => {
    if (!selectedFloor || !user) return null;
    const total = selectedFloor.price.total * duration;
    const cfg = configs[currentTower];

    return (
      <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex items-end animate-slide-up" onClick={() => setShowRental(false)}>
        <div className="w-full bg-gradient-to-b from-zinc-900 to-black rounded-t-3xl p-5 pb-8 border-t border-white/10 max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
          <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-5" />
          
          <h2 className="text-xl font-black text-white mb-1">Configure Rental</h2>
          <p className="text-white/50 text-xs mb-5">Floor #{selectedFloor.number} • {cfg.name}</p>

          <div className="mb-5">
            <label className="text-white/60 text-xs font-medium mb-2 block">Duration</label>
            <div className="grid grid-cols-4 gap-2">
              {[7, 14, 21, 30].map(d => (
                <button key={d} onClick={() => setDuration(d)} className={`p-2.5 rounded-xl border-2 transition-all ${duration === d ? 'border-white bg-white/10' : 'border-white/10 bg-white/5'}`}>
                  <Calendar className={`w-3.5 h-3.5 mx-auto mb-1 ${duration === d ? 'text-white' : 'text-white/30'}`} />
                  <div className={`font-bold text-xs ${duration === d ? 'text-white' : 'text-white/40'}`}>{d}d</div>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-5 p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-white/60" />
              <div>
                <div className="text-white font-medium text-xs">Auto-Renew</div>
                <div className="text-white/40 text-[10px]">Renew automatically</div>
              </div>
            </div>
            <button onClick={() => setAutoRenew(!autoRenew)} className={`w-12 h-7 rounded-full transition-all ${autoRenew ? 'bg-white' : 'bg-white/20'}`}>
              <div className={`w-5 h-5 bg-black rounded-full transition-all ${autoRenew ? 'ml-6' : 'ml-1'}`} />
            </button>
          </div>

          <div className="mb-5 p-4 bg-white/5 border border-white/10 rounded-xl space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-white/60">Price/day</span>
              <span className="text-white font-semibold">${(selectedFloor.price.total * 100).toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-white/60">Duration</span>
              <span className="text-white font-semibold">{duration} days</span>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex justify-between">
              <span className="text-white font-bold text-sm">Total</span>
              <span className="text-white font-black text-lg">${(total * 100).toFixed(0)}</span>
            </div>
          </div>

          <button
            onClick={() => {
              if (balance < total) return;
              setBalance(b => b - total);
              setShowRental(false);
              setSelectedFloor(null);
            }}
            disabled={balance < total}
            className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all ${balance >= total ? 'bg-white text-black active:scale-95' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
          >
            {balance >= total ? 'Confirm Rental' : 'Insufficient Balance'}
          </button>
        </div>
      </div>
    );
  };

  const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 375;

  return (
    <div 
      className="h-screen bg-black flex flex-col overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-5 pb-3 border-b border-white/10 backdrop-blur-xl bg-black/98 z-30">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 className="text-lg font-black text-white tracking-tight">CENTxt</h1>
            <p className="text-[10px] text-white/40 uppercase tracking-wide">← Swipe to explore →</p>
          </div>
          {user ? (
            <div className="text-right">
              <div className="text-[10px] text-white/40 uppercase tracking-wide">Balance</div>
              <div className="text-sm font-bold text-white">${(balance * 100).toFixed(0)}</div>
            </div>
          ) : (
            <button onClick={() => setShowAuth(true)} className="px-4 py-1.5 rounded-xl bg-white text-black font-bold text-xs active:scale-95 transition-transform">
              Sign In
            </button>
          )}
        </div>

        {/* Preview cards */}
        <div className="flex items-center gap-2 mb-2">
          {configs.map((cfg, i) => {
            const isCurrent = i === currentTower;
            const isAdjacent = Math.abs(i - currentTower) === 1;
            
            if (!isCurrent && !isAdjacent) return null;
            
            return (
              <div
                key={cfg.id}
                className={`flex-1 transition-all duration-300 ${
                  isCurrent 
                    ? 'scale-100 opacity-100' 
                    : 'scale-90 opacity-50'
                }`}
              >
                <div className={`p-3 rounded-xl bg-gradient-to-r ${cfg.gradient} border ${
                  isCurrent ? 'border-white/40' : 'border-white/20'
                }`}>
                  <div className="text-white text-xs font-bold text-center mb-1">{cfg.name}</div>
                  <div className="text-white/60 text-[10px] text-center">{cfg.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Progress indicator */}
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all ${
              swipeOffset > 0 ? 'bg-gradient-to-r from-purple-500 to-fuchsia-600' : 'bg-gradient-to-r from-emerald-500 to-teal-600'
            }`}
            style={{
              width: `${swipeProgress * 100}%`,
              transition: isTransitioning ? 'width 0.3s ease-out' : 'width 0.1s linear'
            }}
          />
        </div>
        
        {/* Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-2">
          {configs.map((cfg, i) => (
            <div
              key={cfg.id}
              className={`transition-all ${
                i === currentTower 
                  ? 'w-6 h-1.5 rounded-full' 
                  : 'w-1.5 h-1.5 rounded-full'
              }`}
              style={{
                backgroundColor: i === currentTower ? cfg.color : 'rgba(255,255,255,0.2)'
              }}
            />
          ))}
        </div>
      </div>

      {/* Tower container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-hidden relative"
      >
        {/* Previous tower */}
        {currentTower > 0 && (
          <TowerView 
            towerIndex={currentTower - 1} 
            offset={-screenWidth + swipeOffset}
          />
        )}
        
        {/* Current tower */}
        <TowerView 
          towerIndex={currentTower} 
          offset={swipeOffset}
        />
        
        {/* Next tower */}
        {currentTower < configs.length - 1 && (
          <TowerView 
            towerIndex={currentTower + 1} 
            offset={screenWidth + swipeOffset}
          />
        )}

        {/* Zoom overlay */}
        {isZooming && clickedPosition && (
          <div 
            className="fixed bg-white/10 rounded-2xl z-40 animate-zoom-effect"
            style={{
              top: clickedPosition.top,
              left: clickedPosition.left,
              width: clickedPosition.width,
              height: clickedPosition.height
            }}
          />
        )}
      </div>

      {/* Modals */}
      {selectedFloor && !isZooming && <FloorDetails />}
      {showAuth && <AuthModal />}
      {showRental && <RentalModal />}

      <style>{`
        .smooth-scroll {
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
        }
        
        @keyframes zoom-effect {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.8;
          }
          100% {
            transform: scale(3);
            opacity: 0;
          }
        }
        
        .animate-zoom-effect {
          animation: zoom-effect 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        
        @keyframes slideUp {
          0% {
            transform: translateY(100%);
          }
          100% {
            transform: translateY(0);
          }
        }
        
        .animate-slide-up {
          animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default CENTxtApp;
