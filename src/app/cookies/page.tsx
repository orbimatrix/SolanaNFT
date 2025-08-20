'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import './cookies.css';

export default function CookiesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Cookie <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Policy</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Learn how we use cookies and similar technologies to enhance your experience on our platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-black/20 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/10"
          >
            <div className="prose prose-invert max-w-none">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6">What Are Cookies?</h2>
                <p className="text-gray-300 mb-4">
                  Cookies are small text files that are stored on your device when you visit our website. 
                  They help us provide you with a better experience by remembering your preferences and 
                  analyzing how you use our platform.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Types of Cookies We Use</h2>
                
                <div className="space-y-6">
                  <div className="bg-black/30 rounded-lg p-4 border border-white/20">
                    <h3 className="text-xl font-semibold text-white mb-2">Essential Cookies</h3>
                    <p className="text-gray-300 mb-2">
                      These cookies are necessary for the website to function properly. They enable basic 
                      functions like page navigation and access to secure areas.
                    </p>
                    <p className="text-gray-400 text-sm">
                      Examples: Authentication, security, and session management
                    </p>
                  </div>

                  <div className="bg-black/30 rounded-lg p-4 border border-white/20">
                    <h3 className="text-xl font-semibold text-white mb-2">Performance Cookies</h3>
                    <p className="text-gray-300 mb-2">
                      These cookies help us understand how visitors interact with our website by collecting 
                      and reporting information anonymously.
                    </p>
                    <p className="text-gray-400 text-sm">
                      Examples: Analytics, error tracking, and performance monitoring
                    </p>
                  </div>

                  <div className="bg-black/30 rounded-lg p-4 border border-white/20">
                    <h3 className="text-xl font-semibold text-white mb-2">Functional Cookies</h3>
                    <p className="text-gray-300 mb-2">
                      These cookies enable enhanced functionality and personalization, such as remembering 
                      your preferences and settings.
                    </p>
                    <p className="text-gray-400 text-sm">
                      Examples: Language preferences, theme settings, and user preferences
                    </p>
                  </div>

                  <div className="bg-black/30 rounded-lg p-4 border border-white/20">
                    <h3 className="text-xl font-semibold text-white mb-2">Marketing Cookies</h3>
                    <p className="text-gray-300 mb-2">
                      These cookies are used to track visitors across websites to display relevant and 
                      engaging advertisements.
                    </p>
                    <p className="text-gray-400 text-sm">
                      Examples: Social media integration, advertising networks, and remarketing
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">How We Use Cookies</h2>
                <p className="text-gray-300 mb-4">
                  We use cookies for the following purposes:
                </p>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li>• To provide and maintain our services</li>
                  <li>• To authenticate users and prevent fraudulent use</li>
                  <li>• To analyze usage patterns and improve our platform</li>
                  <li>• To personalize content and advertisements</li>
                  <li>• To provide social media features</li>
                  <li>• To ensure security and prevent abuse</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Third-Party Cookies</h2>
                <p className="text-gray-300 mb-4">
                  Some cookies are placed by third-party services that appear on our pages:
                </p>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li>• Google Analytics for website analytics</li>
                  <li>• Social media platforms for sharing features</li>
                  <li>• Payment processors for transaction security</li>
                  <li>• Advertising networks for relevant content</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Managing Your Cookie Preferences</h2>
                <p className="text-gray-300 mb-4">
                  You can control and manage cookies in several ways:
                </p>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li>• Browser settings: Most browsers allow you to refuse or delete cookies</li>
                  <li>• Cookie consent: Use our cookie consent manager to control preferences</li>
                  <li>• Third-party opt-outs: Visit third-party websites to opt out of their cookies</li>
                  <li>• Mobile devices: Adjust privacy settings on your mobile device</li>
                </ul>
                <div className="bg-purple-500/20 rounded-lg p-4 border border-purple-500/30">
                  <p className="text-purple-300 text-sm">
                    <strong>Note:</strong> Disabling certain cookies may affect the functionality of our website.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Cookie Duration</h2>
                <p className="text-gray-300 mb-4">
                  Cookies have different lifespans:
                </p>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li>• <strong>Session cookies:</strong> Deleted when you close your browser</li>
                  <li>• <strong>Persistent cookies:</strong> Remain on your device for a set period</li>
                  <li>• <strong>Third-party cookies:</strong> Subject to third-party policies</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Updates to This Policy</h2>
                <p className="text-gray-300 mb-4">
                  We may update this Cookie Policy from time to time to reflect changes in our practices 
                  or for other operational, legal, or regulatory reasons.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Contact Us</h2>
                <p className="text-gray-300 mb-4">
                  If you have any questions about our use of cookies, please contact us at:
                </p>
                <div className="bg-black/30 rounded-lg p-4 border border-white/20">
                  <p className="text-gray-300">
                    <strong>Email:</strong> privacy@solananft.com<br/>
                    <strong>Address:</strong> 123 Blockchain Street, Crypto City, CC 12345<br/>
                    <strong>Last Updated:</strong> November 1, 2024
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
