import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";
import express from 'express';
import Stripe from 'stripe';

const router = express.Router();

console.log('STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY);
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2025-06-30.basil',
});

router.post('/api/create-checkout-session', async (req, res) => {
  const { name, email, amount } = req.body;
  console.log('Request body:', req.body);
  if (!name || !email || !amount) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    console.log('Creating Stripe session...');
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Donation',
              description: `Donation from ${name}`,
            },
            unit_amount: Math.round(Number(amount) * 100),
          },
          quantity: 1,
        },
      ],
      success_url: 'http://localhost:4000/donate?success=true',
      cancel_url: 'http://localhost:4000/donate?canceled=true',
    });
    console.log('Stripe session result:', session);
    if (!session.url) {
      console.error('Stripe session created, but no URL returned:', session);
      return res.status(500).json({ error: 'Stripe session created, but no URL returned.' });
    }
    res.json({ url: session.url });
    console.log('Sent URL to client:', session.url);
  } catch (err) {
    console.error('Stripe error:', err);
    res.status(500).json({ error: err instanceof Error ? err.message : 'Unable to create Stripe session' });
  }
});

export { router };

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.json({ success: true, message: "Message sent successfully", data: message });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Failed to send message" 
        });
      }
    }
  });

  // Get all contact messages (for admin purposes)
  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json({ success: true, data: messages });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch messages" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
