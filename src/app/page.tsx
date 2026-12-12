"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingBag, Truck, ShieldCheck, Headphones } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Product } from "@/lib/types";

const sampleProducts: Product[] = [
  {id:"sample-1",name:"Everyday Backpack",description:"A practical companion for work and travel.",price:1450,category_id:"fashion"},
  {id:"sample-2",name:"Wireless Headphones",description:"Comfortable listening for your everyday.",price:2350,category_id:"electronics"},
  {id:"sample-3",name:"Minimal Desk Lamp",description:"Warm light for focused evenings.",price:980,category_id:"home"},
  {id:"sample-4",name:"Classic Water Bottle",description:"Reusable, simple and easy to carry.",price:420,category_id:"home"},
  {id:"sample-5",name:"Daily Skincare Set",description:"A simple routine for everyday care.",price:1250,category_id:"beauty"},
  {id:"sample-6",name:"Smart Watch",description:"Keep your day organized at a glance.",price:3100,category_id:"electronics"},
  {id:"sample-7",name:"Canvas Tote Bag",description:"Lightweight style for everyday errands.",price:390,category_id:"fashion"},
  {id:"sample-8",name:"Ceramic Coffee Mug",description:"A favorite cup for slow mornings.",price:280,category_id:"home"}
];
const filters=[["all","All products"],["electronics","Electronics"],["fashion","Fashion"],["home","Home & Living"],["beauty","Beauty"]];
const pictures=["🎒","🎧","💡","🧴","⌚","👜","☕","📱"];

export default function HomePage(){
  const [products,setProducts]=useState<Product[]>(sampleProducts);
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("all");
  const [cart,setCart]=useState<Record<string,number>>({});
  const [demo,setDemo]=useState(true);
  const [status,setStatus]=useState("Preview catalogue");

  useEffect(()=>{
    let active=true;
    async function load(){
      try{
        const supabase=createClient();
        const {data,error}=await supabase.from("products").select("*").eq("is_active",true);
        if(error) throw error;
        if(!active)return;
        if(data?.length){setProducts(data as Product[]);setDemo(false);setStatus("Live products loaded from Supabase");}
        else setStatus("Supabase connected — add products to your database to display them here.");
      }catch{
        if(active)setStatus("Preview mode — configure Supabase to load your live catalogue.");
      }
    }
    load();
    return()=>{active=false;};
  },[]);

  const visible=useMemo(()=>products.filter(p=>{
    const text=(p.name+" "+(p.description??"")).toLowerCase();
    return text.includes(query.toLowerCase())&&(category==="all"||p.category_id===category);
  }),[products,query,category]);
  const count=Object.values(cart).reduce((a,b)=>a+b,0);
  const total=products.reduce((sum,p)=>sum+p.price*(cart[p.id]??0),0);

  return <><div className="topline">A better way to shop · Thoughtful finds for everyday life</div>
    <header className="header"><div className="shell nav">
      <div className="logo">zay<span>market.</span></div>
      <label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products…"/></label>
      <div className="nav-actions"><button className="nav-link" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Home</button><button className="cart" onClick={()=>document.getElementById("catalogue")?.scrollIntoView({behavior:"smooth"})}><ShoppingBag size={15} style={{verticalAlign:"middle"}}/> Cart <span className="cart-count">{count}</span></button></div>
    </div></header>
    <main><section className="shell hero"><div className="hero-card"><div className="hero-copy"><div className="eyebrow">Welcome to ZayMarket</div><h1>Find your next<br/>everyday favorite.</h1><p>Discover useful essentials, thoughtful details and good finds for every part of your day.</p><button className="primary" onClick={()=>document.getElementById("catalogue")?.scrollIntoView({behavior:"smooth"})}>Explore the collection →</button></div><div className="hero-art" aria-hidden="true"><span>🛍️</span></div></div></section>
    <section className="shell benefits"><div className="benefit"><div className="benefit-icon"><Truck size={19}/></div><div><strong>Convenient shopping</strong><small>Browse anytime, anywhere</small></div></div><div className="benefit"><div className="benefit-icon"><ShieldCheck size={19}/></div><div><strong>Simple and secure</strong><small>Account-ready experience</small></div></div><div className="benefit"><div className="benefit-icon"><Headphones size={19}/></div><div><strong>Here to help</strong><small>Support when you need it</small></div></div></section>
    <section className="shell" id="catalogue"><div className="section-head"><div><h2>Shop the collection</h2><p>{status}</p></div><div style={{fontSize:12,color:"#6f7c75"}}>{count} items · ETB {total.toLocaleString("en-US")}</div></div>
    {demo&&<div className="notice">Sample products are shown for preview only; they are not real items for sale. Add your own products in Supabase when ready.</div>}
    <div className="filters">{filters.map(([id,label])=><button key={id} className={category===id?"filter active":"filter"} onClick={()=>setCategory(id)}>{label}</button>)}</div>
    {visible.length?<div className="grid-products">{visible.map((p,i)=><article className="product" key={p.id}><div className="product-art">{pictures[i%pictures.length]}</div><div className="product-info"><div className="tag">{p.category_id??"ZayMarket"}</div><h3>{p.name}</h3><div className="product-desc">{p.description||"A useful find for everyday life."}</div><div className="product-bottom"><div className="price">ETB {Number(p.price).toLocaleString("en-US")}</div><button className="add" aria-label={`Add ${p.name} to cart`} onClick={()=>setCart(old=>({...old,[p.id]:(old[p.id]??0)+1}))}>+</button></div></div></article>)}</div>:<div className="empty">No products match your search. Try another keyword or category.</div>}
    </section></main>
    <footer className="footer"><div className="shell footer-row"><div><div className="logo" style={{color:"#fff"}}>zay<span>market.</span></div><p>Everyday essentials. A simpler way to shop.</p></div><div style={{fontSize:12,color:"#b9d0c2"}}>© {new Date().getFullYear()} ZayMarket · Built with care</div></div></footer>
  </>;
}