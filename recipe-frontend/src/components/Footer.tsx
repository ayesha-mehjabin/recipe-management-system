// src/components/Footer.tsx
import React from "react";
import Link from "next/link";
import Image from "next/image";

// Define type for social platforms
type SocialPlatform =
  | "facebook"
  | "instagram"
  | "youtube"
  | "tiktok"
  | "pinterest";

const Footer = () => {
  // Define social icons with proper typing
  const socialIcons: Record<SocialPlatform, string> = {
    facebook: "/assets/facebook.png",
    instagram: "/assets/instagram.png",
    youtube: "/assets/youtube.png",
    tiktok: "/assets/tiktok.png",
    pinterest: "/assets/pinterest.png",
  };

  // App URLs
  const appUrls = {
    appStore: "#",
    googlePlay: "#",
  };

  return (
    <footer className="font-sans">
      {/* Horizontal line at the very top */}
      <div className="border-t border-gray-300"></div>

      {/* Section 1: Newsletter */}
      <section className="bg-[#f6f6f4] py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div>
              <h2 className="text-xl font-bold mb-2 text-black">
                Get Our Newsletter
              </h2>
              <p className="text-base mb-2 text-black">
                Get recipes, tips and special offers delivered straight to
                your inbox.
              </p>
              <p className="text-xs mb-3 text-black">
                Opt out or contact us anytime. See our{" "}
                <Link href="#" className="text-blue-600 hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your Email"
                  className="flex-grow px-3 py-2 border border-gray-300 rounded-l focus:outline-none text-gray-500"
                />
                <button className="bg-[#df321b] text-white px-4 py-2 rounded-r-full hover:bg-[#c42a16] transition-colors font-bold">
                  Sign Up
                </button>
              </div>
            </div>

            {/* Right Column - Right Aligned */}
            <div className="flex flex-col items-end">
              <h2 className="text-xl font-bold mb-2 text-black">Follow Us</h2>
              <div className="flex space-x-2 mb-4">
                {(Object.keys(socialIcons) as SocialPlatform[]).map(
                  (platform) => (
                    <a
                      key={platform}
                      href={socialIcons[platform]}
                      className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center hover:bg-gray-400 transition-colors"
                    >
                      <Image
                        src={socialIcons[platform]}
                        alt={platform}
                        width={32}
                        height={32}
                        className="object-contain"
                      />
                    </a>
                  )
                )}
              </div>

              <div className="flex space-x-2">
                <a href={appUrls.appStore} className="flex items-center">
                  <Image
                    src="/assets/appstore.png"
                    alt="Download on the App Store"
                    width={120} // Adjust based on your badge size
                    height={40} // Adjust based on your badge size
                    className="object-contain"
                  />
                </a>
                <a href={appUrls.googlePlay} className="flex items-center">
                  <Image
                    src="/assets/playstore.png"
                    alt="GET IT ON Google Play"
                    width={120} // Adjust based on your badge size
                    height={40} // Adjust based on your badge size
                    className="object-contain"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Info */}
      <section className="bg-black text-white py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row">
            {/* Left Half: About Us */}
            <div className="md:w-1/2 mb-6 md:mb-0 md:pr-8">
              <h3 className="font-bold mb-2">About Us</h3>
              <p className="text-sm">
                Cooking BD offers subscribers recipes, advice and
                inspiration for better everyday cooking. From easy weeknight
                dinners to holiday meals, our recipes have been tested and
                perfected to meet the needs of home cooks of all levels.
                Subscribe now for full access.
              </p>
            </div>

            {/* Right Half: Learn More & Recipes */}
            <div className="md:w-1/2 flex justify-end">
              <div className="flex">
                {/* Learn More Column - Left Aligned */}
                <div className="text-left mr-10">
                  <h3 className="font-bold mb-1">Learn More</h3>
                  <ul className="text-sm space-y-1">
                    <li>
                      <Link href="#">About Us</Link>
                    </li>
                    <li>
                      <Link href="#">FAQ</Link>
                    </li>
                    <li>
                      <Link href="#">recipe.com/food</Link>
                    </li>
                    <li className="h-4"></li>
                    <li className="font-bold">Shop</li>
                    <li>
                      <Link href="#">Gift Subscription</Link>
                    </li>
                    <li>
                      <Link href="#">Merchandise</Link>
                    </li>
                    <li className="h-4"></li>
                    <li>
                      <Link href="#">Send Us Feedback</Link>
                    </li>
                  </ul>
                </div>

                {/* Recipes Column - Left Aligned */}
                <div className="text-left">
                  <h3 className="font-bold mb-1">Recipes</h3>
                  <h4 className="text-sm mb-1">From Our Newsletters</h4>
                  <ul className="text-sm space-y-1">
                    <li>
                      <Link href="#">Weeknight</Link>
                    </li>
                    <li>
                      <Link href="#">Pasta</Link>
                    </li>
                    <li>
                      <Link href="#">Dinner</Link>
                    </li>
                    <li>
                      <Link href="#">Healthy</Link>
                    </li>
                    <li>
                      <Link href="#">Vegetarian</Link>
                    </li>
                    <li>
                      <Link href="#">Vegan</Link>
                    </li>
                    <li>
                      <Link href="#">Thanksgiving</Link>
                    </li>
                    <li>
                      <Link href="#">Festivals</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Copyright */}
      <div className="bg-black py-4 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <p className="text-xs text-center">
            © 2025 The New York Times Company |
            <Link href="#" className="mx-1 hover:underline">
              Terms of Service
            </Link>{" "}
            |
            <Link href="#" className="mx-1 hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
