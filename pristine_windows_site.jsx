import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

/* ---------------- LOGO ---------------- */
function Logo(){
  return (
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow">
        LW
      </div>
      <div>
        <p className="font-bold leading-none text-lg">Lucent Window Cleaning</p>
        <p className="text-xs text-gray-500">Crystal Clear Window Cleaning</p>
      </div>
    </div>
  )
}

/* ---------------- COMPONENT ---------------- */
export default function LucentWindowsSite() {
  return (

<div className="min-h-screen bg-sky-50 text-gray-800">

{/* ---------------- HEADER ---------------- */}
<header className="p-6 shadow bg-white flex justify-between items-center sticky top-0 z-50">

<Logo />

<nav className="space-x-4 text-sm md:text-base">
<a href="#services" className="hover:underline">Services</a>
<a href="#gallery" className="hover:underline">Gallery</a>
<a href="#about" className="hover:underline">About</a>
<a href="#reviews" className="hover:underline">Reviews</a>
<a href="#contact" className="hover:underline">Quote</a>
</nav>

</header>

{/* ---------------- HERO ---------------- */}
<section className="text-center py-28 px-6">

<motion.h1
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
className="text-4xl md:text-6xl font-bold mb-6"
>
Professional Window Cleaning
</motion.h1>

<p className="text-lg mb-10 max-w-xl mx-auto">
Lucent Window Cleaning provides streak‑free residential and commercial window
cleaning across Pleasant Hill, Walnut Creek, Concord, Alamo,
Danville, San Ramon, and Dublin.
</p>

<div className="flex gap-4 justify-center flex-wrap">
<Button size="lg">Get Free Quote</Button>
<Button variant="outline" size="lg">Call Now</Button>
</div>

</section>

{/* ---------------- SERVICES ---------------- */}
<section id="services" className="py-24 px-6 max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>

<div className="grid md:grid-cols-3 gap-6">

{[
"Residential Window Cleaning",
"Commercial Window Cleaning",
"Screen Cleaning",
"Window Track Cleaning",
"Solar Panel Cleaning",
"Gutter Cleaning"
].map((service)=> (

<Card key={service} className="rounded-2xl shadow hover:shadow-lg transition">
<CardContent className="p-6">
<h3 className="text-xl font-semibold mb-2">{service}</h3>
<p>
Professional cleaning using safe equipment and streak‑free
methods to keep your property looking its best.
</p>
</CardContent>
</Card>

))}

</div>

</section>

{/* ---------------- BEFORE AFTER ---------------- */}
<section id="gallery" className="py-24 px-6 bg-white">

<h2 className="text-3xl font-bold text-center mb-12">Before & After Results</h2>

<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

{[1,2,3,4,5,6].map((i)=> (
<div
key={i}
className="aspect-square rounded-2xl bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-500"
>
Before / After Photo
</div>
))}

</div>

<p className="text-center text-sm text-gray-500 mt-6">
Replace with real window cleaning photos for best results.
</p>

</section>

{/* ---------------- ABOUT ---------------- */}
<section id="about" className="py-24 px-6 text-center max-w-3xl mx-auto">

<h2 className="text-3xl font-bold mb-6">About Lucent Window Cleaning</h2>

<p className="leading-relaxed text-lg">
Lucent Window Cleaning is a local professional window cleaning company
serving homes and businesses across Contra Costa County.

We focus on reliability, professional service, and crystal‑clear
results that make your home brighter and your business look its best.
</p>

</section>

{/* ---------------- REVIEWS ---------------- */}
<section id="reviews" className="py-24 px-6 bg-white">

<h2 className="text-3xl font-bold text-center mb-12">Customer Reviews</h2>

<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

{[
"Amazing job! My windows look brand new.",
"Super professional and fast service.",
"Best window cleaning in the area. Highly recommend."
].map((review,i)=> (

<Card key={i} className="rounded-2xl shadow">
<CardContent className="p-6">
<p className="mb-4">“{review}”</p>
<p className="text-sm font-semibold">★★★★★</p>
</CardContent>
</Card>

))}

</div>

</section>

{/* ---------------- SERVICE AREA ---------------- */}
<section className="py-24 px-6 text-center">

<h2 className="text-3xl font-bold mb-10">Service Areas</h2>

<div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto text-sm">

{[
"Pleasant Hill",
"Walnut Creek",
"Concord",
"Alamo",
"Danville",
"San Ramon",
"Dublin"
].map((city)=> (

<div key={city} className="bg-white rounded-xl shadow p-3 font-medium">
{city}
</div>

))}

</div>

</section>

{/* ---------------- MAP ---------------- */}
<section className="py-24 px-6 bg-white text-center">

<h2 className="text-3xl font-bold mb-10">Our Service Region</h2>

<div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow">

<div className="w-full h-[350px] bg-gray-200 flex items-center justify-center text-gray-500">
Google Maps Embed
</div>

</div>

<p className="text-sm text-gray-500 mt-4">
Embed a Google Maps service area map here when the site goes live.
</p>

</section>

{/* ---------------- QUOTE FORM ---------------- */}
<section id="contact" className="py-24 px-6">

<h2 className="text-3xl font-bold text-center mb-10">Get a Free Quote</h2>

<div className="max-w-xl mx-auto space-y-4">

<Input placeholder="Name" />
<Input placeholder="Phone" />
<Input placeholder="Email" />
<Input placeholder="Address / City" />

<Textarea placeholder="Tell us about the job (number of windows, house size, etc.)" />

<Button className="w-full" size="lg">Request Quote</Button>

<p className="text-xs text-gray-500 text-center">
Customers will contact you using this form once connected to email.
</p>

</div>

</section>

{/* ---------------- SEO TEXT ---------------- */}
<section className="py-24 px-6 bg-white">

<div className="max-w-4xl mx-auto text-center">

<h2 className="text-3xl font-bold mb-6">Window Cleaning Near You</h2>

<p className="text-gray-700 leading-relaxed">
If you're looking for professional window cleaning in Pleasant Hill,
Walnut Creek, Concord, Alamo, Danville, San Ramon, or Dublin,
Lucent Window Cleaning provides reliable service with crystal‑clear results.

We specialize in residential window cleaning, commercial window
cleaning, screen cleaning, solar panel cleaning, and gutter cleaning.

Contact us today for a free quote and experience the Lucent difference.
</p>

</div>

</section>

{/* ---------------- FOOTER ---------------- */}
<footer className="text-center p-10 border-t bg-sky-50 text-sm">

<p className="font-semibold text-lg">Lucent Window Cleaning</p>

<p className="mt-2">
Serving Pleasant Hill, Walnut Creek, Concord, Alamo, Danville,
San Ramon, and Dublin
</p>

<p className="mt-4 text-gray-500">
Phone: 650-759-7447 | Email: Lucentwindowsca@gmail.com
</p>

<p className="mt-4">© {new Date().getFullYear()} Lucent Window Cleaning</p>

</footer>

</div>

);
}
