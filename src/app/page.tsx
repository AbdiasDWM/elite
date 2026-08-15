import Hero from "@/components/Hero";
import MenuCard from "@/components/MenuCard";
import { menuItems } from "@/data/menu";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredItems = menuItems.filter(item => item.popular).slice(0, 3);

  return (
    <div className="flex flex-col">
      <Hero />
      
      <section className="py-24 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4 uppercase">
              La Sélection <span className="text-gradient">du Chef</span>
            </h2>
            <p className="text-secondary dark:text-zinc-400 max-w-md">
              Nos créations les plus célèbres, choisies avec soin pour leur saveur exceptionnelle et leur présentation artistique.
            </p>
          </div>
          
          <Link href="/menu" className="group flex items-center gap-2 font-bold uppercase tracking-widest text-xs hover:text-primary transition-colors">
            Voir tout le Menu
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
