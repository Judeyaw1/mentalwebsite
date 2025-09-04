import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { insertContactMessageSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const contactFormSchema = insertContactMessageSchema.extend({
  consent: z.boolean().refine((val) => val === true, {
    message: "You must agree to the privacy policy and terms of service",
  }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Location",
    details: ["123 Medical Center Drive", "San Francisco, CA 94102", "United States"],
    color: "primary",
  },
  {
    icon: Phone,
    title: "Phone Numbers",
    details: ["Emergency: (555) 911-HELP", "Appointments: (555) 123-4567", "General: (555) 987-6543"],
    color: "blue",
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@healthcareplus.com", "appointments@healthcareplus.com", "emergency@healthcareplus.com"],
    color: "cyan",
  },
  {
    icon: Clock,
    title: "Operating Hours",
    details: ["Monday - Friday: 8:00 AM - 8:00 PM", "Saturday: 9:00 AM - 5:00 PM", "Sunday: 10:00 AM - 4:00 PM", "Emergency: 24/7"],
    color: "emerald",
  },
];

const socialLinks = [
  { icon: Facebook, color: "blue", label: "Facebook" },
  { icon: Twitter, color: "sky", label: "Twitter" },
  { icon: Instagram, color: "pink", label: "Instagram" },
  { icon: Linkedin, color: "blue", label: "LinkedIn" },
];

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      serviceInterest: "",
      message: "",
      consent: false,
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: Omit<ContactFormData, 'consent'>) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contact-messages"] });
    },
    onError: (error) => {
      toast({
        title: "Failed to send message",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    const { consent, ...submitData } = data;
    contactMutation.mutate(submitData);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Start Your Recovery Journey
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Take the first step towards healing. Contact us today for a confidential assessment or to learn more about our dual diagnosis treatment programs.
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className={`w-12 h-12 ${
                    info.color === 'primary' ? 'bg-primary/10' :
                    info.color === 'blue' ? 'bg-blue-100' :
                    info.color === 'cyan' ? 'bg-cyan-100' : 'bg-emerald-100'
                  } rounded-full flex items-center justify-center flex-shrink-0`}>
                    <info.icon className={`h-6 w-6 ${
                      info.color === 'primary' ? 'text-primary' :
                      info.color === 'blue' ? 'text-blue-600' :
                      info.color === 'cyan' ? 'text-cyan-600' : 'text-emerald-600'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      {info.title}
                    </h3>
                    <div className="text-slate-600">
                      {info.details.map((detail, idx) => (
                        <div key={idx}>{detail}</div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-8 border-t border-slate-200"
            >
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <Button
                    key={social.label}
                    variant="ghost"
                    size="icon"
                    className={`w-12 h-12 ${
                      social.color === 'blue' ? 'bg-blue-100 hover:bg-blue-200' :
                      social.color === 'sky' ? 'bg-sky-100 hover:bg-sky-200' :
                      social.color === 'pink' ? 'bg-pink-100 hover:bg-pink-200' : 'bg-blue-100 hover:bg-blue-200'
                    } rounded-full`}
                  >
                    <social.icon className={`h-5 w-5 ${
                      social.color === 'blue' ? 'text-blue-600' :
                      social.color === 'sky' ? 'text-sky-600' :
                      social.color === 'pink' ? 'text-pink-600' : 'text-blue-700'
                    }`} />
                  </Button>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Send Us a Message</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address *</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="(555) 123-4567" {...field} value={field.value || ""} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="serviceInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Interest</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value || undefined}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="dual-diagnosis">Dual Diagnosis Treatment</SelectItem>
                          <SelectItem value="outpatient">Outpatient Programs</SelectItem>
                          <SelectItem value="residential">Residential Treatment</SelectItem>
                          <SelectItem value="detox">Medical Detox</SelectItem>
                          <SelectItem value="mental-health">Mental Health Services</SelectItem>
                          <SelectItem value="crisis">Crisis Intervention</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message *</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={4}
                          placeholder="Tell us how we can help you..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="text-sm text-slate-600">
                          I agree to the{" "}
                          <a href="#" className="text-primary hover:underline">
                            privacy policy
                          </a>{" "}
                          and{" "}
                          <a href="#" className="text-primary hover:underline">
                            terms of service
                          </a>
                          .
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-primary hover:bg-emerald-600 text-white py-4 rounded-lg font-semibold text-lg"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
