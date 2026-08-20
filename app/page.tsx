import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="sticky top-0 z-50 w-full border-b bg-white">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center">
              <span className="text-sm md:text-base font-mono uppercase tracking-wide">
                Institute for Pan Asia-Latin America Cooperation
              </span>
            </Link>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 mt-10">
                <Link href="/about" className="text-lg font-mono uppercase tracking-wide hover:text-red-600">
                  About
                </Link>
                <Link href="/team" className="text-lg font-mono uppercase tracking-wide hover:text-red-600">
                  Team
                </Link>
                <div className="flex gap-4 mt-4">
                  <Link href="/es" className="text-sm font-mono uppercase tracking-wide hover:text-red-600">
                    ES
                  </Link>
                  <span>|</span>
                  <Link href="/en" className="text-sm font-mono uppercase tracking-wide hover:text-red-600">
                    EN
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-base font-mono uppercase tracking-wide hover:text-red-600">
              About
            </Link>
            <Link href="/team" className="text-base font-mono uppercase tracking-wide hover:text-red-600">
              Team
            </Link>
            <div className="flex gap-2 ml-4">
              <Link href="/es" className="text-sm font-mono uppercase tracking-wide hover:text-red-600">
                ES
              </Link>
              <span>|</span>
              <Link href="/en" className="text-sm font-mono uppercase tracking-wide font-bold hover:text-red-600">
                EN
              </Link>
            </div>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full grid grid-cols-1 md:grid-cols-2">
          <div className="bg-white p-8 md:p-16 flex flex-col justify-center">
            <div className="max-w-xl">
              <div className="flex items-center mb-6">
                <div className="w-6 h-6 rounded-full bg-red-600 mr-4"></div>
                <h2 className="text-sm font-mono uppercase tracking-widest">Pan Asia-Latin America</h2>
              </div>
              <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 uppercase">
                <span className="text-green-600">I</span>
                <span className="text-yellow-500">P</span>
                <span className="text-red-600">A</span>
                <span className="text-green-600">L</span>
                <span className="text-yellow-500">A</span>
                <span className="text-red-600">C</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-md">Institute for Pan Asia-Latin America Cooperation</p>
            </div>
          </div>
          <div className="relative h-[50vh] md:h-auto">
            <Image src="/business-meeting.png" alt="International cooperation" fill sizes ="100vw" className="object-cover" priority />
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-600"></div>
          </div>
        </section>

        <section className="w-full bg-neutral-100">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-16 flex flex-col justify-center">
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight uppercase text-red-600 mb-8">Our Mission</h2>
              <p className="text-lg md:text-xl mb-6 max-w-xl">
                Fostering robust dialogues and facilitating international trade between Pan Asia and Latin America
              </p>
            </div>
            <div className="p-8 md:p-16 bg-white">
              <p className="text-base md:text-lg mb-6">
                The Institute for Pan Asia-Latin America Cooperation (IPALAC) stands as a beacon of collaboration and
                understanding at the juncture of two dynamic and diverse regions. As a nonprofit think tank, IPALAC is
                committed to fostering robust dialogues and facilitating international trade between Pan Asia and Latin
                America, harnessing their complementary strengths to address global challenges and unlock new
                opportunities.
              </p>
              <Button className="bg-black text-white hover:bg-red-600 rounded-none px-6 font-mono uppercase tracking-wide">
                About us
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="p-8 md:p-12 bg-green-600 text-white">
              <h3 className="text-xl font-mono uppercase tracking-widest mb-4">Research</h3>
              <p className="text-base mb-6">
                IPALAC conducts cutting-edge research on economic, political, and cultural relations between Asian and
                Latin American countries.
              </p>
              <Link
                href="/research"
                className="inline-flex items-center text-white font-mono uppercase tracking-wide hover:underline"
              >
                Learn more <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <div className="p-8 md:p-12 bg-yellow-500 text-white">
              <h3 className="text-xl font-mono uppercase tracking-widest mb-4">Dialogue</h3>
              <p className="text-base mb-6">
                We create platforms for meaningful exchange between policymakers, business leaders, and academics from
                both regions.
              </p>
              <Link
                href="/dialogue"
                className="inline-flex items-center text-white font-mono uppercase tracking-wide hover:underline"
              >
                Learn more <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <div className="p-8 md:p-12 bg-red-600 text-white">
              <h3 className="text-xl font-mono uppercase tracking-widest mb-4">Trade</h3>
              <p className="text-base mb-6">
                IPALAC facilitates international trade by providing insights, connections, and policy recommendations.
              </p>
              <Link
                href="/trade"
                className="inline-flex items-center text-white font-mono uppercase tracking-wide hover:underline"
              >
                Learn more <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </section>

        <section className="w-full py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-12 gap-4 mb-16">
              <div className="col-span-12 md:col-span-3">
                <h2 className="text-5xl font-bold tracking-tight uppercase">11.1</h2>
              </div>
              <div className="col-span-12 md:col-span-9">
                <h3 className="text-2xl font-bold tracking-tight uppercase mb-8">Latest Publications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                      POLICY BRIEF • MAY 2023
                    </div>
                    <h4 className="text-xl font-bold">The New Silk Road: Asia-Latin America Trade Corridors</h4>
                    <p className="text-neutral-700 text-sm">
                      An analysis of emerging trade routes and economic corridors connecting Asian and Latin American
                      markets.
                    </p>
                    <Link
                      href="/publications/silk-road"
                      className="inline-flex items-center text-black font-mono uppercase tracking-wide hover:text-red-600 text-sm"
                    >
                      Read more <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                  <div className="space-y-4">
                    <div className="text-xs font-mono uppercase tracking-widest text-neutral-500">
                      RESEARCH REPORT • MARCH 2023
                    </div>
                    <h4 className="text-xl font-bold">Digital Transformation: Lessons Across Continents</h4>
                    <p className="text-neutral-700 text-sm">
                      Comparative study of digital transformation strategies in Asian and Latin American economies.
                    </p>
                    <Link
                      href="/publications/digital-transformation"
                      className="inline-flex items-center text-black font-mono uppercase tracking-wide hover:text-red-600 text-sm"
                    >
                      Read more <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-[60vh] md:h-auto">
              <Image
                src="/cityscape.jpg"
                alt="Modern cityscape representing international cooperation"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-white p-8 md:p-16 flex flex-col justify-center">
              <div className="max-w-xl">
                <h2 className="text-5xl md:text-6xl font-bold tracking-tight uppercase mb-8 text-green-600">
                  The Epitome of
                  <br />
                  International
                  <br />
                  Cooperation
                </h2>
                <p className="text-base md:text-lg mb-6">
                  IPALAC brings together the best minds from Asia and Latin America to foster collaboration, drive
                  innovation, and create sustainable partnerships that benefit both regions.
                </p>
                <Button className="bg-red-600 text-white hover:bg-black rounded-none px-6 font-mono uppercase tracking-wide">
                  Join our network
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-16 md:py-24 bg-neutral-100">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-3">
                <h2 className="text-5xl font-bold tracking-tight uppercase">12.2</h2>
              </div>
              <div className="col-span-12 md:col-span-6">
                <h3 className="text-2xl font-bold tracking-tight uppercase mb-8">Upcoming Events</h3>
                <div className="space-y-8">
                  <div className="border-b border-neutral-300 pb-6">
                    <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      JUNE 15, 2023 • VIRTUAL
                    </div>
                    <h4 className="text-xl font-bold mb-2">Asia-Latin America Trade Forum 2023</h4>
                    <p className="text-neutral-700 text-sm">
                      Annual gathering of trade ministers, business leaders, and experts to discuss the future of
                      bi-regional trade.
                    </p>
                  </div>
                  <div className="border-b border-neutral-300 pb-6">
                    <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      JULY 8-9, 2023 • SINGAPORE
                    </div>
                    <h4 className="text-xl font-bold mb-2">Sustainable Development Conference</h4>
                    <p className="text-neutral-700 text-sm">
                      Exploring collaborative approaches to achieving the SDGs in Asian and Latin American contexts.
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      AUGUST 22, 2023 • MEXICO CITY
                    </div>
                    <h4 className="text-xl font-bold mb-2">Digital Economy Workshop</h4>
                    <p className="text-neutral-700 text-sm">
                      Hands-on workshop for policymakers on digital economy regulations and best practices.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-3 mt-8 md:mt-0">
                <div className="relative h-full min-h-[300px]">
                  <Image src="/event-image.jpg" alt="IPALAC event" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-black text-white py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-8">
                  Subscribe to
                  <br />
                  Our Newsletter
                </h2>
                <p className="text-neutral-300 mb-6 max-w-md">
                  Stay updated with our latest research, events, and insights on Pan Asia-Latin America cooperation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="px-4 py-3 bg-neutral-800 text-white border-none flex-1 font-mono"
                  />
                  <Button className="bg-red-600 text-white hover:bg-white hover:text-black rounded-none px-6 font-mono uppercase tracking-wide">
                    Subscribe
                  </Button>
                </div>
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-8">Contact Us</h2>
                <div className="space-y-6 text-neutral-300">
                  <p>
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-2">
                      Main Office
                    </span>
                    123 Global Avenue
                    <br />
                    Singapore 123456
                  </p>
                  <p>
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-2">
                      Regional Office
                    </span>
                    Av. Reforma 555
                    <br />
                    Mexico City, Mexico
                  </p>
                  <p>
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-2">
                      Email
                    </span>
                    info@ipalac.org
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full py-6 bg-white border-t">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-xs font-mono uppercase tracking-widest text-neutral-500">
              © 2023 Institute for Pan Asia-Latin America Cooperation
            </div>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-xs font-mono uppercase tracking-widest text-neutral-500 hover:text-red-600"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-xs font-mono uppercase tracking-widest text-neutral-500 hover:text-red-600"
              >
                Terms of Use
              </Link>
              <Link
                href="/contact"
                className="text-xs font-mono uppercase tracking-widest text-neutral-500 hover:text-red-600"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
