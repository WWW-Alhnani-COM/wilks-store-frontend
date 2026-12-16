'use client';
import { useMemo, useState } from 'react';
const products = [
{id:1,name:'عقد اللؤلؤ الناعم',category:'قلادات',price:89,image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=85&w=700&auto=format&fit=crop',tag:'الأكثر طلباً'},
{id:2,name:'سوار الخرز الوردي',category:'أساور',price:55,image:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=85&w=700&auto=format&fit=crop',tag:'جديد'},
{id:3,name:'طقم لمعة يومية',category:'أطقم',price:129,image:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=85&w=700&auto=format&fit=crop'},
{id:4,name:'قلادة الورد الذهبي',category:'قلادات',price:75,image:'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=85&w=700&auto=format&fit=crop',tag:'اختيارنا'},
{id:5,name:'أساور بتفاصيل ملونة',category:'أساور',price:49,image:'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=85&w=700&auto=format&fit=crop'},
{id:6,name:'عقد كلاسيكي',category:'قلادات',price:95,image:'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=85&w=700&auto=format&fit=crop'},
{id:7,name:'طقم أناقة',category:'أطقم',price:145,image:'https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=85&w=700&auto=format&fit=crop'},
{id:8,name:'سوار اللؤلؤ',category:'أساور',price:62,image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=85&w=700&auto=format&fit=crop'}
];
export default function Home(){
 const [category,setCategory]=useState('الكل'); const [cart,setCart]=useState<number[]>([]); const [cartOpen,setCartOpen]=useState(false); const [slideIndex,setSlideIndex]=useState(0); const [videoIndex,setVideoIndex]=useState(0); const [videoStarted,setVideoStarted]=useState(false);
 const shown=useMemo(()=>category==='الكل'?products:products.filter(p=>p.category===category),[category]);
 const add=(id:number)=>setCart(v=>[...v,id]);
 return <main>
  <div className="topbar">توصيل لجميع المدن • لأن جمالك يستحق الأناقة</div>
  <header className="container nav"><a className="logo" href="#">WILKS <span style={{color:'#C7A45B'}}>STORE</span></a><nav className="navlinks"><a href="#home">الرئيسية</a><a href="#shop">تسوقي الآن</a><a href="#about">قصتنا</a><a href="#contact">تواصل معنا</a></nav><div style={{display:'flex',gap:14,alignItems:'center'}}><button className="iconbtn" aria-label="السلة" onClick={()=>setCartOpen(!cartOpen)}>♡ <sup>{cart.length}</sup></button><a href="#shop" className="iconbtn">⌕</a></div></header>
  
  
  <section className="featured-strip" aria-label="منتجات مميزة"><div className="featured-heading"><span>مختارات WILKS</span><span className="featured-line"/></div><div className="marquee-window"><div className="marquee-track">{[...products,...products].map((p,i)=><a className="marquee-product" href="#shop" key={i} aria-hidden={i>=products.length}><img src={p.image} alt="" /><span className="marquee-info"><b>{p.name}</b><small>{p.price} ر.س</small></span><span className="marquee-star">✦</span></a>)}</div></div></section>
  {cartOpen&&<div className="container" style={{textAlign:'left',padding:'10px 0'}}>عدد القطع في السلة: {cart.length} <button onClick={()=>setCartOpen(false)}>إغلاق</button></div>}
  <section id="home" className="hero"><div className="container"><div style={{maxWidth:570}}><p style={{letterSpacing:3,fontSize:12}}>WILKS STORE — ACCESSORIES</p><h1 style={{fontSize:'clamp(38px,6vw,68px)',lineHeight:1.35,margin:'18px 0'}}><span className="serif" style={{fontWeight:400}}>Elegance</span><br/>تفاصيل صغيرة…<br/>تصنع فرقاً كبيراً</h1><p style={{lineHeight:2,color:'#f4e9e7',maxWidth:440}}>اختاري القطعة التي تشبهك، واكملي أناقتك بلمسات صُممت لتليق بك.</p><div style={{display:'flex',gap:12,marginTop:28}}><a className="primary" href="#shop">تسوقي المجموعة</a><a className="outline" href="#about">اكتشفي WILKS</a></div></div></div></section>
  
  
  <section className="showcase-section" aria-label="فيديوهات المجوهرات">
   <div className="container">
    <div className="jewelry-video-title">WILKS STORE</div>
    <div className="jewelry-video-card">
     {videoStarted ? <iframe
      key={videoIndex}
      src={videoIndex===0 ? "https://www.youtube-nocookie.com/embed/yI1nreIjuqA?autoplay=1&mute=1&loop=1&playlist=yI1nreIjuqA&controls=0&modestbranding=1&rel=0" : "https://www.youtube-nocookie.com/embed/qvIR2orv7jo?autoplay=1&mute=1&loop=1&playlist=qvIR2orv7jo&controls=0&modestbranding=1&rel=0"}
      title="فيديو عرض المجوهرات"
      allow="autoplay; encrypted-media; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
     /> : <button className="jewelry-video-cover" onClick={()=>setVideoStarted(true)} aria-label="تشغيل فيديو المجوهرات">
      <img src="/images/Wilks-store-video-cover.jpg" alt="WILKS STORE - غلاف فيديو المجوهرات"/>
      <span className="jewelry-video-play" aria-hidden="true">▶</span>
     </button>}
     <button className="showcase-arrow showcase-next" aria-label="الفيديو التالي" onClick={()=>setVideoIndex(i=>(i+1)%2)}>‹</button>
     <button className="showcase-arrow showcase-prev" aria-label="الفيديو السابق" onClick={()=>setVideoIndex(i=>(i-1+2)%2)}>›</button>
    </div>
   </div>
  </section>
  <section className="section"><div className="container" style={{textAlign:'center'}}><p className="muted" style={{fontSize:12,letterSpacing:2}}>اختاري أسلوبك</p><h2 style={{fontSize:30,margin:'10px 0 35px'}}>تسوقي حسب التصنيف</h2><div style={{display:'flex',justifyContent:'center',gap:35,flexWrap:'wrap'}}>{[{n:'قلادات',image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?q=85&w=500&auto=format&fit=crop'},{n:'أساور',image:'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=85&w=500&auto=format&fit=crop'},{n:'أطقم',image:'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=85&w=500&auto=format&fit=crop'}].map(c=><button key={c.n} onClick={()=>{setCategory(c.n);document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}} style={{background:'none',border:0}}><div className="category"><img src={c.image} alt={c.n}/></div><p>{c.n}</p></button>)}</div></div></section>
  <section id="shop" className="section" style={{background:'#F6F0E6'}}><div className="container"><div style={{display:'flex',justifyContent:'space-between',alignItems:'end',gap:20,flexWrap:'wrap',marginBottom:30}}><div><p className="muted" style={{fontSize:12,letterSpacing:2}}>THE COLLECTION</p><h2 style={{fontSize:32,margin:'8px 0'}}>قطع مختارة لكِ</h2><p className="muted">تفاصيل أنيقة لكل يوم ومناسبة.</p></div><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{['الكل','قلادات','أساور','أطقم'].map(c=><button key={c} className="pill" onClick={()=>setCategory(c)} style={{background:category===c?'#5A1425':'transparent',color:category===c?'white':'#5A1425'}}>{c}</button>)}</div></div><div className="grid-products">{shown.map(p=><article className="product" key={p.id}><div style={{position:'relative'}}><img src={p.image} alt={p.name}/>{p.tag&&<span style={{position:'absolute',top:12,right:12,background:'#fff',padding:'6px 10px',fontSize:10}}>{p.tag}</span>}</div><div style={{padding:15}}><p className="muted" style={{fontSize:11,margin:'0 0 8px'}}>{p.category}</p><h3 style={{fontSize:14,fontWeight:500,margin:'0 0 12px'}}>{p.name}</h3><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><b>{p.price} ر.س</b><button onClick={()=>add(p.id)} className="primary" style={{padding:'8px 12px',fontSize:12}}>أضيفي للسلة +</button></div></div></article>)}</div><p className="muted" style={{fontSize:11,marginTop:20}}>المنتجات والأسعار المعروضة تجريبية وقابلة للتعديل حسب بيانات المتجر الفعلية.</p></div></section>
  <section id="about" className="section"><div className="container" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:55,alignItems:'center'}}><img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=85&w=900&auto=format&fit=crop" alt="مجموعة إكسسوارات" style={{width:'100%',maxHeight:460,objectFit:'cover'}}/><div><p className="muted" style={{letterSpacing:2,fontSize:12}}>OUR STORY</p><h2 style={{fontSize:36,lineHeight:1.6}}>لأن جمالك<br/>يستحق الأناقة</h2><p style={{lineHeight:2,color:'#75645D'}}>في WILKS STORE نؤمن أن الأناقة تكمن في التفاصيل. نختار لكِ إكسسوارات تضيف لمستك الخاصة وترافقك في لحظاتك الجميلة.</p><a href="#shop" className="primary" style={{display:'inline-block',marginTop:15}}>اكتشفي المجموعة</a></div></div></section>
  <section style={{background:'#EFE2CB',padding:'50px 0',textAlign:'center'}}><div className="container"><h2 style={{fontSize:27}}>قطعتك المفضلة بانتظارك</h2><p className="muted">تسوقي بسهولة، واختاري ما يعبر عنك.</p><a className="primary" href="#shop" style={{display:'inline-block',marginTop:12}}>ابدئي التسوق</a></div></section>
  <footer id="contact" className="footer"><div className="container" style={{display:'flex',justifyContent:'space-between',gap:30,flexWrap:'wrap'}}><div><div className="logo">WILKS STORE</div><p style={{color:'#E7D9C5',fontSize:13}}>لأن جمالك يستحق الأناقة.</p></div><div><b>روابط سريعة</b><p><a href="#home">الرئيسية</a></p><p><a href="#shop">المتجر</a></p></div><div><b>تابعينا</b><p><a href="https://www.instagram.com/wilks_store/" target="_blank" rel="noreferrer">Instagram @wilks_store ↗</a></p></div></div><div className="container" style={{borderTop:'1px solid #ffffff22',marginTop:35,paddingTop:20,color:'#CBBBA6',fontSize:11}}>© WILKS STORE — جميع الحقوق محفوظة</div></footer>
 </main>
}
