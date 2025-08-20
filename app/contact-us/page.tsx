'use client';

import React, { useState } from 'react';
import { Mail, Github, Send, Clock } from 'lucide-react';
/* eslint-disable @typescript-eslint/no-explicit-any */

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);
    
    const mailtoLink = `mailto:vivekvrc777@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    
    setTimeout(() => {
      window.location.href = mailtoLink;
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Have a question or want to work together? I&apos;d love to hear from you.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 w-full">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 sm:h-16">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
                  fill="white" opacity="1"></path>
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-black mb-8">
                Let&apos;s Connect
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                I&apos;m always interested in new opportunities and collaborations. 
                Whether you have a project in mind or just want to say hello, 
                feel free to reach out!
              </p>
            </div>

            <div className="space-y-6">
              <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-500 cursor-pointer"
                   onClick={() => window.location.href = 'mailto:vivekvrc777@gmail.com'}>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-500 text-white p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-1">Email</h3>
                    <div className="text-blue-500 hover:text-blue-600 font-medium transition-colors duration-200">
                      vivekvrc777@gmail.com
                    </div>
                  </div>
                </div>
              </div>

              <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-500 cursor-pointer"
                   onClick={() => window.open('https://github.com/Vivek-736', '_blank')}>
                <div className="flex items-center space-x-4">
                  <div className="bg-black text-white p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Github className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-1">GitHub</h3>
                    <div className="text-blue-500 hover:text-blue-600 font-medium transition-colors duration-200">
                      github.com/Vivek-736
                    </div>
                  </div>
                </div>
              </div>

              <div className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-500">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-500 text-white p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-1">Response Time</h3>
                    <p className="text-gray-600">Usually within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">Why Work With Me?</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold mb-1">100%</div>
                  <div className="text-sm text-blue-100">Commitment</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-1">24h</div>
                  <div className="text-sm text-blue-100">Response</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-black mb-8">Send a Message</h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-black mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-black mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 outline-none"
                  placeholder="What's this about?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-black mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  // @ts-ignore
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none outline-none"
                  placeholder="Tell me about your project or just say hello!"
                ></textarea>
              </div>
              
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-lg transform hover:-translate-y-0.5'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Opening Email...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <p className="text-sm text-gray-500 text-center">
                This will open your email client with a pre-filled message
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-black mb-4">
              What I Can Help You With
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From concept to deployment, I&apos;m here to bring your digital ideas to life
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Web Development', desc: 'Modern, responsive websites', icon: '🌐' },
              { title: 'UI/UX Design', desc: 'Beautiful, user-friendly interfaces', icon: '🎨' },
              { title: 'Full-Stack Solutions', desc: 'End-to-end application development', icon: '⚡' },
              { title: 'Performance Optimization', desc: 'Fast, efficient applications', icon: '🚀' },
              { title: 'Code Review', desc: 'Quality assurance and mentoring', icon: '🔍' },
              { title: 'Consulting', desc: 'Technical guidance and strategy', icon: '💡' }
            ].map((skill, index) => (
              <div key={index} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-blue-500">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h4 className="text-lg font-semibold text-black mb-2">{skill.title}</h4>
                <p className="text-gray-600">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-black mb-4">
              Ready to start a conversation?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              I&apos;m just one message away. Let&apos;s discuss how we can work together 
              to bring your ideas to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => window.location.href = 'mailto:vivekvrc777@gmail.com'}
                className="inline-flex items-center px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors duration-200 space-x-2"
              >
                <Mail className="h-5 w-5" />
                <span>Email Me</span>
              </button>
              <button
                onClick={() => window.open('https://github.com/Vivek-736', '_blank')}
                className="inline-flex items-center px-6 py-3 bg-black hover:bg-gray-800 text-white font-semibold rounded-lg transition-colors duration-200 space-x-2"
              >
                <Github className="h-5 w-5" />
                <span>View GitHub</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}