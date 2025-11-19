"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-background">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-blue/5 to-tech-purple/5" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="section-heading tech-gradient-text">Privacy Policy</h1>
            <p className="subheading">
              Your privacy is important to us. This policy outlines how we collect, use, and protect your information.
            </p>
            <p className="text-slate-600">Last updated: January 15, 2025</p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <div className="space-y-12">
              {/* Section 1 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">1. Information We Collect</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>Name, email address, phone number, and company information when you contact us or sign up for our services</li>
                  <li>Account credentials and payment information for our products and services</li>
                  <li>Communications with our customer support team</li>
                  <li>Job application information if you apply for a position with us</li>
                </ul>
              </div>

              {/* Section 2 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">2. How We Use Your Information</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  NexaTech Solutions uses the collected information for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>Providing, maintaining, and improving our services</li>
                  <li>Processing transactions and sending related information</li>
                  <li>Sending technical notices, updates, security alerts, and support messages</li>
                  <li>Responding to your comments, questions, and customer service requests</li>
                  <li>Communicating about products, services, offers, and events</li>
                  <li>Monitoring and analyzing trends, usage, and activities</li>
                  <li>Detecting, preventing, and addressing technical issues and fraud</li>
                </ul>
              </div>

              {/* Section 3 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">3. Information Sharing and Disclosure</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties. We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>With service providers who perform services on our behalf</li>
                  <li>In response to legal requests or to comply with applicable laws</li>
                  <li>To protect the rights, property, or safety of NexaTech, our users, or the public</li>
                  <li>In connection with a merger, acquisition, or sale of assets (with prior notice)</li>
                  <li>With your consent or at your direction</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">4. Data Security</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  We take the security of your personal information seriously and implement appropriate technical and organizational measures to protect it, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>Encryption of data in transit and at rest using industry-standard protocols</li>
                  <li>Regular security assessments and penetration testing</li>
                  <li>Access controls and authentication mechanisms</li>
                  <li>Employee training on data protection and privacy</li>
                  <li>Incident response procedures for potential data breaches</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
                </p>
              </div>

              {/* Section 5 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">5. Your Rights and Choices</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  You have certain rights regarding your personal information:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li><strong>Access:</strong> You can request access to the personal information we hold about you</li>
                  <li><strong>Correction:</strong> You can request correction of inaccurate or incomplete information</li>
                  <li><strong>Deletion:</strong> You can request deletion of your personal information</li>
                  <li><strong>Opt-out:</strong> You can opt-out of receiving marketing communications from us</li>
                  <li><strong>Data Portability:</strong> You can request a copy of your data in a machine-readable format</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  To exercise these rights, please contact us at privacy@nexatech.com.
                </p>
              </div>

              {/* Section 6 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">6. Cookies and Tracking Technologies</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  We use cookies and similar tracking technologies to collect and track information about your use of our services. Cookies are small data files stored on your device. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  We use the following types of cookies:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-700 mt-4">
                  <li><strong>Essential Cookies:</strong> Required for the operation of our services</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website</li>
                  <li><strong>Functionality Cookies:</strong> Enable enhanced features and personalization</li>
                  <li><strong>Marketing Cookies:</strong> Track your activity to provide relevant advertisements</li>
                </ul>
              </div>

              {/* Section 7 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">7. International Data Transfers</h2>
                <p className="text-slate-700 leading-relaxed">
                  Your information may be transferred to and maintained on servers located outside of your country, where privacy laws may differ. We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy and applicable laws.
                </p>
              </div>

              {/* Section 8 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">8. Children's Privacy</h2>
                <p className="text-slate-700 leading-relaxed">
                  Our services are not directed to children under 16. We do not knowingly collect personal information from children under 16. If you become aware that a child has provided us with personal information, please contact us so we can delete such information.
                </p>
              </div>

              {/* Section 9 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">9. Changes to This Privacy Policy</h2>
                <p className="text-slate-700 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes.
                </p>
              </div>

              {/* Section 10 */}
              <div>
                <h2 className="text-3xl font-bold mb-4">10. Contact Us</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <p className="text-slate-700"><strong>Email:</strong> privacy@nexatech.com</p>
                  <p className="text-slate-700"><strong>Phone:</strong> +1 (555) 123-4567</p>
                  <p className="text-slate-700"><strong>Address:</strong> 123 Tech Street, San Francisco, CA 94102</p>
                </div>
              </div>

              {/* GDPR Compliance */}
              <div className="bg-tech-blue/5 p-8 rounded-xl border border-tech-blue/20">
                <h2 className="text-2xl font-bold mb-4">GDPR Compliance</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  If you are a resident of the European Economic Area (EEA), you have certain data protection rights under the General Data Protection Regulation (GDPR). We aim to take reasonable steps to allow you to correct, amend, delete, or limit the use of your personal information.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  For GDPR-related inquiries, please contact our Data Protection Officer at dpo@nexatech.com.
                </p>
              </div>

              {/* CCPA Compliance */}
              <div className="bg-tech-purple/5 p-8 rounded-xl border border-tech-purple/20">
                <h2 className="text-2xl font-bold mb-4">California Privacy Rights (CCPA)</h2>
                <p className="text-slate-700 leading-relaxed mb-4">
                  If you are a California resident, you have specific rights regarding your personal information under the California Consumer Privacy Act (CCPA), including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-slate-700">
                  <li>The right to know what personal information is collected, used, shared, or sold</li>
                  <li>The right to delete personal information held by businesses</li>
                  <li>The right to opt-out of the sale of personal information</li>
                  <li>The right to non-discrimination for exercising CCPA rights</li>
                </ul>
                <p className="text-slate-700 leading-relaxed mt-4">
                  We do not sell personal information. For CCPA-related requests, please contact ccpa@nexatech.com.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
