'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import './terms.css';

export default function TermsPage() {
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
              Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Conditions</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              By accessing and using our platform, you agree to these terms and conditions. Please read them carefully.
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
                <h2 className="text-3xl font-bold text-white mb-6">Acceptance of Terms</h2>
                <p className="text-gray-300 mb-4">
                  By accessing and using the SolanaNFT platform, you accept and agree to be bound by the terms 
                  and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Description of Service</h2>
                <p className="text-gray-300 mb-4">
                  SolanaNFT provides a digital trading card game platform built on the Solana blockchain, 
                  including but not limited to:
                </p>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li>• NFT card collection and trading</li>
                  <li>• Booster pack opening system</li>
                  <li>• Marketplace for card transactions</li>
                  <li>• Gaming tournaments and competitions</li>
                  <li>• Wallet integration and management</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">User Accounts</h2>
                <p className="text-gray-300 mb-4">
                  To access certain features of our platform, you must:
                </p>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li>• Be at least 18 years old or have parental consent</li>
                  <li>• Provide accurate and complete information</li>
                  <li>• Maintain the security of your account credentials</li>
                  <li>• Accept responsibility for all activities under your account</li>
                  <li>• Notify us immediately of any unauthorized use</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Prohibited Activities</h2>
                <p className="text-gray-300 mb-4">
                  Users are prohibited from engaging in the following activities:
                </p>
                <ul className="text-gray-300 space-y-2 mb-6">
                  <li>• Violating any applicable laws or regulations</li>
                  <li>• Attempting to manipulate or exploit the platform</li>
                  <li>• Engaging in fraudulent or deceptive practices</li>
                  <li>• Interfering with the platform&apos;s security measures</li>
                  <li>• Harassing or abusing other users</li>
                  <li>• Distributing malicious software or content</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Intellectual Property</h2>
                <p className="text-gray-300 mb-4">
                  The platform and its original content, features, and functionality are owned by SolanaNFT 
                  and are protected by international copyright, trademark, patent, trade secret, and other 
                  intellectual property laws.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Limitation of Liability</h2>
                <p className="text-gray-300 mb-4">
                  In no event shall SolanaNFT, nor its directors, employees, partners, agents, suppliers, 
                  or affiliates, be liable for any indirect, incidental, special, consequential, or punitive 
                  damages, including without limitation, loss of profits, data, use, goodwill, or other 
                  intangible losses.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Governing Law</h2>
                <p className="text-gray-300 mb-4">
                  These Terms shall be interpreted and governed by the laws of the jurisdiction in which 
                  SolanaNFT operates, without regard to its conflict of law provisions.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold text-white mb-6 mt-12">Contact Information</h2>
                <p className="text-gray-300 mb-4">
                  For questions about these Terms and Conditions, please contact us at:
                </p>
                <div className="bg-black/30 rounded-lg p-4 border border-white/20">
                  <p className="text-gray-300">
                    <strong>Email:</strong> legal@solananft.com<br/>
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
