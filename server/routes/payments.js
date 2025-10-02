const express = require('express');
const { Payment, Society, Penalty } = require('../models');
const router = express.Router();

// TODO: Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to environment variables
const Razorpay = require('razorpay');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_demo_key',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'demo_secret'
});

// Create payment order
router.post('/create', async (req, res) => {
  try {
    const { society_id, amount, penalty_ids = [] } = req.body;

    // Create payment record
    const payment = await Payment.create({
      society_id,
      amount,
      status: 'pending'
    });

    // Create Razorpay order (mock if no real keys)
    if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
      const order = await razorpay.orders.create({
        amount: amount * 100, // Convert to paise
        currency: 'INR',
        receipt: `payment_${payment.id}`,
        notes: {
          society_id,
          payment_id: payment.id
        }
      });

      await payment.update({ order_id: order.id });

      res.json({
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        key_id: process.env.RAZORPAY_KEY_ID,
        payment_id: payment.id
      });
    } else {
      // Mock response for demo
      const mockOrderId = `order_mock_${Date.now()}`;
      await payment.update({ order_id: mockOrderId });

      res.json({
        order_id: mockOrderId,
        amount: amount * 100,
        currency: 'INR',
        key_id: 'rzp_test_demo_key',
        payment_id: payment.id,
        mock: true
      });
    }
  } catch (error) {
    console.error('Payment creation error:', error);
    res.status(500).json({ error: 'Failed to create payment' });
  }
});

// Verify payment
router.post('/verify', async (req, res) => {
  try {
    const { payment_id, razorpay_payment_id, razorpay_signature } = req.body;

    const payment = await Payment.findByPk(payment_id);
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    // Mock verification for demo (real implementation would verify signature)
    if (!process.env.RAZORPAY_KEY_SECRET) {
      await payment.update({
        status: 'completed',
        payment_id: razorpay_payment_id || `pay_mock_${Date.now()}`
      });

      // Mark associated penalties as paid
      await Penalty.update(
        { status: 'paid' },
        { where: { society_id: payment.society_id, status: 'active' } }
      );

      return res.json({
        message: 'Payment verified successfully (mock)',
        status: 'completed'
      });
    }

    // Real verification would go here
    res.json({ message: 'Real payment verification not implemented' });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ error: 'Payment verification failed' });
  }
});

module.exports = router;