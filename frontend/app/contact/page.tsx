"use client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useState } from "react";
import toast from "react-hot-toast";
import { Mail, MapPin, Phone } from "lucide-react";
export default function ContactPage() {
  const [form, setForm] = useState({name:"",email:"",subject:"",message:""});
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We will respond within 24 hours.");
    setForm({name:"",email:"",subject:"",message:""});
  };
  return (<><Navbar/><main className="container-wide py-16">
    <div className="text-center mb-12"><h1 className="section-title">Get in Touch</h1><p className="section-subtitle">Our team responds within 24 hours.</p></div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
      <div className="flex flex-col gap-6">
        {[{icon:Mail,t:"Email",v:"hello@skillforge.dev"},{icon:Phone,t:"Phone",v:"+1 (555) 000-0000"},{icon:MapPin,t:"Location",v:"San Francisco, CA"}].map(({icon:Icon,t,v})=>(
          <div key={t} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center"><Icon className="w-5 h-5 text-white"/></div>
            <div><p className="font-semibold text-sm">{t}</p><p className="text-sm" style={{color:"rgb(var(--color-text-muted))"}}>{v}</p></div>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="card p-8 flex flex-col gap-4">
        {([["Name","name","text"],["Email","email","email"],["Subject","subject","text"]] as const).map(([l,k,t])=>(
          <div key={k}><label className="text-sm font-medium block mb-1">{l}</label>
            <input type={t} className="input" value={(form as any)[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} required/></div>
        ))}
        <div><label className="text-sm font-medium block mb-1">Message</label>
          <textarea className="input resize-none" rows={5} value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))} required/></div>
        <button type="submit" className="btn-primary justify-center py-3">Send Message</button>
      </form>
    </div>
  </main><Footer/></>);
}