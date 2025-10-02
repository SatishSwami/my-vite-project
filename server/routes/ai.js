const express = require('express');
const { Event, Society } = require('../models');
const router = express.Router();

// AI Insights endpoint
router.post('/insights', async (req, res) => {
  try {
    const { society_id, eventWindowDays = 30 } = req.body;

    // TODO: Add OPENAI_KEY for real AI insights
    const openaiKey = process.env.OPENAI_KEY;
    
    if (!openaiKey) {
      // Return mock insights
      const mockInsights = {
        summary: `Based on the last ${eventWindowDays} days of data, the society shows good compliance with waste segregation. However, there are occasional instances of metal contamination in wet waste that need attention. Recommend additional training for residents on proper segregation practices.`,
        chartData: {
          labels: ['Compliant', 'Non-Compliant'],
          datasets: [{
            label: 'Events',
            data: [75, 25],
            backgroundColor: ['#10B981', '#EF4444'],
            borderWidth: 1
          }]
        },
        metrics: {
          totalEvents: 100,
          complianceRate: 75,
          commonIssues: ['Metal in wet waste', 'High moisture in dry waste'],
          recommendations: [
            'Conduct resident training sessions',
            'Install better signage at collection points',
            'Implement reward system for compliant behavior'
          ]
        }
      };

      return res.json(mockInsights);
    }

    // Real AI implementation would go here
    // const insights = await generateAIInsights(society_id, eventWindowDays);
    
    res.json({ message: 'AI insights with real API key not implemented yet' });
  } catch (error) {
    console.error('AI insights error:', error);
    res.status(500).json({ error: 'Failed to generate insights' });
  }
});

// AI Assistant endpoint
router.post('/assistant', async (req, res) => {
  try {
    const { message, language = 'en' } = req.body;

    // TODO: Add OPENAI_KEY for real AI assistant
    const openaiKey = process.env.OPENAI_KEY;
    
    if (!openaiKey) {
      // Return mock responses based on language
      const mockResponses = {
        en: "Thank you for your question about waste segregation. Based on our data, I recommend focusing on proper separation of wet and dry waste to improve compliance scores.",
        hi: "कचरा पृथक्करण के बारे में आपके प्रश्न के लिए धन्यवाद। हमारे डेटा के आधार पर, मैं अनुपालन स्कोर में सुधार के लिए गीले और सूखे कचरे के उचित पृथक्करण पर ध्यान देने की सलाह देता हूं।",
        pa: "ਰੱਦੀ ਵੱਖਰੇ ਕਰਨ ਬਾਰੇ ਤੁਹਾਡੇ ਸਵਾਲ ਲਈ ਧੰਨਵਾਦ। ਸਾਡੇ ਡੇਟਾ ਦੇ ਆਧਾਰ 'ਤੇ, ਮੈਂ ਪਾਲਣਾ ਸਕੋਰ ਵਿੱਚ ਸੁਧਾਰ ਲਈ ਗਿੱਲੇ ਅਤੇ ਸੁੱਕੇ ਰੱਦੀ ਦੇ ਸਹੀ ਵੱਖਰੇਕਰਨ 'ਤੇ ਧਿਆਨ ਦੇਣ ਦੀ ਸਲਾਹ ਦਿੰਦਾ ਹਾਂ।"
      };

      return res.json({
        response: mockResponses[language] || mockResponses.en,
        language
      });
    }

    // Real AI implementation would go here
    res.json({ message: 'AI assistant with real API key not implemented yet' });
  } catch (error) {
    console.error('AI assistant error:', error);
    res.status(500).json({ error: 'Failed to get AI response' });
  }
});

module.exports = router;