import express from 'express';
import * as heroController from '../controllers/heroController.js';
import * as aboutController from '../controllers/aboutController.js';
import * as educationController from '../controllers/educationController.js';
import * as serviceController from '../controllers/serviceController.js';
import * as locationController from '../controllers/locationController.js';
import * as testimonialController from '../controllers/testimonialController.js';
import * as newsController from '../controllers/newsController.js';
import * as contactController from '../controllers/contactController.js';
import * as settingsController from '../controllers/settingsController.js';
import * as workExperienceController from '../controllers/workExperienceController.js';

const router = express.Router();

// Public routes
router.get('/hero', heroController.getHero);
router.get('/about', aboutController.getAbout);
router.get('/education', educationController.getEducation);
router.get('/services', serviceController.getServices);
router.get('/locations', locationController.getLocations);
router.get('/testimonials', testimonialController.getTestimonials);
router.get('/news', newsController.getNews);
router.get('/contact', contactController.getContact);
router.post('/contact', contactController.submitContact);
router.get('/settings', settingsController.getSettings);
router.get('/work-experience', workExperienceController.getWorkExperiences);

export default router;

