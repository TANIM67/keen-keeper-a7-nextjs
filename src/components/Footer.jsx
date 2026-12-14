import React from 'react'
import Image from 'next/image'

const socials = [
  { name: "Instagram", icon: "/assets/instagram.png", href: "#" },
  { name: "Facebook", icon: "/assets/facebook.png", href: "#" },
  { name: "Twitter", icon: "/assets/twitter.png", href: "#" },
]

const Footer = () => {
  return (
    <footer className="bg-[#244D3F] text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-8 text-center">
        <Image src="/assets/logo-xl.png" alt="KeenKeeper" width={412} height={61} className="mx-auto w-64 md:w-auto h-auto" />
        <p className="mt-4 text-white/80">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>

        <h3 className="mt-6 text-xl font-medium">Social Links</h3>
        <div className="mt-4 flex justify-center gap-3">
          {socials.map((social) => (
            <a key={social.name} href={social.href} aria-label={social.name}>
              <Image src={social.icon} alt={social.name} width={40} height={40} />
            </a>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-[#1A8862] flex flex-col md:flex-row gap-4 justify-between text-sm text-[#FAFAFA]/80">
          <p>© 2026 KeenKeeper. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
