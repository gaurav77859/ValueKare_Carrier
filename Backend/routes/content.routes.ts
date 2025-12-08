import { Router, Request, Response } from 'express';
import client from '../src/config/contentful';
import { HomepageContent } from '../types/content';

const router = Router();

router.get('/homepage', async (req: Request, res: Response) => {
  try {
    const response = await client.getEntries({
      content_type: 'homepage', // same as in Contentful
      limit: 1,
    });

    if (!response.items.length) {
      return res.status(404).json({
        success: false,
        message: 'Homepage content not found',
      });
    }

    // Contentful returns a wide JSON-like structure; cast via `unknown` first
    // to satisfy TypeScript when asserting to our narrower `HomepageContent` type.
    const entry = response.items[0].fields as unknown as HomepageContent;

    const data: HomepageContent = {
      heroTitle: entry.heroTitle,
      heroSubtitle: entry.heroSubtitle,
      ctaText: entry.ctaText,

      aboutUs: entry.aboutUs,
      services: entry.services,
      careers: entry.careers,
      blogs: entry.blogs,
      solutions: entry.solutions,
      gallery: entry.gallery,
      clients: entry.clients,
      contact: entry.contact,
      enquireNow: entry.enquireNow,
    };

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error('Error fetching homepage content from Contentful:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load homepage content',
    });
  }
});

export default router;
