import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { validate, loginValidation } from '../utils/validators.js';
import * as adminController from '../controllers/adminController.js';
import * as heroController from '../controllers/heroController.js';
import * as aboutController from '../controllers/aboutController.js';
import * as educationController from '../controllers/educationController.js';
import * as serviceController from '../controllers/serviceController.js';
import * as locationController from '../controllers/locationController.js';
import * as testimonialController from '../controllers/testimonialController.js';
import * as newsController from '../controllers/newsController.js';
import * as contactController from '../controllers/contactController.js';
import * as contactSubmissionController from '../controllers/contactSubmissionController.js';
import * as workExperienceController from '../controllers/workExperienceController.js';
import * as settingsController from '../controllers/settingsController.js';

const router = express.Router();

// Auth routes
router.post('/login', validate(loginValidation), adminController.login);
router.get('/verify', authenticateToken, adminController.verify);

// Protected routes - require authentication
router.get('/hero', authenticateToken, heroController.getHero);
router.put('/hero', authenticateToken, heroController.updateHero);

router.get('/about', authenticateToken, aboutController.getAbout);
router.put('/about', authenticateToken, aboutController.updateAbout);

router.get('/education', authenticateToken, educationController.getEducation);
router.put('/education', authenticateToken, educationController.updateEducation);

router.get('/services', authenticateToken, serviceController.getServices);
router.post('/services', authenticateToken, serviceController.createService);
router.put('/services/:id', authenticateToken, serviceController.updateService);
router.delete('/services/:id', authenticateToken, serviceController.deleteService);

router.get('/locations', authenticateToken, locationController.getAllLocations);
router.post('/locations', authenticateToken, locationController.createLocation);
router.put('/locations/:id', authenticateToken, locationController.updateLocation);
router.delete('/locations/:id', authenticateToken, locationController.deleteLocation);

router.get('/testimonials', authenticateToken, testimonialController.getAllTestimonials);
router.post('/testimonials', authenticateToken, testimonialController.createTestimonial);
router.put('/testimonials/:id', authenticateToken, testimonialController.updateTestimonial);
router.delete('/testimonials/:id', authenticateToken, testimonialController.deleteTestimonial);

router.get('/news', authenticateToken, newsController.getNews);
router.post('/news', authenticateToken, newsController.createNews);
router.put('/news/:id', authenticateToken, newsController.updateNews);
router.delete('/news/:id', authenticateToken, newsController.deleteNews);

router.get('/contact', authenticateToken, contactController.getContact);
router.put('/contact', authenticateToken, contactController.updateContact);

router.get('/settings', authenticateToken, settingsController.getSettings);
router.put('/settings', authenticateToken, settingsController.updateSettings);

router.get('/contact-submissions', authenticateToken, contactSubmissionController.getSubmissions);
router.get('/contact-submissions/:id', authenticateToken, contactSubmissionController.getSubmission);
router.put('/contact-submissions/:id/read', authenticateToken, contactSubmissionController.markAsRead);
router.delete('/contact-submissions/:id', authenticateToken, contactSubmissionController.deleteSubmission);

router.get('/work-experience', authenticateToken, workExperienceController.getWorkExperiences);
router.post('/work-experience', authenticateToken, workExperienceController.createWorkExperience);
router.put('/work-experience/:id', authenticateToken, workExperienceController.updateWorkExperience);
router.delete('/work-experience/:id', authenticateToken, workExperienceController.deleteWorkExperience);

export default router;

