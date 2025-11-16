
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const ContactInfoItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-primary/10 rounded-full text-primary">
            {icon}
        </div>
        <div>
            <h3 className="text-lg font-semibold text-text-main">{title}</h3>
            <p className="text-text-muted">{children}</p>
        </div>
    </div>
);

const LoadingSpinner: React.FC = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isFormSubmitting, setIsFormSubmitting] = useState(false);

    const [aiPrompt, setAiPrompt] = useState('');
    const [aiResponse, setAiResponse] = useState('');
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [aiError, setAiError] = useState('');

    const handleAskAI = async () => {
        if (!aiPrompt.trim()) return;
        setIsAiLoading(true);
        setAiResponse('');
        setAiError('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const systemInstruction = `You are a friendly and helpful customer support assistant for ElectroMart, an online electronics store. 
            Your goal is to answer user questions instantly. 
            Use the following information to answer:
            - **Shipping:** We ship all over India. Delivery takes 5-7 business days.
            - **Return Policy:** We have a 15-day return policy for items in their original, unused condition.
            - **Location:** Our physical store is at 123 Electronics Avenue, Tech City, 400001, India.
            - **Contact:** For order-specific issues, account problems, or complex queries, please advise the user to fill out the contact form to reach a human agent.
            Keep your answers concise and helpful.`;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: aiPrompt,
                config: { systemInstruction },
            });

            setAiResponse(response.text);
        } catch (error) {
            console.error("Error fetching AI response:", error);
            setAiError('Sorry, I am having trouble connecting. Please try again later.');
        } finally {
            setIsAiLoading(false);
        }
    };


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsFormSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', subject: '', message: '' });
            setIsFormSubmitting(false);
            setTimeout(() => setIsSubmitted(false), 5000); // Hide message after 5 seconds
        }, 1500);
    };

    return (
        <div className="space-y-12">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-text-main">Get in Touch</h1>
                <p className="mt-2 text-lg text-text-muted">We'd love to hear from you. Get instant answers or fill out the form below to reach our team.</p>
            </div>
            
            {/* AI Assistant Section */}
            <div className="bg-surface p-8 rounded-lg shadow-lg border border-border">
                <h2 className="text-2xl font-bold mb-4 text-text-main">Instant Answers</h2>
                <p className="text-text-muted mb-4">Have a quick question? Ask our AI assistant about shipping, returns, or products.</p>
                <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                        type="text" 
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAskAI()}
                        placeholder="e.g., 'What is your return policy?'" 
                        className="flex-grow w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent"
                    />
                    <button 
                        onClick={handleAskAI} 
                        disabled={isAiLoading}
                        className="inline-flex justify-center items-center py-2 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-slate-400"
                    >
                        {isAiLoading ? <LoadingSpinner /> : 'Ask AI'}
                    </button>
                </div>
                {(aiResponse || aiError) && (
                    <div className="mt-4 p-4 bg-background rounded-md border border-border">
                        {aiError ? (
                            <p className="text-danger">{aiError}</p>
                        ) : (
                            <p className="text-text-main whitespace-pre-wrap">{aiResponse}</p>
                        )}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Information */}
                <div className="lg:col-span-1 bg-surface p-8 rounded-lg shadow-lg border border-border space-y-8">
                    <ContactInfoItem 
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                        title="Our Address"
                    >
                        123 Electronics Avenue, Tech City, 400001, India
                    </ContactInfoItem>
                     <ContactInfoItem 
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                        title="Email Us"
                    >
                        support@electromart.com
                    </ContactInfoItem>
                     <ContactInfoItem 
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}
                        title="Call Us"
                    >
                        +91 98765 43210
                    </ContactInfoItem>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2 bg-surface p-8 rounded-lg shadow-lg border border-border">
                    <h2 className="text-2xl font-bold mb-6 text-text-main">Send us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-text-muted">Full Name</label>
                                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-text-muted">Email Address</label>
                                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-text-muted">Subject</label>
                            <select name="subject" id="subject" value={formData.subject} onChange={handleChange} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent">
                                <option value="">Select a subject</option>
                                <option>General Inquiry</option>
                                <option>Product Question</option>
                                <option>Order Support</option>
                                <option>Feedback</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-text-muted">Message</label>
                            <textarea name="message" id="message" value={formData.message} onChange={handleChange} rows={5} required className="mt-1 block w-full rounded-md border-border shadow-sm focus:border-accent focus:ring-accent"></textarea>
                        </div>

                        {isSubmitted && (
                            <div className="bg-green-100 border-l-4 border-success text-success p-4 rounded-r-lg" role="alert">
                                <p className="font-bold">Message Sent!</p>
                                <p>Thank you for contacting us. We will get back to you shortly.</p>
                            </div>
                        )}

                        <div className="text-right">
                            <button 
                                type="submit" 
                                disabled={isFormSubmitting}
                                className="inline-flex justify-center items-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-accent hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent disabled:bg-slate-400"
                            >
                                {isFormSubmitting ? <LoadingSpinner /> : 'Send Message'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            
            {/* Map Section */}
            <div>
                 <div className="bg-surface rounded-lg shadow-lg border border-border overflow-hidden h-96">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.730784260383!2d72.88563361533256!3d19.07555598708819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1678886456789!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="ElectroMart Location"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
