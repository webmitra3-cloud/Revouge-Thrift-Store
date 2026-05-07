import React, { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../api/products';
import ProductCard from '../components/ProductCard';

const stats = [
  { label: 'Verified sellers', value: '120+' },
  { label: 'Pieces curated', value: '3,400+' },
  { label: 'Orders delivered', value: '18k+' }
];

const features = [
  {
    title: 'Curated sustainability',
    detail: 'Every drop is vetted by our team, verified for story and condition, and paired with vendor storytelling.'
  },
  {
    title: 'Role-aware flows',
    detail: 'Admins, vendors, and shoppers each see a tailored dashboard that surfaces the right actions immediately.'
  },
  {
    title: 'Transparent commerce',
    detail: 'Track every order, message vendors, and inspect verification badges before placing a purchase.'
  }
];

const categories = [
  { name: 'Menswear', description: 'Heritage streetwear, workwear, and breathable layers.', accent: 'from-amber-300/80 to-rose-400/70' },
  { name: 'Womenswear', description: 'Indo-Western silhouettes, handloom weaves, and lounge fits.', accent: 'from-fuchsia-500/80 to-violet-600/70' },
  { name: 'Accessories', description: 'Jewelry, bags, and curated trinkets with provenance.', accent: 'from-sky-400/80 to-blue-700/70' },
  { name: 'Footwear', description: 'Resoled classics and new-era sneakers restored in-house.', accent: 'from-emerald-400/80 to-lime-600/70' }
];

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let isMounted = true;
    fetchProducts({ limit: 8 }).then((data) => {
      if (isMounted) {
        setProducts(data.products || []);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const featured = useMemo(() => products.slice(0, 5), [products]);
  const recent = useMemo(() => products.slice(5, 8), [products]);

  return (
    <section className="space-y-16">
      <div className="section-card overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-10 text-white">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            <p className="section-subtitle text-indigo-200">Minimal waste · Maximum trust</p>
            <h1 className="headline">Sell, buy, and oversee curated thrift with a platform that understands your role.</h1>
            <p className="subhead">
              Revogue brings sustainability to every corner of the marketplace. Admins simplify approvals, vendors manage catalogues,
              and shoppers enjoy transparent provenance with fast नेपाल delivery.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/collections"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] shadow-lg transition hover:bg-white/10"
              >
                Browse collections
              </a>
              <a
                href="/seller/verification"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-500/90 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] shadow-lg hover:bg-indigo-600"
              >
                Apply vendor access
              </a>
            </div>
          </div>
          <div className="grid gap-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="glass-panel flex flex-col gap-2 p-5 bg-white/90 text-slate-900 shadow-lg backdrop-blur-sm"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
              <p className="text-3xl font-bold text-slate-900">{item.value}</p>
              <p className="text-sm text-slate-500">
                Verified by admins before passing onto vendors and shoppers.
              </p>
            </div>
          ))}
          </div>
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title} className="section-card p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Feature</p>
            <h3 className="mt-3 text-xl font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{feature.detail}</p>
          </article>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-2">
          <p className="section-subtitle">Categories</p>
          <h2 className="text-3xl font-semibold">Browse by story</h2>
          <p className="text-sm text-muted max-w-3xl">
            Each category is hand-picked for craftsmanship and condition. Tap into collections from trusted vendor partners.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <article
              key={category.name}
              className="group relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-900/90 p-6 text-white shadow-xl"
            >
              <div
                className={`absolute inset-0 scale-125 bg-gradient-to-br ${category.accent} opacity-0 blur-3xl transition group-hover:opacity-80`}
              />
              <div className="relative space-y-2">
                <p className="section-subtitle text-indigo-100">{category.name}</p>
                <h3 className="text-2xl font-semibold">{category.name}</h3>
                <p className="text-sm text-indigo-50/90">{category.description}</p>
                <span className="badge-pill bg-white/15 text-white">View</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-subtitle">Featured</p>
            <h2 className="text-3xl font-semibold">Curated drops</h2>
          </div>
          <a href="/products" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
            View all products →
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featured.length ? (
            featured.map((product) => <ProductCard key={product._id} product={product} />)
          ) : (
            <p className="text-muted">We are refreshing the drop list—please check back shortly.</p>
          )}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-subtitle">Fresh</p>
            <h2 className="text-3xl font-semibold">Recently verified</h2>
          </div>
          <a href="/collections" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
            Explore collections →
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recent.length ? (
            recent.map((product) => <ProductCard key={product._id} product={product} />)
          ) : (
            <p className="text-muted">We are updating this page with the latest finds.</p>
          )}
        </div>
      </section>

      <section className="section-card flex flex-col gap-6 rounded-[2rem] bg-gradient-to-br from-indigo-600 to-slate-800 p-10 text-white md:flex-row md:items-center md:justify-between">
        <div>
          <p className="section-subtitle text-indigo-100">Ready for phase 3?</p>
          <h3 className="text-3xl font-semibold">Admins, vendors, and shoppers all welcome.</h3>
          <p className="mt-2 text-sm text-indigo-100/80">
            Our next phase unlocks dedicated dashboards, messaging, and role-aware order tracking. Get notified when the feature is live.
          </p>
        </div>
        <button className="rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-900">
          Join the waitlist
        </button>
      </section>
    </section>
  );
};

export default Home;
