'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AnimatedSection from '@/components/AnimatedSection';
import { MessageCircle } from 'lucide-react';
import siteCopy from '@/content/site-copy.json';

const ContactPage = () => {
  const { contact } = siteCopy;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    service: '',
    projectGoal: '',
    budget: '',
    timeline: '',
    // honeypot
    website: ''
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    // basic spam protection
    if (formData.website && formData.website.trim().length > 0) {
      setErrorMsg('Submission rejected.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.fullName,
        email: formData.email,
        company: formData.company,
        service: formData.service,
        goal: formData.projectGoal,
        budget: formData.budget,
        timeline: formData.timeline,
      };
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({ ok: false, error: 'Invalid response.' }));
      if (res.ok && data?.ok) {
        setSuccessMsg("Thanks—your inquiry is in. We'll reply within one business day.");
        // optional: reset key fields
        setFormData(prev => ({ ...prev, projectGoal: '' }));
      } else {
        setErrorMsg(data?.error || 'Failed to send. Please try again later.');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(siteCopy.whatsapp.defaultMessage);
    window.open(`https://wa.me/${siteCopy.whatsapp.phoneNumber}?text=${message}`, '_blank');
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white">
      <section className="pt-24 pb-16 px-4 sm:pt-32 sm:pb-20 md:pt-40 md:pb-24 lg:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 sm:mb-8 px-2">
              {contact.header.title}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed px-4">
              {contact.header.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <AnimatedSection className="py-12 px-4 sm:py-16 md:py-20 lg:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            <div className="lg:col-span-2">
              <Card className="border-gray-200 shadow-lg">
                <CardContent className="p-6 sm:p-8 md:p-10">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot field */}
                    <div className="hidden">
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        name="website"
                        type="text"
                        autoComplete="off"
                        tabIndex={-1}
                        value={formData.website}
                        onChange={(e) => handleChange('website', e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700">
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          className="h-12"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                          Work Email <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          className="h-12"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-sm font-semibold text-gray-700">
                        Company
                      </Label>
                      <Input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        className="h-12"
                        placeholder="Your Company"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-semibold text-gray-700">
                        Select Service <span className="text-red-500">*</span>
                      </Label>
                      <Select onValueChange={(value) => handleChange('service', value)} required>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {contact.form.fields.find(f => f.name === 'service')?.options?.map((option: string) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="projectGoal" className="text-sm font-semibold text-gray-700">
                        Project Goal <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="projectGoal"
                        required
                        value={formData.projectGoal}
                        onChange={(e) => handleChange('projectGoal', e.target.value)}
                        className="min-h-32 resize-none"
                        placeholder="Tell us about your project goals and what you'd like to achieve..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="budget" className="text-sm font-semibold text-gray-700">
                          Budget <span className="text-red-500">*</span>
                        </Label>
                        <Select onValueChange={(value) => handleChange('budget', value)} required>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            {contact.form.fields.find(f => f.name === 'budget')?.options?.map((option: string) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="timeline" className="text-sm font-semibold text-gray-700">
                          Timeline <span className="text-red-500">*</span>
                        </Label>
                        <Select onValueChange={(value) => handleChange('timeline', value)} required>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            {contact.form.fields.find(f => f.name === 'timeline')?.options?.map((option: string) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {successMsg && (
                      <div className="rounded-md bg-green-50 border border-green-200 text-green-800 px-4 py-3 text-sm">
                        {successMsg}
                      </div>
                    )}
                    {errorMsg && (
                      <div className="rounded-md bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">
                        {errorMsg}
                      </div>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-lg py-6"
                      disabled={loading}
                      aria-busy={loading}
                    >
                      {loading ? 'Sending…' : contact.form.submitText}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-gray-200 shadow-lg bg-green-50">
                <CardContent className="p-6 sm:p-8 text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="text-white" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {contact.whatsapp.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    {contact.whatsapp.description}
                  </p>
                  <Button
                    onClick={handleWhatsAppClick}
                    className="w-full bg-green-500 hover:bg-green-600 text-white"
                    size="lg"
                  >
                    <MessageCircle size={18} className="mr-2" />
                    Chat on WhatsApp
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-gray-200 shadow-lg">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">What happens next?</h3>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        1
                      </span>
                      <span>We review your inquiry within 24 hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        2
                      </span>
                      <span>Schedule a discovery call to discuss your needs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        3
                      </span>
                      <span>Receive a tailored proposal and timeline</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default ContactPage;
